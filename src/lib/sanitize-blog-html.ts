/** Strips leading numbering markers such as `1. ` or `Step 1: ` from headings. */
export function stripLeadingHeadingPrefix(text: string): string {
  return text.replace(/^\s*(?:<strong>)?\s*(?:Step\s+\d+\s*:\s*|\d+\.\s*)/i, (prefix: string) =>
    prefix.startsWith("<strong") ? "<strong>" : ""
  );
}

/**
 * Deterministic sanitizer for article HTML blocks shared identically between
 * SSR (`app/blog/[slug]/page.tsx`) and client render (`BlogDetail.tsx`).
 *
 * - Removes empty rich-editor spacer paragraphs
 * - Demotes any accidental nested `<h1>` elements to `<h2>`
 * - Restores scannable outline hierarchy by converting oversized or multi-sentence
 *   body copy accidentally styled as `<h2>` into `<p>` or `<div>` while preserving
 *   anchors and inner inline markup (such as `<a>` links and `<strong>`).
 */
export function sanitizeBlogHtmlBlock(rawHtml: string): string {
  if (!rawHtml || typeof rawHtml !== "string") return "";

  let html = rawHtml
    .replace(/<p[^>]*>\s*(<br\s*\/?>|\s|&nbsp;)*\s*<\/p>/gi, "")
    .replace(/<div[^>]*>\s*(<br\s*\/?>|\s|&nbsp;)*\s*<\/div>/gi, "")
    .replace(/(<br\s*\/?\s*>[\s]*){3,}/gi, "<br><br>")
    .replace(/<h1(\s[^>]*)?>/gi, "<h2$1>")
    .replace(/<\/h1>/gi, "</h2>");

  html = html.replace(/<h2(\b[^>]*)>([\s\S]*?)<\/h2>/gi, (full, attrs = "", inner = "") => {
    const plainText = inner
      .replace(/<[^>]+>/g, " ")
      .replace(/&nbsp;/gi, " ")
      .replace(/\s+/g, " ")
      .trim();

    if (!plainText && !/<(img|figure|table|ul|ol|p|div)\b/i.test(inner)) {
      return "";
    }

    // Never leave block-level structures nested inside an <h2>
    if (/<(p|ul|ol|li|table|tr|td|div|blockquote|pre)\b/i.test(inner)) {
      return `<div${attrs} class="blog-demoted-block">${inner}</div>`;
    }

    // Body paragraphs or multi-sentence lead-ins accidentally pasted/formatted as H2
    const looksMultiSentence =
      /[.!?]\s+[A-Z0-9]/.test(plainText) ||
      (plainText.includes(".") && plainText.length > 95);

    if (plainText.length > 135 || looksMultiSentence) {
      return `<p${attrs}>${inner}</p>`;
    }

    return `<h2${attrs}>${stripLeadingHeadingPrefix(inner)}</h2>`;
  });

  html = html.replace(/<h3(\b[^>]*)>([\s\S]*?)<\/h3>/gi, (_full, attrs = "", inner = "") => {
    return `<h3${attrs}>${stripLeadingHeadingPrefix(inner)}</h3>`;
  });

  return html.trim();
}
