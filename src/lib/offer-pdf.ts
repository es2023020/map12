import { calculateOffer, offerMoney, OFFER_NOTICE, type OfferSnapshot } from "./property-offer";

/** The one photo a project already ships, used as the offer's cover. */
export type OfferHero = { dataUrl: string; width: number; height: number };

export type OfferDetails = NonNullable<OfferSnapshot["details"]>;

const NAVY: [number, number, number] = [26, 42, 58];
const ACCENT: [number, number, number] = [58, 170, 183];
const SAND: [number, number, number] = [245, 241, 234];
const INK: [number, number, number] = [32, 38, 45];
const MUTED: [number, number, number] = [110, 120, 130];
const LINE: [number, number, number] = [220, 224, 228];

const money = (n: number) => offerMoney(n).replace("EGP ", "EGP ");
const shortMoney = (n: number) => `EGP ${n.toLocaleString("en-GB")}`;

export async function buildOfferPdf(snapshot: OfferSnapshot, hero?: OfferHero | null) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ orientation: "portrait", unit: "pt", format: "a4", compress: true });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 36;
  const contentW = pageW - margin * 2;
  const { price, lines, total } = calculateOffer(snapshot);
  const prepared = new Date(`${snapshot.date}T12:00:00Z`).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  // ── Cover band ───────────────────────────────────────────────────────────
  const compact = lines.length > 3;
  const bandH = compact ? 214 : 232;
  doc.setFillColor(...NAVY);
  doc.rect(0, 0, pageW, bandH, "F");
  const photoW = hero ? Math.min(268, contentW * 0.52) : 0;
  if (hero) {
    const x = pageW - photoW;
    const scale = Math.max(photoW / hero.width, bandH / hero.height);
    const w = hero.width * scale;
    const h = hero.height * scale;
    doc.saveGraphicsState();
    doc.rect(x, 0, photoW, bandH);
    doc.clip();
    doc.discardPath();
    // Sit the crop a little below centre so the sky and any burned-in title do not dominate.
    doc.addImage(hero.dataUrl, "JPEG", x + (photoW - w) / 2, (bandH - h) * 0.75, w, h);
    doc.restoreGraphicsState();
  }

  const textW = pageW - margin * 2 - photoW - (hero ? 18 : 0);
  let ty = 44;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(...ACCENT);
  doc.text("P R O P E R T Y   A T L A S", margin, ty);
  ty += 26;
  doc.setFontSize(26);
  doc.setTextColor(255, 255, 255);
  const nameLines = doc.splitTextToSize(snapshot.project, textW).slice(0, 3);
  doc.text(nameLines, margin, ty);
  ty += (nameLines.length - 1) * 28 + 22;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10.5);
  doc.setTextColor(203, 214, 224);
  doc.text(doc.splitTextToSize(snapshot.developer, textW).slice(0, 2), margin, ty);
  ty += 18;
  doc.setFontSize(9.5);
  doc.setTextColor(...ACCENT);
  doc.text(doc.splitTextToSize(snapshot.unit, textW).slice(0, 2), margin, ty);
  ty += 20;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(170, 184, 196);
  doc.text(`Prepared ${prepared}`, margin, ty);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(19);
  doc.setTextColor(255, 255, 255);
  doc.text(money(price), margin, bandH - 26);

  // ── The two numbers a client asks for first ──────────────────────────────
  const downPayment = lines[0]?.amount ?? 0;
  const statY = bandH + 26;
  const statH = compact ? 62 : 68;
  const statW = (contentW - 14) / 2;
  const stat = (x: number, label: string, value: string, accent: boolean) => {
    doc.setFillColor(...SAND);
    doc.roundedRect(x, statY, statW, statH, 6, 6, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7);
    doc.setTextColor(...MUTED);
    doc.text(label.toUpperCase(), x + 14, statY + 20);
    doc.setFontSize(20);
    doc.setTextColor(...(accent ? ACCENT : NAVY));
    doc.text(value, x + 14, statY + 50);
  };
  stat(margin, "Down payment", shortMoney(downPayment), true);
  stat(margin + statW + 14, "Total due", shortMoney(total), false);

  // ── Unit card grid ───────────────────────────────────────────────────────
  let y = statY + statH + (compact ? 24 : 30);
  const sectionLabel = (text: string) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.setTextColor(...NAVY);
    doc.text(text.toUpperCase(), margin, y);
    doc.setDrawColor(...LINE);
    doc.setLineWidth(0.8);
    doc.line(margin, y + 6, pageW - margin, y + 6);
    y += 20;
  };
  sectionLabel("The unit");

  const d = snapshot.details;
  // A card only prints when there is something to print: a blank card reads as a gap.
  const cards: Array<[string, string]> = (
    [
      ["Type", d?.type],
      ["Area", d?.area],
      ["Bedrooms", d?.beds],
      ["Cluster", d?.cluster],
      ["Delivery", d?.delivery],
      [
        "Source",
        snapshot.basis === "starting" ? "Developer list, starting price" : "Developer list",
      ],
    ] as Array<[string, string | undefined]>
  ).filter((entry): entry is [string, string] => {
    const value = entry[1]?.trim();
    return Boolean(value) && value !== "Not listed" && value !== "—";
  });
  const cardGap = 8;
  const perRow = 3;
  const cardW = (contentW - cardGap * (perRow - 1)) / perRow;
  const cardH = 44;
  cards.forEach(([label, value], i) => {
    const x = margin + (i % perRow) * (cardW + cardGap);
    const cy = y + Math.floor(i / perRow) * (cardH + cardGap);
    doc.setFillColor(...SAND);
    doc.roundedRect(x, cy, cardW, cardH, 5, 5, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(6.4);
    doc.setTextColor(...MUTED);
    doc.text(label.toUpperCase(), x + 10, cy + 15);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(...INK);
    doc.text(doc.splitTextToSize(value, cardW - 20).slice(0, 2), x + 10, cy + 31);
  });
  y += Math.ceil(cards.length / perRow) * (cardH + cardGap) - cardGap + (compact ? 20 : 24);

  // ── Schedule table ───────────────────────────────────────────────────────
  sectionLabel("Payment schedule");
  const cols = {
    payment: margin + 8,
    count: margin + contentW * 0.5,
    each: margin + contentW * 0.7,
    total: pageW - margin - 8,
  };
  const headerH = 20;
  doc.setFillColor(...NAVY);
  doc.rect(margin, y, contentW, headerH, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(6.8);
  doc.setTextColor(255, 255, 255);
  doc.text("PAYMENT", cols.payment, y + 13);
  doc.text("PAYMENTS", cols.count, y + 13, { align: "right" });
  doc.text("EACH", cols.each, y + 13, { align: "right" });
  doc.text("TOTAL", cols.total, y + 13, { align: "right" });
  y += headerH;

  const rowH = 19;
  lines.forEach((line, i) => {
    if (i % 2 === 0) {
      doc.setFillColor(250, 249, 247);
      doc.rect(margin, y, contentW, rowH, "F");
    }
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.4);
    doc.setTextColor(...INK);
    doc.text(doc.splitTextToSize(line.label, contentW * 0.44).slice(0, 1), cols.payment, y + 13);
    doc.setTextColor(...MUTED);
    doc.text(String(line.count ?? 1), cols.count, y + 13, { align: "right" });
    doc.setTextColor(...INK);
    doc.text(shortMoney(line.amount), cols.each, y + 13, { align: "right" });
    doc.text(shortMoney(line.subtotal ?? line.amount), cols.total, y + 13, { align: "right" });
    doc.setDrawColor(...LINE);
    doc.setLineWidth(0.5);
    doc.line(margin, y + rowH, pageW - margin, y + rowH);
    y += rowH;
  });
  doc.setFillColor(...SAND);
  doc.rect(margin, y, contentW, 22, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(...NAVY);
  doc.text("Total due", cols.payment, y + 15);
  doc.text(shortMoney(total), cols.total, y + 15, { align: "right" });
  y += 22 + (compact ? 18 : 22);

  // ── Timeline: what falls when ────────────────────────────────────────────
  const steps: Array<{ label: string; amount: string }> = [];
  const monthly = lines.filter((l) => /monthly/i.test(l.label) && (l.count ?? 1) > 1);
  const lumps = lines.filter((l) => !/monthly/i.test(l.label));
  lumps.forEach((l, i) => {
    const when = l.label.startsWith("At 3 months")
      ? "Month 3"
      : l.label.startsWith("At 6 months")
        ? "Month 6"
        : l.label.startsWith("At handover")
          ? "Handover"
          : l.label;
    steps.push({ label: i === 0 ? "Signing" : when, amount: shortMoney(l.amount) });
  });
  const monthlyCount = monthly.reduce((n, l) => n + (l.count ?? 0), 0);
  const monthlyEach = monthly[0]?.amount ?? 0;
  if (monthlyCount > 0)
    steps.push({ label: `${monthlyCount} monthly`, amount: `from ${shortMoney(monthlyEach)}` });
  if (!monthlyCount && steps.length === 0)
    steps.push({ label: "Cash on signing", amount: shortMoney(total) });

  // The terms and the disclaimer are fixed text and always print; the timeline is
  // dropped only when the page has no room left for it.
  const termLines = doc.splitTextToSize(snapshot.terms, contentW);
  const termsH = 20 + termLines.length * 11;
  const note = doc.splitTextToSize(OFFER_NOTICE, contentW - 16);
  const noteH = note.length * 9.6 + 12;
  const noteY = pageH - 44 - noteH;
  const showTimeline = y + 20 + 44 + termsH + 14 <= noteY - 8;

  if (showTimeline) {
    sectionLabel("How it falls");
    const trackY = y + 30;
    doc.setDrawColor(...LINE);
    doc.setLineWidth(1.6);
    doc.line(margin + 6, trackY, pageW - margin - 6, trackY);
    const gap = (contentW - 12) / Math.max(steps.length - 1, 1);
    steps.forEach((step, i) => {
      const cx = steps.length === 1 ? margin + contentW / 2 : margin + 6 + i * gap;
      doc.setFillColor(...(i === 0 ? ACCENT : NAVY));
      doc.circle(cx, trackY, 3.4, "F");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.2);
      doc.setTextColor(...INK);
      // The end labels would run off the page if centred, so they align inward.
      const align =
        i === 0 && steps.length > 1
          ? "left"
          : i === steps.length - 1 && steps.length > 1
            ? "right"
            : "center";
      doc.text(doc.splitTextToSize(step.label, gap - 8)[0] ?? step.label, cx, trackY - 12, {
        align,
      });
      doc.setFont("helvetica", "normal");
      doc.setTextColor(...MUTED);
      doc.text(step.amount, cx, trackY + 16, { align });
    });
    y = trackY + 40;
  }

  // ── Terms and disclaimer ─────────────────────────────────────────────────
  sectionLabel(snapshot.custom ? "Terms (custom estimate)" : "Terms");
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.6);
  doc.setTextColor(...INK);
  doc.text(termLines, margin, y);

  doc.setFillColor(253, 246, 231);
  doc.rect(margin, noteY, contentW, noteH, "F");
  doc.setDrawColor(226, 190, 120);
  doc.setLineWidth(0.6);
  doc.rect(margin, noteY, contentW, noteH, "S");
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.4);
  doc.setTextColor(...INK);
  doc.text(note, margin + 8, noteY + 12);

  // ── Footer, unchanged ────────────────────────────────────────────────────
  doc.setDrawColor(...LINE);
  doc.setLineWidth(0.6);
  doc.line(margin, pageH - 30, pageW - margin, pageH - 30);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.setTextColor(...MUTED);
  doc.text("Property Atlas · Egyptian real-estate intelligence", margin, pageH - 16);
  doc.text("Page 1", pageW - margin, pageH - 16, { align: "right" });

  return doc;
}

/** The project photo the offer uses, as a data URL jsPDF can embed. */
export async function loadOfferHero(slug: string): Promise<OfferHero | null> {
  const url = `/projects/${slug}/1.jpg`;
  try {
    const response = await fetch(url);
    if (!response.ok) return null;
    const blob = await response.blob();
    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(blob);
    });
    const size = await new Promise<{ width: number; height: number }>((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve({ width: image.naturalWidth, height: image.naturalHeight });
      image.onerror = () => reject(new Error("image failed"));
      image.src = dataUrl;
    });
    return { dataUrl, ...size };
  } catch {
    return null;
  }
}

export async function downloadOfferPdf(snapshot: OfferSnapshot): Promise<string> {
  const hero = await loadOfferHero(snapshot.slug);
  const doc = await buildOfferPdf(snapshot, hero);
  const fileName = `property-atlas-offer-${snapshot.slug}-${snapshot.date}.pdf`;
  doc.save(fileName);
  return fileName;
}
