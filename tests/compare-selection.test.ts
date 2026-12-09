import { describe, expect, test } from "vitest";
import {
  buildCompareUrl,
  compareHeadline,
  compareShareSummary,
  decodeSelection,
  encodeSelection,
} from "../src/lib/compare-selection";

const known = (slug: string) => ["ogami", "marassi", "badya", "mivida"].includes(slug);

describe("compare selection in a URL", () => {
  test("round-trips projects, scope and order", () => {
    const slots = [
      { slug: "marassi", scope: "t2" },
      { slug: "ogami", scope: "all" as const },
    ];
    const decoded = decodeSelection(encodeSelection(slots), known);
    expect(decoded.slots).toEqual([
      { slug: "marassi", scope: "t2" },
      { slug: "ogami", scope: "all" },
    ]);
    expect(decoded.missing).toEqual([]);
  });

  test("names projects the site no longer has and keeps the rest in order", () => {
    const raw = "gone-project~-1,badya~0,another-gone~3";
    const decoded = decodeSelection(raw, known);
    expect(decoded.slots).toEqual([{ slug: "badya", scope: "t0" }]);
    expect(decoded.missing).toEqual(["gone-project", "another-gone"]);
  });

  test("a link with only dead projects decodes to nothing and names them", () => {
    const decoded = decodeSelection("gone~-1,also-gone~-1", known);
    expect(decoded.slots).toEqual([]);
    expect(decoded.missing).toEqual(["gone", "also-gone"]);
  });

  test("ten projects fit and an eleventh is dropped, never truncated mid-slug", () => {
    const slots = Array.from({ length: 12 }, (_, i) => ({ slug: `project-number-${i}`, scope: "all" }));
    const encoded = encodeSelection(slots);
    expect(encoded.split(",")).toHaveLength(10);
    expect(encoded.split(",").every((t) => t.endsWith("~all"))).toBe(true);
  });

  test("garbage scope falls back to the whole project, duplicates collapse", () => {
    const decoded = decodeSelection("ogami~abc,ogami~4,marassi~", known);
    expect(decoded.slots).toEqual([
      { slug: "ogami", scope: "all" },
      { slug: "marassi", scope: "all" },
    ]);
  });

  test("a phase and a single unit survive the round trip", () => {
    const slots = [
      { slug: "ogami", scope: "c:Bloom Island" },
      { slug: "marassi", scope: "u:marassi-17" },
    ];
    expect(decodeSelection(encodeSelection(slots), known).slots).toEqual(slots);
  });

  test("an empty selection makes a clean URL", () => {
    expect(buildCompareUrl("https://example.com/", [], { currency: "EGP" })).toBe(
      "https://example.com/compare?cur=EGP",
    );
  });

  test("the Arabic link carries the language in its path", () => {
    const url = buildCompareUrl("https://example.com", [{ slug: "ogami", scope: "all" }], {
      lang: "ar",
      currency: "USD",
    });
    expect(url.startsWith("https://example.com/ar/compare?")).toBe(true);
    expect(url).toContain("cur=USD");
    expect(decodeSelection(new URL(url).searchParams.get("c") ?? "", known).slots).toEqual([
      { slug: "ogami", scope: "all" },
    ]);
  });

  test("the chat line names every project with its price and delivery", () => {
    const line = compareShareSummary([
      { name: "Ogami", priceText: "EGP 22.75M", delivery: "2028" },
      { name: "Marassi", priceText: "EGP 16.00M", delivery: "Delivered" },
    ]);
    expect(line).toBe(
      "Ogami vs Marassi: Ogami: EGP 22.75M, 2028 | Marassi: EGP 16.00M, Delivered",
    );
  });

  test("the preview headline reads as a comparison", () => {
    expect(compareHeadline(["Ogami", "Marassi"]).title).toContain("Ogami vs Marassi");
    expect(compareHeadline([]).title).toContain("Side-by-Side");
    expect(compareHeadline(["A", "B", "C", "D"]).title).toContain("and 2 more");
  });
});

import { compareChatSummary } from "../src/lib/compare-selection";

describe("the chat summary", () => {
  const entries = [
    {
      name: "Ogami",
      developer: "SODIC",
      destination: "Ras El Hekma",
      priceText: "from EGP 22,750,000",
      bua: "63–394 m²",
      delivery: "2028",
      payment: "5% down, up to 8 years",
      perSqm: "EGP 151,616 / m²",
    },
    {
      name: "Marassi",
      developer: "Emaar Misr",
      destination: "Sidi Abdel Rahman",
      priceText: "from EGP 16,000,000",
      bua: "—",
      delivery: "Delivered",
      payment: "Not published",
      perSqm: "—",
    },
  ];

  test("one block per project, the link last, and no dashes", () => {
    const text = compareChatSummary(entries, "https://x/compare?c=a");
    expect(text.split("\n\n")).toHaveLength(4);
    expect(text).toContain("1. Ogami (SODIC · Ras El Hekma)");
    expect(text).toContain("from EGP 22,750,000 · 63–394 m² · 2028");
    expect(text).not.toContain("—");
    expect(text).not.toContain("Not published");
    expect(text.endsWith("https://x/compare?c=a")).toBe(true);
  });

  test("stays short enough to paste", () => {
    const many = Array.from({ length: 10 }, () => entries[0]);
    const text = compareChatSummary(many, "https://x/compare?c=a");
    expect(text.length).toBeLessThan(2000);
  });

  test("an empty comparison is just the link", () => {
    expect(compareChatSummary([], "https://x")).toBe("https://x");
  });
});
