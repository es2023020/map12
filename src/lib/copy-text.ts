// Copying is not one call. A page can be opened in a browser that refuses the async
// clipboard (in-app browsers, a page without permission, a non-secure context), and a
// share button that silently does nothing in that case reads as a broken button. This
// tries the clipboard, then the older selection copy, and finally tells the caller to
// show the text so the person can copy it themselves.

export type CopyOutcome = "clipboard" | "execCommand" | "manual";

export type CopyDeps = {
  /** navigator.clipboard, when the page has one. */
  clipboard?: { writeText(text: string): Promise<void> } | null;
  /** The selection-based copy, normally a textarea plus document.execCommand("copy"). */
  execCommandCopy?: (text: string) => boolean;
};

export async function copyText(text: string, deps: CopyDeps): Promise<CopyOutcome> {
  const clipboard = deps.clipboard;
  if (clipboard && typeof clipboard.writeText === "function") {
    try {
      await clipboard.writeText(text);
      return "clipboard";
    } catch {
      // Refused: fall through to the older path rather than reporting a dead button.
    }
  }
  if (deps.execCommandCopy) {
    try {
      if (deps.execCommandCopy(text)) return "execCommand";
    } catch {
      // Fall through to manual.
    }
  }
  return "manual";
}
