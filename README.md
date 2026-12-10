# sagarsinghranawat.github.io

Personal portfolio and blog. Astro, deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Edit content

| What | Where |
|---|---|
| Resume content (Home, Resume page and PDF all read this) | `src/data/resume.ts` |
| Name, links, availability badge, GoatCounter code | `src/site.config.ts` |
| Blog posts | `src/content/blog/*.mdx`: copy the template `_example-post.mdx` to start (files starting with `_` are not published). Drafts show only in `npm run dev`. The Blog link appears once a non-draft post exists. |
| Look and feel | `DESIGN.md`: colours, buttons, page and post rules. |

## Run locally

```powershell
npm install
npm run dev        # http://localhost:4321
npm run build      # builds dist/ and dist/resume.pdf (needs Chrome or Edge installed)
```

`resume.pdf` is generated from `/resume` using the print styles in `src/pages/resume.astro`
(single column, black and white, standard headings, so ATS parsers read it cleanly).
