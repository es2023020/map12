import { describe, expect, it } from "vitest";
import { escapeHtml, safeUrl } from "../src/lib/escape-html";

describe("escapeHtml", () => {
  it("neutralises the characters that can break out of markup", () => {
    expect(escapeHtml(`<img src=x onerror="alert(1)">`)).toBe(
      "&lt;img src=x onerror=&quot;alert(1)&quot;&gt;",
    );
  });

  it("escapes single quotes, ampersands and backticks", () => {
    expect(escapeHtml(`it's & \`tick\``)).toBe("it&#39;s &amp; &#96;tick&#96;");
  });

  it("treats null and undefined as empty", () => {
    expect(escapeHtml(null)).toBe("");
    expect(escapeHtml(undefined)).toBe("");
  });

  it("stringifies numbers", () => {
    expect(escapeHtml(12.5)).toBe("12.5");
  });
});

describe("safeUrl", () => {
  it("keeps http, https, protocol relative and same-origin paths", () => {
    expect(safeUrl("https://images.example/a.jpg")).toBe("https://images.example/a.jpg");
    expect(safeUrl("//cdn.example/a.jpg")).toBe("//cdn.example/a.jpg");
    expect(safeUrl("/projects/scenes")).toBe("/projects/scenes");
  });

  it("drops javascript and data URLs", () => {
    expect(safeUrl("javascript:alert(1)")).toBe("");
    expect(safeUrl("JavaScript:alert(1)")).toBe("");
    expect(safeUrl("data:text/html;base64,PHNjcmlwdD4=")).toBe("");
    expect(safeUrl("vbscript:msgbox(1)")).toBe("");
  });

  it("drops empty values", () => {
    expect(safeUrl(undefined)).toBe("");
    expect(safeUrl("   ")).toBe("");
  });
});
