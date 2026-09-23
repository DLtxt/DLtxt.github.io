// markdown-it extensions for posts:
//  - ids + hover anchors on h2/h3 (feeds the table of contents)
//  - a paragraph holding only an image becomes <figure>; the image title is the caption
//  - a paragraph holding only a YouTube link becomes a click-to-load embed, so
//    nothing is requested from YouTube until the reader presses play
import fs from "node:fs";
import path from "node:path";
import { imageSize } from "image-size";

const YOUTUBE = /^https?:\/\/(?:www\.)?(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{11})/;

export function slugify(text) {
  return text
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .trim()
    .replace(/[\s-]+/g, "-");
}

function localFile(src, env) {
  if (!src || /^[a-z]+:|^\/\//i.test(src) || !env?.page?.inputPath) return null;
  const dir = path.dirname(env.page.inputPath);
  const file = src.startsWith("/") ? path.join("src", src) : path.join(dir, src);
  return fs.existsSync(file) ? file : null;
}

function dimensions(file) {
  try {
    const { width, height } = imageSize(fs.readFileSync(file));
    return ` width="${width}" height="${height}"`;
  } catch {
    return "";
  }
}

export default function markdownExtensions(md) {
  const esc = md.utils.escapeHtml;

  md.core.ruler.push("heading_ids", (state) => {
    const seen = new Map();
    for (let i = 0; i < state.tokens.length; i++) {
      const token = state.tokens[i];
      if (token.type !== "heading_open" || !["h2", "h3"].includes(token.tag)) continue;
      const text = state.tokens[i + 1].children
        .filter((t) => t.type === "text" || t.type === "code_inline")
        .map((t) => t.content)
        .join("");
      let id = slugify(text) || "section";
      const n = seen.get(id) || 0;
      seen.set(id, n + 1);
      if (n) id += `-${n}`;
      token.attrSet("id", id);
    }
  });

  md.renderer.rules.heading_close = (tokens, idx, options, env, self) => {
    const id = tokens[idx - 2].attrGet("id");
    const anchor = id ? `<a class="h-anchor" href="#${id}" aria-hidden="true" tabindex="-1">#</a>` : "";
    return anchor + self.renderToken(tokens, idx, options);
  };

  md.core.ruler.push("embeds", (state) => {
    const tokens = state.tokens;
    for (let i = 1; i < tokens.length - 1; i++) {
      const inline = tokens[i];
      const open = tokens[i - 1];
      if (inline.type !== "inline" || open.type !== "paragraph_open" || open.hidden) continue;
      const kids = inline.children.filter((t) => !(t.type === "text" && !t.content.trim()));

      if (kids.length === 1 && kids[0].type === "image") {
        open.tag = tokens[i + 1].tag = "figure";
        kids[0].meta = { ...kids[0].meta, figure: true };
        continue;
      }

      // Either [title](youtube-url) or a bare youtube URL on its own line.
      const bareUrl = kids.length === 1 && kids[0].type === "text" && /^\S+$/.test(kids[0].content.trim());
      const href = bareUrl
        ? kids[0].content.trim()
        : kids[0]?.type === "link_open" && kids.at(-1).type === "link_close" && kids[0].attrGet("href");
      const video = href && href.match(YOUTUBE);
      if (video) {
        const label = bareUrl ? href : kids.slice(1, -1).map((t) => t.content).join("");
        const embed = new state.Token("html_block", "", 0);
        embed.content = youtube(video[1], label === href ? "YouTube video" : label, state.env);
        tokens.splice(i - 1, 3, embed);
        i--;
      }
    }
  });

  md.renderer.rules.image = (tokens, idx, options, env, self) => {
    const token = tokens[idx];
    const src = token.attrGet("src");
    const title = token.attrGet("title");
    const alt = self.renderInlineAsText(token.children, options, env);
    const file = localFile(src, env);
    const img = `<img src="${esc(src)}" alt="${esc(alt)}"${file ? dimensions(file) : ""} loading="lazy" decoding="async"`;
    if (token.meta?.figure) {
      const caption = title ? `<figcaption>${esc(title)}</figcaption>` : "";
      return `<a class="figure-link" href="${esc(src)}" title="Open full size">${img}></a>${caption}`;
    }
    return `${img}${title ? ` title="${esc(title)}"` : ""}>`;
  };

  function youtube(id, title, env) {
    const thumbSrc = [`yt-${id}.webp`, `yt-${id}.jpg`].find((f) => localFile(f, env));
    const thumb = thumbSrc
      ? `<img src="${thumbSrc}" alt=""${dimensions(localFile(thumbSrc, env))} loading="lazy" decoding="async">`
      : "";
    return `<figure class="embed">
<a class="embed__link" href="https://www.youtube.com/watch?v=${id}" data-youtube="${id}" data-title="${esc(title)}">${thumb}<span class="embed__play" aria-hidden="true"></span><span class="visually-hidden">Play video: ${esc(title)}</span></a>
<figcaption><span class="embed__source">Video · loads youtube-nocookie.com on play</span>${esc(title)}</figcaption>
</figure>\n`;
  }
}
