import { describe, expect, test } from "vitest";
import { copyText } from "../src/lib/copy-text";

describe("copyText", () => {
  test("uses the clipboard when the browser allows it", async () => {
    let written = "";
    const outcome = await copyText("hello", {
      clipboard: { writeText: async (t) => { written = t; } },
      execCommandCopy: () => { throw new Error("should not be needed"); },
    });
    expect(outcome).toBe("clipboard");
    expect(written).toBe("hello");
  });

  test("falls back to the selection copy when the clipboard refuses", async () => {
    const outcome = await copyText("hello", {
      clipboard: { writeText: async () => { throw new DOMException("denied", "NotAllowedError"); } },
      execCommandCopy: (t) => t === "hello",
    });
    expect(outcome).toBe("execCommand");
  });

  test("falls back when the page has no clipboard at all", async () => {
    const outcome = await copyText("hello", { clipboard: null, execCommandCopy: () => true });
    expect(outcome).toBe("execCommand");
  });

  test("asks for a manual copy when both paths fail", async () => {
    const outcome = await copyText("hello", {
      clipboard: { writeText: async () => { throw new Error("nope"); } },
      execCommandCopy: () => false,
    });
    expect(outcome).toBe("manual");
  });

  test("does not throw when the selection copy throws", async () => {
    const outcome = await copyText("hello", {
      execCommandCopy: () => { throw new Error("document is not ready"); },
    });
    expect(outcome).toBe("manual");
  });
});
