
import DOMPurify from "dompurify";

export function decodeAIHtml(input: unknown): string {
  if (typeof input !== "string") {
    return "";
  }

  let html = input.trim();

  // Lapisan 1: decode JSON string jika input dibungkus tanda kutip.
  // JSON.parse otomatis menangani \n, \", dan \u003C.
  if (html.startsWith('"') && html.endsWith('"')) {
    try {
      const parsed: unknown = JSON.parse(html);

      if (typeof parsed === "string") {
        html = parsed;
      }
    } catch {
      // Bukan JSON string valid; lanjutkan decoding biasa.
    }
  }

  // Lapisan 2: decode Unicode escape yang masih tersisa.
  html = html.replace(
    /\\u([0-9a-fA-F]{4})/g,
    (_, hex: string) =>
      String.fromCharCode(parseInt(hex, 16)),
  );

  // Lapisan 3: hapus Markdown code fence pembungkus.
  html = html
    .replace(/^\s*```(?:html)?[ \t]*\r?\n/i, "")
    .replace(/\r?\n```[ \t]*\s*$/, "")
    .trim();

  // Lapisan 4: sanitasi HTML, pertahankan CSS untuk preview.
  return DOMPurify.sanitize(html, {
    WHOLE_DOCUMENT: true,
    ADD_TAGS: ["style"],
    ADD_ATTR: ["class", "style"],
  });
}
