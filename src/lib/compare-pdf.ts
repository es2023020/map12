// Client-side comparison PDF, built with jsPDF (no browser print dialog).
// Mirrors the compare page: one column per project, one row per spec, then the
// price-per-m2 block and the payment plans, all from the same computed scope spec the
// matrix, the page cards and the chat summary print.
import type { PerSqmLines, PlanLines } from "@/lib/compare-report";

export interface ComparePdfProject {
  name: string;
  developer: string;
  destination: string;
  priceEgpM: number;
  delivery: string;
  /** The price line exactly as it should print, when the project's millions figure is not enough. */
  priceText?: string;
  /** What this side compares, when it is not the whole project. Empty otherwise. */
  scope?: string;
  perSqm?: PerSqmLines | null;
  plan?: PlanLines | null;
}

export interface ComparePdfRowValue {
  text: string;
  badge?: string;
  isHighlight?: boolean;
}

export interface ComparePdfRow {
  category: string;
  label: string;
  values: ComparePdfRowValue[];
  isDifferent?: boolean;
}

export interface ComparePdfOptions {
  projects: ComparePdfProject[];
  rows: ComparePdfRow[];
  generatedAt?: Date;
  currency?: string;
  fileName?: string;
  documentTitle?: string;
  /** A one-project offer reads better down a portrait page; comparisons stay landscape. */
  orientation?: "landscape" | "portrait";
  disclaimer?: string;
  /** Said in the document itself when the plans are not like-for-like. */
  planNote?: string | null;
}

// Brand palette (deep navy + turquoise accent + warm sand), matching the site.
const NAVY: [number, number, number] = [26, 42, 58];
const ACCENT: [number, number, number] = [58, 170, 183];
const SAND: [number, number, number] = [245, 241, 234];
const INK: [number, number, number] = [32, 38, 45];
const MUTED: [number, number, number] = [110, 120, 130];
const LINE: [number, number, number] = [220, 224, 228];

export async function buildComparePdf(opts: ComparePdfOptions): Promise<any> {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({
    orientation: opts.orientation ?? "landscape",
    unit: "pt",
    format: "a4",
    compress: true,
  });

  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 36;
  const contentW = pageW - margin * 2;
  const colCount = Math.max(opts.projects.length, 1);
  const labelW = Math.min(150, Math.max(110, contentW * 0.22));
  const colW = (contentW - labelW) / colCount;
  const rowPad = 6;
  let y = 0;

  const generatedAt = opts.generatedAt ?? new Date();
  const dateStr = generatedAt.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  function header() {
    doc.setFillColor(...NAVY);
    doc.rect(0, 0, pageW, 74, "F");
    doc.setFillColor(...ACCENT);
    doc.rect(0, 74, pageW, 3, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(17);
    doc.text("PROPERTY ATLAS", margin, 34);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(...ACCENT);
    doc.text(opts.documentTitle ?? "Project Comparison Report", margin, 52);

    doc.setTextColor(220, 226, 232);
    doc.setFontSize(8.5);
    doc.text(
      opts.documentTitle
        ? `Prepared ${dateStr}`
        : `${opts.projects.length} project${opts.projects.length === 1 ? "" : "s"} · generated ${dateStr}`,
      pageW - margin,
      34,
      { align: "right" },
    );
    doc.text(
      opts.documentTitle ? "propertyatlas.vercel.app" : "propertyatlas.info",
      pageW - margin,
      50,
      { align: "right" },
    );
    y = 96;
  }

  function footer() {
    const page = doc.getCurrentPageInfo().pageNumber;
    doc.setDrawColor(...LINE);
    doc.setLineWidth(0.6);
    doc.line(margin, pageH - 30, pageW - margin, pageH - 30);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.setTextColor(...MUTED);
    doc.text("Property Atlas · Egyptian real-estate intelligence", margin, pageH - 16);
    doc.text(`Page ${page}`, pageW - margin, pageH - 16, { align: "right" });
  }

  function ensure(space: number) {
    if (y + space > pageH - 44) {
      footer();
      doc.addPage();
      header();
    }
  }

  function sectionHeader(title: string) {
    doc.setFillColor(...NAVY);
    doc.rect(margin, y, contentW, 16, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.5);
    doc.setTextColor(255, 255, 255);
    doc.text(title, margin + 7, y + 11);
    y += 16;
  }

  header();

  // Project header cards. A side narrowed to a phase or a single unit says so here, so
  // the heading cannot be read as the whole project's figures.
  const hasScope = opts.projects.some((p) => p.scope);
  const cardH = hasScope ? 70 : 56;
  doc.setFillColor(...SAND);
  doc.rect(margin, y, contentW, cardH, "F");
  doc.setDrawColor(...LINE);
  doc.rect(margin, y, contentW, cardH, "S");
  opts.projects.forEach((p, i) => {
    const x = margin + labelW + colW * i;
    if (i > 0) {
      doc.setDrawColor(...LINE);
      doc.line(x, y + 8, x, y + cardH - 8);
    }
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);
    doc.setTextColor(...NAVY);
    const name = doc.splitTextToSize(p.name, colW - 14).slice(0, 1);
    doc.text(name, x + 7, y + 18);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.8);
    doc.setTextColor(...MUTED);
    doc.text(doc.splitTextToSize(p.developer, colW - 14).slice(0, 1), x + 7, y + 32);
    if (p.scope) {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.6);
      doc.setTextColor(...ACCENT);
      doc.text(doc.splitTextToSize(`Comparing: ${p.scope}`, colW - 14).slice(0, 2), x + 7, y + 45);
    }
    doc.setTextColor(...ACCENT);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.text(
      p.priceText ?? `${p.scope ? "" : "from "}EGP ${p.priceEgpM}M`,
      x + 7,
      y + (hasScope ? 62 : 50),
    );
  });
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(...MUTED);
  doc.text("PROJECT", margin + 7, y + 24);
  doc.setFont("helvetica", "normal");
  doc.text(opts.documentTitle ? "offer basis" : "side-by-side", margin + 7, y + 38);
  y += cardH + 10;

  // Category + rows
  let lastCategory = "";
  for (const row of opts.rows) {
    if (row.category !== lastCategory) {
      ensure(30);
      doc.setFillColor(...NAVY);
      doc.rect(margin, y, contentW, 16, "F");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.5);
      doc.setTextColor(255, 255, 255);
      doc.text(row.category.toUpperCase(), margin + 7, y + 11);
      y += 16;
      lastCategory = row.category;
    }

    const cellTexts = row.values.map((v) => doc.splitTextToSize(String(v.text ?? "—"), colW - 14));
    const labelLines = doc.splitTextToSize(row.label, labelW - 12);
    const maxLines = Math.max(labelLines.length, ...cellTexts.map((t: string[]) => t.length), 1);
    const rowH = Math.max(
      22,
      maxLines * 9 + rowPad * 2 + (row.values.some((v) => v.badge) ? 10 : 0),
    );
    ensure(rowH);

    doc.setFillColor(
      row.isDifferent ? 250 : 255,
      row.isDifferent ? 250 : 255,
      row.isDifferent ? 250 : 255,
    );
    doc.rect(margin, y, contentW, rowH, "F");
    doc.setDrawColor(...LINE);
    doc.setLineWidth(0.5);
    doc.line(margin, y + rowH, pageW - margin, y + rowH);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.2);
    doc.setTextColor(...INK);
    doc.text(labelLines, margin + 7, y + rowPad + 7);

    row.values.forEach((v, i) => {
      const x = margin + labelW + colW * i;
      doc.setFont("helvetica", v.isHighlight ? "bold" : "normal");
      doc.setFontSize(8.2);
      doc.setTextColor(...(v.isHighlight ? ACCENT : INK));
      doc.text(cellTexts[i], x + 7, y + rowPad + 7);
      if (v.badge) {
        doc.setFont("helvetica", "bold");
        doc.setFontSize(6.6);
        doc.setTextColor(...ACCENT);
        doc.text(
          String(v.badge).toUpperCase(),
          x + 7,
          y + rowPad + 7 + cellTexts[i].length * 9 + 3,
        );
      }
    });
    y += rowH;
  }

  // Price per m2, one card per project, from the same block the matrix row prints.
  if (opts.projects.some((p) => p.perSqm)) {
    ensure(76);
    y += 6;
    sectionHeader("PRICE PER M²");
    const h = 58;
    ensure(h + 6);
    doc.setFillColor(...SAND);
    doc.rect(margin, y, contentW, h, "F");
    doc.setDrawColor(...LINE);
    doc.rect(margin, y, contentW, h, "S");
    opts.projects.forEach((p, i) => {
      const x = margin + labelW + colW * i;
      if (i > 0) {
        doc.setDrawColor(...LINE);
        doc.line(x, y + 6, x, y + h - 6);
      }
      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.6);
      doc.setTextColor(...ACCENT);
      doc.text(p.name.toUpperCase(), x + 7, y + 13);
      if (p.perSqm) {
        doc.setFontSize(11);
        doc.setTextColor(...NAVY);
        doc.text(p.perSqm.figure, x + 7, y + 27);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(7.4);
        doc.setTextColor(...INK);
        doc.text(doc.splitTextToSize(p.perSqm.detail, colW - 14).slice(0, 1), x + 7, y + 39);
        doc.setTextColor(...MUTED);
        doc.text(doc.splitTextToSize(p.perSqm.range, colW - 14).slice(0, 1), x + 7, y + 50);
      } else {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(7.6);
        doc.setTextColor(...MUTED);
        doc.text("No unit data", x + 7, y + 27);
      }
    });
    y += h;
  }

  // Payment plans, the same figures the page's plan cards show.
  if (opts.projects.some((p) => p.plan)) {
    ensure(96);
    y += 10;
    sectionHeader("PAYMENT PLANS");
    const h = 98;
    ensure(h + 6);
    doc.setFillColor(...SAND);
    doc.rect(margin, y, contentW, h, "F");
    doc.setDrawColor(...LINE);
    doc.rect(margin, y, contentW, h, "S");
    opts.projects.forEach((p, i) => {
      const x = margin + labelW + colW * i;
      if (i > 0) {
        doc.setDrawColor(...LINE);
        doc.line(x, y + 6, x, y + h - 6);
      }
      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.6);
      doc.setTextColor(...ACCENT);
      doc.text(p.name.toUpperCase(), x + 7, y + 13);
      if (p.plan) {
        doc.setTextColor(...NAVY);
        doc.setFontSize(8.6);
        doc.text(doc.splitTextToSize(p.plan.title, colW - 14).slice(0, 1), x + 7, y + 25);
        let ly = y + 36;
        for (const row of p.plan.rows) {
          doc.setFont("helvetica", "normal");
          doc.setFontSize(7.4);
          doc.setTextColor(...MUTED);
          doc.text(row.label, x + 7, ly);
          doc.setFont("helvetica", "bold");
          doc.setTextColor(...INK);
          doc.text(row.value, x + colW * 0.56, ly, { align: "right" });
          ly += 9;
        }
        doc.setFont("helvetica", "normal");
        doc.setFontSize(6.9);
        doc.setTextColor(...MUTED);
        doc.text(doc.splitTextToSize(p.plan.basis, colW - 14).slice(0, 2), x + 7, y + h - 12);
      } else {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(7.6);
        doc.setTextColor(...MUTED);
        doc.text("No plan published", x + 7, y + 27);
      }
    });
    y += h;
  }

  if (opts.planNote) {
    const note = doc.splitTextToSize(opts.planNote, contentW - 14);
    const noteH = note.length * 9 + 12;
    ensure(noteH + 8);
    y += 8;
    doc.setFillColor(253, 246, 231);
    doc.rect(margin, y, contentW, noteH, "F");
    doc.setDrawColor(226, 190, 120);
    doc.setLineWidth(0.6);
    doc.rect(margin, y, contentW, noteH, "S");
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.6);
    doc.setTextColor(...INK);
    doc.text(note, margin + 7, y + 11);
    y += noteH;
  }

  ensure(46);
  y += 10;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.setTextColor(...MUTED);
  doc.text(
    doc.splitTextToSize(
      opts.disclaimer ??
        "Prices and payment terms reflect the listings used in this comparison. " +
          "Availability changes daily; confirm with the developer before committing.",
      contentW - 14,
    ),
    margin + 7,
    y,
  );

  footer();
  return doc;
}

export async function downloadComparePdf(opts: ComparePdfOptions): Promise<string> {
  const doc = await buildComparePdf(opts);
  const stamp = (opts.generatedAt ?? new Date()).toISOString().slice(0, 10);
  const fileName = opts.fileName ?? `property-atlas-comparison-${stamp}.pdf`;
  doc.save(fileName);
  return fileName;
}
