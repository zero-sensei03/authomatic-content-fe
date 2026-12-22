import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type DocumentPreviewProps = {
  title?: string;
  content: string;
};

function decodeUnicodeEscapes(value: string): string {
  // Decode Unicode: \u003E, \u00E9, \u{1F600}
  return value
    .replace(/\\u\{([0-9a-fA-F]+)\}/g, (_, hex) => {
      const codePoint = parseInt(hex, 16);

      if (
        codePoint > 0x10ffff ||
        (codePoint >= 0xd800 && codePoint <= 0xdfff)
      ) {
        return _;
      }

      return String.fromCodePoint(codePoint);
    })
    .replace(/\\u([0-9a-fA-F]{4})/g, (_, hex) => {
      return String.fromCharCode(parseInt(hex, 16));
    });
}

function decodeCommonEscapes(value: string): string {
  return value
    // Escaped newline, tab, carriage return
    .replace(/\\r\\n/g, "\n")
    .replace(/\\n/g, "\n")
    .replace(/\\r/g, "\n")
    .replace(/\\t/g, "\t")
    // Escaped Markdown punctuation: \*, \#, \>, \_
    .replace(/\\([\\`*_{}[\]()#+\-.!>|~])/g, "$1");
}

function decodeHtmlEntities(value: string): string {
  const entities: Record<string, string> = {
    "&amp;": "&",
    "&lt;": "<",
    "&gt;": ">",
    "&quot;": '"',
    "&apos;": "'",
    "&nbsp;": "\u00a0",
    "&#39;": "'",
  };

  return value.replace(
    /&(?:amp|lt|gt|quot|apos|nbsp);|&#39;|&#\d+;|&#x[0-9a-f]+;/gi,
    (entity) => {
      if (entities[entity]) return entities[entity];

      const numeric = entity.match(/^&#(\d+);$/);
      const hexadecimal = entity.match(/^&#x([0-9a-f]+);$/i);

      const codePoint = numeric
        ? Number(numeric[1])
        : hexadecimal
          ? parseInt(hexadecimal[1], 16)
          : NaN;

      if (
        !Number.isInteger(codePoint) ||
        codePoint < 0 ||
        codePoint > 0x10ffff ||
        (codePoint >= 0xd800 && codePoint <= 0xdfff)
      ) {
        return entity;
      }

      return String.fromCodePoint(codePoint);
    },
  );
}

export function decodeAIContent(input: unknown): string {
  if (typeof input !== "string") {
    if (input == null) return "";

    // Jika respons berupa object/array, serialisasikan dahulu.
    return JSON.stringify(input, null, 2);
  }

  let result = input.trim();

  // Ulangi agar Unicode yang baru terbuka juga bisa diproses.
  // Batas iterasi mencegah decoding tanpa akhir.
  for (let i = 0; i < 3; i++) {
    const previous = result;

    result = decodeUnicodeEscapes(result);
    result = decodeCommonEscapes(result);
    result = decodeHtmlEntities(result);

    if (result === previous) break;
  }

  return result;
}


export function DocumentPreview({
  content,
}: DocumentPreviewProps) {
  return (
    <div style={{ all: "revert", lineHeight: 2 }}>
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {decodeAIContent(content)}
        </ReactMarkdown>
    </div>
  );
}