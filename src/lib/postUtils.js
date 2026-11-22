const NAMED_ENTITIES = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  hellip: "…",
  ndash: "–",
  mdash: "—",
  lsquo: "‘",
  rsquo: "’",
  ldquo: "“",
  rdquo: "”",
  middot: "·",
};

export function decodeEntities(text = "") {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, code) => {
    if (code[0] === "#") {
      const n = code[1].toLowerCase() === "x" ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
      return Number.isFinite(n) ? String.fromCodePoint(n) : match;
    }
    return NAMED_ENTITIES[code.toLowerCase()] ?? match;
  });
}

export function stripHtml(html = "") {
  return html.replace(/<[^>]+>/g, "");
}

export function getTitle(post) {
  return decodeEntities(stripHtml(post?.title?.rendered || ""));
}

export function getExcerpt(post, max = 140) {
  const text = decodeEntities(stripHtml(post?.excerpt?.rendered || ""))
    .replace(/\s+/g, " ")
    .replace(/\[…\]|\[&hellip;\]/g, "")
    .trim();
  return text.length > max ? `${text.slice(0, max).trim()}…` : text;
}

export function getFeaturedImage(post) {
  return post?._embedded?.["wp:featuredmedia"]?.[0]?.source_url || null;
}

export function formatDate(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`;
}

export function getReadingMinutes(html = "") {
  const chars = stripHtml(html).replace(/\s+/g, "").length;
  // 한국어 기준 분당 약 500자
  return Math.max(1, Math.round(chars / 500));
}
