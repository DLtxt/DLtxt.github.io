// Nunjucks filters. Dates are rendered in UTC so a post's date never shifts
// with the build machine's timezone.

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function isoDate(date) {
  return new Date(date).toISOString().slice(0, 10);
}

export function isoDateTime(date) {
  return new Date(date).toISOString();
}

export function longDate(date) {
  const d = new Date(date);
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

export function year(date) {
  return new Date(date).getUTCFullYear();
}

function plainText(html) {
  return String(html ?? "")
    .replace(/<(script|style|figure)[\s\S]*?<\/\1>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z#0-9]+;/gi, " ");
}

export function wordCount(html) {
  return plainText(html).split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
}

export function readingTime(html) {
  return Math.max(1, Math.round(wordCount(html) / 230));
}

export function thousands(n) {
  return Number(n).toLocaleString("en-US");
}

// [{ level, id, text }] for every h2/h3 that markdown gave an id.
export function toc(html) {
  const items = [];
  const re = /<h([23]) id="([^"]+)"[^>]*>([\s\S]*?)<\/h\1>/g;
  for (const [, level, id, inner] of String(html ?? "").matchAll(re)) {
    const text = inner
      .replace(/<a class="h-anchor"[\s\S]*?<\/a>/g, "")
      .replace(/<[^>]+>/g, "")
      .replace(/&amp;/g, "&")
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .trim();
    items.push({ level: Number(level), id, text });
  }
  return items;
}

// Advisory-style identifier, numbered per year like CVE IDs: DL-2026-002.
export function advisoryId(page, posts) {
  const y = year(page.date);
  const sameYear = (posts ?? []).filter((p) => year(p.date) === y).sort((a, b) => a.date - b.date);
  const n = sameYear.findIndex((p) => p.url === page.url) + 1;
  return `DL-${y}-${String(n || 1).padStart(3, "0")}`;
}

export function newestDate(posts) {
  return (posts ?? []).reduce((max, p) => (p.date > max ? p.date : max), new Date(0));
}

export function groupByYear(posts) {
  const groups = new Map();
  for (const post of posts ?? []) {
    const y = year(post.date);
    if (!groups.has(y)) groups.set(y, []);
    groups.get(y).push(post);
  }
  return [...groups].map(([y, items]) => ({ year: y, items }));
}
