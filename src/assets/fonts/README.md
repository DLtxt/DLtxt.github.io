# Fonts

Self-hosted so pages make no third-party requests. Both families are licensed under the
SIL Open Font License 1.1; the licences are in `licenses/`.

| Files | Family | Used for |
| --- | --- | --- |
| `ibm-plex-sans-*.woff2` | IBM Plex Sans | all text |
| `ibm-plex-mono-*.woff2` | IBM Plex Mono | dates, labels, code |
| `noto-serif-tc-*-subset.woff2` | Noto Serif TC | Chinese text (epigraph, 404, about) |

The Noto Serif TC files only contain the characters the templates use. If you add Chinese
text, download a new subset with every character you need:

    https://fonts.googleapis.com/css2?family=Noto+Serif+TC:wght@400&text=千丈之堤…

(open it with a desktop browser user agent and save the `.woff2` URL it returns; repeat
with `wght@700`). Characters missing from the subset fall back to the reader's system font.

The seal (`../seal.svg`) and favicon are outlines of 矛盾 and 盾 from Noto Serif TC Black.
