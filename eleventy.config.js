import { HtmlBasePlugin } from "@11ty/eleventy";
import syntaxHighlight from "@11ty/eleventy-plugin-syntaxhighlight";
import markdownExtensions from "./lib/markdown.js";
import * as filters from "./lib/filters.js";

export default function (eleventyConfig) {
  // Rewrites root-relative URLs when the site is served from a sub-path
  // (e.g. https://<user>.github.io/<repo>/). CI passes --pathprefix.
  eleventyConfig.addPlugin(HtmlBasePlugin);
  eleventyConfig.addPlugin(syntaxHighlight);

  let md;
  eleventyConfig.amendLibrary("md", (lib) => {
    markdownExtensions(lib);
    md = lib;
  });
  eleventyConfig.addFilter("md", (str) => (str ? md.render(str) : ""));

  for (const [name, fn] of Object.entries(filters)) {
    eleventyConfig.addFilter(name, fn);
  }

  // `draft: true` in front matter: visible with `npm start`, skipped by `npm run build`.
  eleventyConfig.addPreprocessor("drafts", "md", (data) => {
    if (data.draft && process.env.ELEVENTY_RUN_MODE === "build") return false;
  });

  // Assets are copied verbatim, never rendered (so fonts/README.md stays a README).
  eleventyConfig.ignores.add("src/assets/**");
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy("src/writing/**/*.{webp,png,jpg,jpeg,gif,svg,avif,mp4}");
  eleventyConfig.addPassthroughCopy({
    "src/static/favicon.svg": "favicon.svg",
    "src/static/favicon.ico": "favicon.ico",
    "src/static/apple-touch-icon.png": "apple-touch-icon.png",
    "src/static/og.jpg": "og.jpg",
  });
}

export const config = {
  dir: { input: "src", output: "_site" },
  // Markdown is never run through a template engine, so posts can quote
  // `{{ … }}` / `{% … %}` payloads (SSTI, Actions, Jinja) verbatim.
  markdownTemplateEngine: false,
  htmlTemplateEngine: "njk",
  templateFormats: ["md", "njk"],
};
