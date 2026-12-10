# Portfolio site

Astro static site deployed to GitHub Pages by `.github/workflows/deploy.yml`. See README.md for commands.

- **Any UI change (new page, component, post layout, style): read and follow `DESIGN.md` first.**
  Use existing tokens, `.btn` variants and components. If something new is needed, add it to
  `global.css` / `src/components/` and document it in `DESIGN.md` in the same change.
- Resume content lives in `src/data/resume.ts`; the resume PDF is generated from `/resume` at build time
  and must stay one page, single column, black and white (ATS-friendly).
- Never add a phone number anywhere. The email is only rendered through `Email.astro` (obfuscated).
- Describe the ISS Stoxx pipeline framework as "contributed to", never "led" or "architected".
- Don't upgrade `astro` past 7.4.x locally without checking it builds on Windows: Smart App Control
  blocks the newer native compiler binary.
