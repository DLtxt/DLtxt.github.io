// Content-Security-Policy, delivered as a <meta> tag because GitHub Pages
// can't set response headers. The only inline script is the theme bootstrap
// (it must run before first paint), so it is allowed by hash, not 'unsafe-inline'.
import { createHash } from "node:crypto";

const themeInit =
  'try{var t=localStorage.getItem("theme-v2");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}';

const sha256 = (s) => `'sha256-${createHash("sha256").update(s).digest("base64")}'`;

export default {
  themeInit,
  policy: [
    "default-src 'none'",
    `script-src 'self' ${sha256(themeInit)}`,
    "style-src 'self'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self'",
    "manifest-src 'self'",
    "frame-src https://www.youtube-nocookie.com",
    "base-uri 'none'",
    "form-action 'none'",
  ].join("; "),
};
