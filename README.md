# Devin Li: writing on AI, cybersecurity & geopolitics

Personal site and blog, migrated from [dltxt.substack.com](https://dltxt.substack.com).
It's a static site built with [Eleventy](https://www.11ty.dev) and deployed to GitHub Pages by
GitHub Actions.

## Run it locally

```sh
git config core.hooksPath .githooks   # once per clone: turns on the secret-blocking pre-commit hook
npm install --ignore-scripts
npm start          # http://localhost:4800 with live reload (drafts visible)
npm run build      # production build into _site/
```

You need Node 18 or newer.

## Write a post

1. Create a folder `src/writing/<slug>/` with an `index.md` in it. The folder name becomes the URL
   (`/writing/<slug>/`).
2. Start the file with front matter:

   ```yaml
   ---
   title: The post title
   subtitle: Optional line shown under the title
   date: 2026-10-01
   description: One or two sentences for search results and link previews.
   notice: Optional disclosure box above the post (Markdown allowed).
   draft: true # optional: shown by `npm start`, left out of the published site
   ---
   ```

3. Put images in the same folder and reference them by relative path:

   ```md
   ![Alt text describing the image](diagram.webp "Caption shown under the figure")
   ```

   An image on its own line becomes a numbered figure, and its title becomes the caption.
4. For YouTube, put the link on its own line, either bare or as
   `[Video title](https://www.youtube.com/watch?v=ID)`. It renders as a click-to-load player.
   Drop a `yt-<ID>.webp` or `yt-<ID>.jpg` thumbnail in the folder to show a preview image.
5. Code fences get syntax highlighting at build time. Markdown is never run through a template
   engine, so `{{ … }}` and `{% … %}` payloads print exactly as written.

Posts get an advisory-style ID (`DL-2026-001`), numbered by date within each year.

## Deploy

The site lives at **https://dltxt.github.io/**, served from the `DLtxt/DLtxt.github.io` repository.
Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it.

One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

The workflow reads the base path from the Pages settings, so the same code also works from a
project repository (served under `https://dltxt.github.io/<repo>/`) or a custom domain.

## Customise

| What | Where |
| --- | --- |
| Name, bio, roles, links (empty links are hidden) | `src/_data/site.js` |
| Homepage copy and epigraph | `src/index.njk` |
| Colours, type, spacing (tokens at the top) | `src/assets/css/site.css` |
| Mountains and sun (shapes) | `scripts/landscape.py` (regenerates `src/_includes/partials/landscape.html`) |
| Mountains and sun (parallax, dragging the sun to switch themes) | `src/assets/js/land.js` |
| Fonts and their licences | `src/assets/fonts/` |

## Security

- **Content-Security-Policy** is set with a `<meta>` tag, because GitHub Pages can't send headers.
  The only inline script is the theme bootstrap, which is allowed by hash
  (`src/_data/csp.js`), not by `'unsafe-inline'`.
- **No third-party requests.** Fonts are self-hosted. YouTube loads from `youtube-nocookie.com`
  only after a reader presses play.
- **Secrets.** `.gitignore` excludes env, key and credential files, and `.githooks/pre-commit`
  refuses commits containing private keys, cloud or API tokens (AWS, GitHub, OpenAI, Anthropic,
  Slack, Google), npm tokens or hard-coded passwords. Commits use GitHub's no-reply email address.
- **Supply chain.** Three dev dependencies with exact versions and a lockfile, installed without
  running install scripts. CI pins Actions to commit SHAs and uses least-privilege workflow
  permissions. Dependabot opens grouped monthly update PRs for both.
