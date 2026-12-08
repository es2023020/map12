/**
 * Read data/availability/projects/ spreadsheets
 * and regenerate src/data/availability.generated.ts & public/availability-data/
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import XLSX from "xlsx";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(ROOT, "src", "data", "availability.generated.ts");

function normalizeFinishing(raw) {
  if (!raw) return "Not specified";
  const val = String(raw).trim();
  const lower = val.toLowerCase();
  if (lower.includes("unfinished") || lower.includes("red brick") || lower.includes("core") || lower.includes("shell")) {
    return "Core & Shell";
  }
  if (lower.includes("semi")) return "Semi Finished";
  if (lower.includes("fully finished & furnished") || lower === "furnished/finished") return "Fully Finished & Furnished";
  if (lower.includes("fully finished") || lower === "full finishing") {
    if (lower.includes("kitchen")) return "Fully Finished with A/C & Kitchen";
    if (lower.includes("ac") || lower.includes("a/c")) return "Fully Finished + ACs";
    return "Fully Finished";
  }
  if (lower === "finished") return "Finished";
  if (lower.includes("flexi")) return "Flexi Finished";
  if (lower === "furnished") return "Furnished";
  return val;
}

function findHeaderRow(rows) {
  const keywords = [
    "type",
    "category",
    "unit",
    "bua",
    "area",
    "sqm",
    "price",
    "cost",
    "value",
    "egp",
    "beds",
    "bedroom",
    "project",
    "compound",
    "cluster",
    "view",
    "delivery",
    "status",
    "#",
  ];
  let maxScore = -1;
  let bestIdx = 0;

  for (let i = 0; i < Math.min(15, rows.length); i++) {
    const row = rows[i];
    if (!Array.isArray(row)) continue;
    let score = 0;
    row.forEach((cell) => {
      if (cell === null || cell === undefined || cell === "") return;
      const str = String(cell)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "");
      if (keywords.some((k) => str.includes(k))) score += 2;
      else if (str.length > 0) score += 0.2;
    });
    if (score > maxScore && score >= 2) {
      maxScore = score;
      bestIdx = i;
    }
  }
  return bestIdx;
}

function parsePriceRange(val) {
  if (val === undefined || val === null || val === "") return { min: 0, max: 0 };
  if (typeof val === "number") {
    if (val <= 0) return { min: 0, max: 0 };
    return { min: val, max: val };
  }
  let str = String(val).replace(/EGP/gi, "").replace(/,/g, "").trim();
  if (str.toLowerCase().includes("sold")) return { min: 0, max: 0 };

  let isMillion = false;
  if (str.toLowerCase().includes("m")) {
    isMillion = true;
    str = str.replace(/m/gi, "");
  }

  const parts = str
    .split(/[-–—up to to]/i)
    .map((p) => parseFloat(p.trim()))
    .filter((p) => !isNaN(p));
  if (parts.length === 0) return { min: 0, max: 0 };
  let min = parts[0];
  let max = parts.length > 1 ? parts[1] : parts[0];

  if (isMillion || (min < 1000 && min > 0)) {
    min *= 1000000;
    max *= 1000000;
  }
  return { min, max };
}

function parseAreaRange(val) {
  if (val === undefined || val === null || val === "") return { min: 0, max: 0 };
  if (typeof val === "number") return { min: val, max: val };
  const str = String(val)
    .replace(/m2|sqm|m/gi, "")
    .trim();
  const parts = str
    .split(/[-–—to]/i)
    .map((p) => parseFloat(p.trim()))
    .filter((p) => !isNaN(p));
  if (parts.length === 0) return { min: 0, max: 0 };
  if (parts.length === 1) return { min: parts[0], max: parts[0] };
  return { min: Math.min(...parts), max: Math.max(...parts) };
}

function parseBedsFromType(typeStr) {
  if (!typeStr) return undefined;
  const match =
    String(typeStr).match(/(\d+)\s*(br|bed|bds|bdr|bedroom)/i) || String(typeStr).match(/(\d+)/);
  return match ? parseInt(match[1], 10) : undefined;
}

const CANONICAL_TYPES = [
  "Apartment", "Penthouse", "Duplex", "Townhouse", "Twin House", "Chalet", "Standalone Villa",
  "Office", "Retail", "Clinic",
];

function cleanType(t, cluster = "") {
  const str = String(t || "").toLowerCase().trim();
  const canon = CANONICAL_TYPES.find((c) => c.toLowerCase() === str);
  if (canon) return canon;
  const cl = String(cluster || "").toLowerCase().trim();
  if (cl === "apartments" || cl === "private residences" || cl.endsWith("apartments") || str.includes("apartment") || str.includes("flat") || str.includes("studio")) {
    return "Apartment";
  }
  if (str.includes("penthouse")) return "Penthouse";
  if (str.includes("duplex") || str.includes("ivilla")) return "Duplex";
  if (str.includes("townhouse") || str.includes("town house") || str.includes("townhome")) return "Townhouse";
  if (str.includes("twinhouse") || str.includes("twin house") || str.includes("twinhome")) return "Twin House";
  if (str.includes("chalet")) return "Chalet";
  if (str.includes("standalone") || str.includes("stand alone") || str.includes("villa") || cl === "single family") return "Standalone Villa";
  return "Apartment";
}

function unitTypeSlug(b) {
  const cleanT = cleanType(b.type, b.cluster);
  const tSlug = cleanT.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  // Must match unitTypeSlug() in src/data/availability.ts (the route looks the JSON file up by it)
  return b.beds ? `${tSlug}-${b.beds}br` : tSlug;
}

function esc(s) {
  return String(s)
    .replace(/\\/g, "\\\\")
    .replace(/"/g, '\\"')
    .replace(/\r/g, "\\r")
    .replace(/\n/g, "\\n");
}

function fmtVal(v, indent = "      ") {
  if (v === undefined) return undefined;
  if (typeof v === "number") return String(v);
  if (typeof v === "string") return `"${esc(v)}"`;
  if (Array.isArray(v)) {
    if (v.length === 0) return "[]";
    const inner = v.map((item) => `${indent}  ${fmtObj(item, indent + "  ")}`).join(",\n");
    return `[\n${inner},\n${indent}]`;
  }
  if (typeof v === "object") return fmtObj(v, indent);
  return JSON.stringify(v);
}

function fmtObj(obj, indent = "      ") {
  const lines = Object.entries(obj)
    .filter(([, v]) => v !== undefined)
    .map(([k, v]) => {
      const safeKey = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(k) ? k : JSON.stringify(k);
      if (Array.isArray(v) || (typeof v === "object" && v !== null)) {
        return `${indent}${safeKey}: ${fmtVal(v, indent + "  ")},`;
      }
      return `${indent}${safeKey}: ${fmtVal(v, indent)},`;
    });
  return `{\n${lines.join("\n")}\n${indent.slice(2)}}`;
}

function parseUniversalWorkbook(filePath, defaultSlug, defaultDev) {
  if (!fs.existsSync(filePath)) return null;
  const wb = XLSX.readFile(filePath);

  let developerName = defaultDev;
  const projectsSheet = wb.SheetNames.find((s) => s.toLowerCase().trim() === "projects");
  if (projectsSheet) {
    const projData = XLSX.utils.sheet_to_json(wb.Sheets[projectsSheet]);
    if (projData && projData.length > 0 && projData[0].developer) {
      developerName = String(projData[0].developer).trim();
    }
  }

  let targetSheets = wb.SheetNames;
  const unitsSheet = wb.SheetNames.find((sn) => sn.toLowerCase().trim() === "units");
  if (unitsSheet) {
    targetSheets = [unitsSheet];
  } else {
    const nonOverview = wb.SheetNames.filter(
      (sn) =>
        !["projects", "breakdown", "overview", "summary", "index", "instructions"].includes(
          sn.toLowerCase().trim(),
        ),
    );
    if (nonOverview.length > 0) targetSheets = nonOverview;
  }

  const breakdownMap = {};

  targetSheets.forEach((sheetName) => {
    const sheet = wb.Sheets[sheetName];
    if (!sheet) return;
    const rawMatrix = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: "" });
    if (!rawMatrix || rawMatrix.length === 0) return;

    const headerIdx = findHeaderRow(rawMatrix);
    const headerRow = rawMatrix[headerIdx] || [];
    const headers = headerRow.map((c, i) => String(c).trim() || `Column_${i + 1}`);

    const findHeaderKey = (options) => {
      for (const opt of options) {
        const cleanedOpt = opt.toLowerCase().replace(/[^a-z0-9]+/g, "");
        const idx = headers.findIndex(
          (h) =>
            h.toLowerCase().replace(/[^a-z0-9]+/g, "") === cleanedOpt,
        );
        if (idx >= 0) return headers[idx];
      }
      for (const opt of options) {
        const cleanedOpt = opt.toLowerCase().replace(/[^a-z0-9]+/g, "");
        const idx = headers.findIndex(
          (h) =>
            h.toLowerCase().replace(/[^a-z0-9]+/g, "").includes(cleanedOpt),
        );
        if (idx >= 0) return headers[idx];
      }
      return null;
    };

    const typeKey =
      findHeaderKey(["type", "layout", "layouttype", "unittype", "category"]) || headers[0];
    const priceKey = findHeaderKey([
      "sellingtotalprice",
      "totalprice",
      "sellingprice",
      "price",
      "priceegp",
      "price_egp",
      "unitprice",
      "egp",
      "cost",
      "value",
      "startingpriceegp",
      "pricefromegp",
      "pricesegp",
      "avgprice",
      "grandtotalpricingstructure",
      "unittotalwithfinishingprice",
    ]);
    const bedsKey = findHeaderKey(["beds", "bedrooms", "bedcount", "roomcount"]);
    const areaKey = findHeaderKey([
      "grossarea",
      "area",
      "size",
      "sqm",
      "areasqm",
      "area_sqm",
      "bua",
      "unitarea",
      "aream2",
      "builtarea",
    ]);
    const unitNoKey = findHeaderKey(["unitcode", "unitno", "unitnumber", "unit", "unit_id", "no", "#"]);
    const viewKey = findHeaderKey(["view", "aspect", "unitview"]);
    const statusKey = findHeaderKey(["status", "availability", "unitstatus"]);
    const finishingKey = findHeaderKey(["finishing", "finish", "finishingtype", "finishingstatus", "specs", "state"]);
    // A plan column, when a sheet carries one, holds the plan written on the unit row.
    const planKey = findHeaderKey(["plan", "paymentplan", "payment plan", "payment_plan", "installmentplan", "paymentterms", "payment terms"]);
    // Columns like price5y / price_10_years price the unit under a named plan. They are prices,
    // not the plan text, so they are kept separately instead of being ignored.
    const planPriceKeys = headers
      .map((h) => ({ header: h, m: String(h).match(/^price[\s_-]*(\d+)\s*(?:y|yr|yrs|year|years)$/i) }))
      .filter((x) => x.m)
      .map((x) => ({ header: x.header, planId: `${parseInt(x.m[1], 10)}y` }));

    const knownKeys = new Set(
      [typeKey, priceKey, bedsKey, areaKey, unitNoKey, viewKey, statusKey, finishingKey].filter(Boolean),
    );
    const dataMatrix = rawMatrix.slice(headerIdx + 1);

    dataMatrix.forEach((rowArray, rIdx) => {
      const nonEmpties = rowArray.filter((c) => c !== "");
      if (nonEmpties.length === 0) return;

      const firstVal = String(rowArray[0] || "").toLowerCase();
      if (
        firstVal.startsWith("payment") ||
        firstVal.startsWith("note") ||
        firstVal.startsWith("contact") ||
        firstVal.startsWith("total")
      ) {
        return;
      }

      const rowObj = {};
      headers.forEach((h, cIdx) => {
        const v = rowArray[cIdx];
        if (v !== undefined && v !== null && v !== "") rowObj[h] = v;
      });

      const rawType =
        typeKey && rowObj[typeKey]
          ? String(rowObj[typeKey]).trim()
          : sheetName !== "Availability"
            ? sheetName
            : "Apartment";

      const clusterVal = rowObj["cluster"] || rowObj["Cluster"] || sheetName || "";
      const normalizedType = cleanType(rawType, clusterVal);

      const priceRange = priceKey ? parsePriceRange(rowObj[priceKey]) : { min: 0, max: 0 };
      if (priceRange.min <= 0 && priceRange.max <= 0) {
        // Skip rows without valid price
        return;
      }

      const areaRange = areaKey ? parseAreaRange(rowObj[areaKey]) : { min: 120, max: 120 };
      const beds =
        bedsKey && rowObj[bedsKey] !== undefined && !isNaN(parseInt(String(rowObj[bedsKey])))
          ? parseInt(String(rowObj[bedsKey]))
          : parseBedsFromType(rawType) || 0;
      const unitNo =
        unitNoKey && rowObj[unitNoKey]
          ? String(rowObj[unitNoKey]).replace(/[\r\n]+/g, "").trim()
          : `U-${rIdx + 1}`;
      const view = viewKey && rowObj[viewKey] ? String(rowObj[viewKey]).trim() : "";
      const status =
        statusKey && rowObj[statusKey] ? String(rowObj[statusKey]).trim() : "Available";

      const rawFinishing = finishingKey ? rowObj[finishingKey] : (rowObj["finishing"] || rowObj["finish"]);
      const finishingVal = normalizeFinishing(rawFinishing);

      const extraFields = {};
      Object.keys(rowObj).forEach((k) => {
        if (!knownKeys.has(k) && rowObj[k] !== undefined && rowObj[k] !== "") {
          extraFields[k] = rowObj[k];
        }
      });

      const planText =
        planKey && rowObj[planKey] ? String(rowObj[planKey]).replace(/\s+/g, " ").trim() : "";
      // A row priced under named plans carries those prices, in millions.
      const unitPlanPrices = planPriceKeys
        .map(({ header, planId }) => {
          const raw = rowObj[header];
          if (raw === undefined || raw === null || raw === "") return null;
          const n = typeof raw === "number" ? raw : parsePriceRange(String(raw)).min;
          return n > 0 ? { planId, priceM: n / 1000000 } : null;
        })
        .filter(Boolean);
      // The plan is part of the grouping key, so a type that carries two plans stays two rows
      // instead of silently taking whichever plan was read first.
      const key = `${normalizedType}-${beds}${planText ? `-${planText}` : ""}`;
      if (!breakdownMap[key]) {
        breakdownMap[key] = {
          type: normalizedType,
          beds,
          available: 0,
          minSqm: areaRange.min || 120,
          maxSqm: areaRange.max || 120,
          minPriceM: priceRange.min / 1000000,
          maxPriceM: priceRange.max / 1000000,
          finishing: finishingVal,
          ...(planText ? { paymentPlan: planText } : {}),
          units: [],
        };
      }

      const bd = breakdownMap[key];
      const isSold = status.toLowerCase().includes("sold");
      bd.available += isSold ? 0 : 1;
      if (areaRange.min > 0 && areaRange.min < bd.minSqm) bd.minSqm = areaRange.min;
      if (areaRange.max > bd.maxSqm) bd.maxSqm = areaRange.max;
      if (priceRange.min > 0 && (bd.minPriceM === 0 || priceRange.min / 1000000 < bd.minPriceM))
        bd.minPriceM = priceRange.min / 1000000;
      if (priceRange.max / 1000000 > bd.maxPriceM) bd.maxPriceM = priceRange.max / 1000000;
      if (planText && bd.paymentPlan && bd.paymentPlan !== planText) bd.paymentPlan = undefined;
      unitPlanPrices.forEach(({ planId, priceM }) => {
        if (!bd.planPrices) bd.planPrices = [];
        const existing = bd.planPrices.find((x) => x.planId === planId);
        if (existing) existing.priceM = Math.min(existing.priceM, priceM);
        else bd.planPrices.push({ planId, priceM });
      });

      bd.units.push({
        id: `${defaultSlug}-${rIdx + 1}`,
        unitNo,
        beds,
        finishing: finishingVal,
        areaSqm: areaRange.min || 120,
        view,
        priceEGP: priceRange.min,
        status: isSold ? "Sold" : "Available",
        ...(planText ? { paymentPlan: planText } : {}),
        ...(unitPlanPrices.length ? { planPrices: unitPlanPrices } : {}),
        ...extraFields,
      });
    });
  });

  const breakdown = Object.values(breakdownMap).filter((b) => b.units.length > 0);
  const totalAvailable = breakdown.reduce((acc, curr) => acc + curr.available, 0);

  return {
    slug: defaultSlug,
    developer: developerName,
    totalAvailable,
    breakdown,
    lastUpdated: new Date().toISOString().slice(0, 10),
  };
}

function main() {
  const rootDir = path.join(ROOT, "data", "availability");
  const projectsDir = path.join(rootDir, "projects");

  if (!fs.existsSync(projectsDir)) {
    fs.mkdirSync(projectsDir, { recursive: true });
  }

  const files = [];
  function scan(dir) {
    if (!fs.existsSync(dir)) return;
    const list = fs.readdirSync(dir);
    for (const f of list) {
      const fullPath = path.join(dir, f);
      const stat = fs.statSync(fullPath);
      if (stat.isDirectory()) {
        if (f.toLowerCase() === "raw_source_files") continue;
        scan(fullPath);
      } else if (
        (f.endsWith(".xlsx") || f.endsWith(".xls") || f.endsWith(".csv")) &&
        !f.startsWith("~$")
      ) {
        files.push(fullPath);
      }
    }
  }

  // Scan projects directory only
  scan(projectsDir);

  console.log(`Found ${files.length} project spreadsheet file(s) in data/availability/projects/`);

  // Clear previous public/availability-data folder to completely delete old units
  const availabilityDataDir = path.join(ROOT, "public", "availability-data");
  if (fs.existsSync(availabilityDataDir)) {
    try {
      fs.rmSync(availabilityDataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
    } catch {
      // If Windows file watcher holds a lock, proceed — files will be overwritten in place
    }
  }
  fs.mkdirSync(availabilityDataDir, { recursive: true });

  const projectMap = new Map();

  files.forEach((filePath) => {
    const fileName = path.basename(filePath, path.extname(filePath));
    const slug = fileName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    const pObj = parseUniversalWorkbook(filePath, slug, "Developer");
    if (pObj && pObj.breakdown.length > 0) {
      projectMap.set(slug, pObj);
    }
  });

  const projectsList = Array.from(projectMap.values());

  let unitFilesCount = 0;
  projectsList.forEach((p) => {
    (p.breakdown || []).forEach((b) => {
      if (b.units && b.units.length > 0) {
        const dir = path.join(availabilityDataDir, p.slug);
        if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
        const tSlug = unitTypeSlug(b);
        const filePath = path.join(dir, `${tSlug}.json`);
        fs.writeFileSync(filePath, JSON.stringify(b.units, null, 2), "utf8");
        unitFilesCount++;
      }
    });
  });

  const blocks = projectsList.map((p) => fmtObj(p, "    "));
  const outContent = [
    "// Auto-generated from data/availability/ — do not edit by hand.",
    "// Run: npm run import-availability",
    'import type { ProjectAvailability } from "./availability";',
    "",
    "export const availability: ProjectAvailability[] = [",
    ...blocks.map((b) => `  ${b},`),
    "];",
    "",
  ].join("\n");

  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      fs.writeFileSync(OUT, outContent, "utf8");
      break;
    } catch (err) {
      if (attempt === 4) throw err;
      const start = Date.now();
      while (Date.now() - start < 150) {}
    }
  }
  console.log(
    `Wrote ${projectsList.length} projects & ${unitFilesCount} unit JSON files. Wiped old availability data.`,
  );

  // Sync types in compounds.generated.ts
  const compoundsFile = path.join(ROOT, "src", "data", "compounds.generated.ts");
  if (fs.existsSync(compoundsFile)) {
    let compContent = fs.readFileSync(compoundsFile, "utf8");
    let updatedTypesCount = 0;
    projectsList.forEach((p) => {
      const availTypes = Array.from(new Set((p.breakdown || []).map((b) => b.type))).filter(Boolean);
      if (availTypes.length > 0) {
        const pattern = new RegExp(`("slug":\\s*"${p.slug}"[\\s\\S]*?"types":\\s*\\[)([^\\]]*?)(\\])`, "g");
        if (pattern.test(compContent)) {
          compContent = compContent.replace(pattern, (match, prefix, existingContent, suffix) => {
            let existingList = [];
            try {
              existingList = JSON.parse(`[${existingContent}]`);
            } catch (e) {}
            const combined = availTypes;
            const formatted = combined.map(t => `\n      "${t}"`).join(",");
            return `${prefix}${formatted}\n    ${suffix}`;
          });
          updatedTypesCount++;
        }
      }
    });
    for (let attempt = 0; attempt < 5; attempt++) {
      try {
        fs.writeFileSync(compoundsFile, compContent, "utf8");
        break;
      } catch (err) {
        if (attempt === 4) throw err;
        const start = Date.now();
        while (Date.now() - start < 150) {}
      }
    }
    console.log(`Synced unit types for ${updatedTypesCount} compound(s) in compounds.generated.ts`);
  }
}

syncProjectImages();
  main();


function syncProjectImages() {
  const compoundsFile = path.join(ROOT, "src", "data", "compounds.generated.ts");
  const projectsImgDir = path.join(ROOT, "public", "projects");
  if (!fs.existsSync(compoundsFile) || !fs.existsSync(projectsImgDir)) return;

  let compContent = fs.readFileSync(compoundsFile, "utf8");
  const matches = compContent.matchAll(/(\{\s*"slug":\s*"([^"]+)".*?\})/gs);

  let updatedCount = 0;
  const validExts = [".jpg", ".jpeg", ".png", ".webp", ".gif"];

  for (const m of matches) {
    const block = m[1];
    const slug = m[2];

    const folderPath = path.join(projectsImgDir, slug);
    if (!fs.existsSync(folderPath)) continue;

    const files = fs.readdirSync(folderPath).filter((f) => {
      const ext = path.extname(f).toLowerCase();
      return validExts.includes(ext) && fs.statSync(path.join(folderPath, f)).isFile();
    }).sort();

    if (files.length === 0) continue;

    let heroFile = files[0];
    for (const candidate of ["1.jpg", "hero.jpg", "cover.jpg", "main.jpg", "1.png", "1.jpeg"]) {
      if (files.includes(candidate)) {
        heroFile = candidate;
        break;
      }
    }

    const newHero = `/projects/${slug}/${heroFile}`;
    const newGallery = files.slice(0, 10).map((f) => `/projects/${slug}/${f}`);

    let newBlock = block;
    newBlock = newBlock.replace(/"hero":\s*"[^"]+"/, `"hero": "${newHero}"`);
    const galleryStr = JSON.stringify(newGallery, null, 6);
    newBlock = newBlock.replace(/"gallery":\s*\[.*?\]/s, `"gallery": ${galleryStr}`);

    if (newBlock !== block) {
      compContent = compContent.replace(block, newBlock);
      updatedCount++;
    }
  }

  if (updatedCount > 0) {
    for (let attempt = 0; attempt < 5; attempt++) {
      try {
        fs.writeFileSync(compoundsFile, compContent, "utf8");
        break;
      } catch (err) {
        if (attempt === 4) throw err;
        const start = Date.now();
        while (Date.now() - start < 150) {}
      }
    }
    console.log(`Auto-synced local images for ${updatedCount} compound(s) in compounds.generated.ts`);
  }
}
