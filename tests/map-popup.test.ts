import { describe, expect, it } from "vitest";
import { buildProjectPopupHtml } from "../src/lib/map-popup";

const base = {
  name: "Scenes",
  slug: "scenes",
  developer: "Tatweer Misr",
  hero: "https://images.example/scenes.jpg",
  priceFrom: 15.16,
  deliveryYear: 2029,
  status: "Off-Plan",
  availableCount: 12,
  types: ["Apartment", "Villa"],
};

describe("buildProjectPopupHtml", () => {
  it("renders the normal case unchanged in shape", () => {
    const html = buildProjectPopupHtml(base);

    expect(html).toContain(">Scenes<");
    expect(html).toContain("Tatweer Misr");
    expect(html).toContain("EGP 15.16M");
    expect(html).toContain("12 units available");
    expect(html).toContain('href="/projects/scenes"');
    expect(html).toContain('src="https://images.example/scenes.jpg"');
  });

  // The audit finding: values went into the string raw. Against the old inline
  // template these assertions fail.
  it("escapes a project name that carries markup", () => {
    const html = buildProjectPopupHtml({
      ...base,
      name: `"><script>alert(1)</script>`,
    });

    expect(html).not.toContain("<script>");
    expect(html).not.toContain('"><script');
    expect(html).toContain("&lt;script&gt;");
  });

  it("escapes developer, delivery year, status and unit types", () => {
    const html = buildProjectPopupHtml({
      ...base,
      developer: `<img src=x onerror=alert(1)>`,
      deliveryYear: `<b>2029</b>`,
      status: `<i>x</i>`,
      types: [`<svg onload=alert(1)>`],
    });

    expect(html).not.toContain("<img src=x");
    expect(html).not.toContain("<b>2029</b>");
    expect(html).not.toContain("<i>x</i>");
    expect(html).not.toContain("<svg");
  });

  it("refuses a javascript: hero URL", () => {
    const html = buildProjectPopupHtml({ ...base, hero: "javascript:alert(1)" });
    expect(html).not.toContain("javascript:");
    expect(html).toContain('src=""');
  });

  it("escapes the names of projects sharing a coordinate", () => {
    const html = buildProjectPopupHtml({
      ...base,
      sharedCount: 3,
      sharedNames: [`<script>alert(2)</script>`, "Butterfly"],
      sharedTotal: 3,
    });

    expect(html).not.toContain("<script>");
    expect(html).toContain("&lt;script&gt;");
    expect(html).toContain("projects share this point");
  });
});
