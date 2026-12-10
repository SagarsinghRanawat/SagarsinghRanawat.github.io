# Design guide

How this site looks, and the rules that keep every new page and post looking like part of it.
If something you need isn't covered here, add it to the shared code **and** to this file first,
then use it. Never style a one-off on a single page.

**The feel:** a calm, light, uncluttered page with a hint of colour. Warm paper background, cards with
thin borders, rounded pill buttons, monospace headings. Colour is rare, so when it appears it means something.

---

## 1. Where things live

| What | File |
| --- | --- |
| Colours, fonts, buttons, cards, chips, post text styles | `src/styles/global.css` |
| Page shell (header, menu, footer, dark mode, SEO) | `src/layouts/Base.astro` |
| Icons | `src/components/Icon.astro` |
| Post card (blog list + Home) | `src/components/PostCard.astro` |
| Tag chips | `src/components/Tags.astro` + colour map in `src/lib/tags.ts` |
| Callout, diagram | `src/components/Callout.astro`, `src/components/Flow.astro` |
| Blog helpers (sorting, drafts, reading time, dates) | `src/lib/posts.ts` |
| Resume content (also feeds Home) | `src/data/resume.ts` |
| Name, links, availability | `src/site.config.ts` |

---

## 2. Colour

### Neutrals: everything by default

| Token | Use |
| --- | --- |
| `--bg` | Page background (warm paper / warm charcoal in dark mode) |
| `--surface` | Cards, secondary buttons |
| `--surface-2` | Inset areas: code blocks, diagram backgrounds |
| `--ink` | Headings, button text, strong text |
| `--text-2` | Long body text (descriptions, post paragraphs): a softer ink |
| `--muted` | Labels, captions, dates, secondary info |
| `--line` | All borders and dividers |
| `--dot` | Margin dot grid only |

### The four pastels: one meaning each

| Group | Token prefix | Colour | Means |
| --- | --- | --- | --- |
| `lang` | `--c-lang` | orange | Languages (Java, SQL…) |
| `fw` | `--c-fw` | green | Frameworks (Spring…) **and the action colour** |
| `data` | `--c-data` | purple | Data & messaging (Kafka, Redis…) |
| `ops` | `--c-ops` | blue | Cloud & DevOps (Kubernetes, AWS…) |

Each has a fill (`--c-x`), a stroke (`-s`) and a text colour (`-t`). Apply them with
`data-g="lang|fw|data|ops"` on an element; that sets `--g`, `--gs`, `--gt` for it and its children.

**Rules**
1. Colour means a skill group, or green = "action / selected / available". Nothing else.
2. Never use colour for decoration (no coloured headings, backgrounds or dividers "to brighten it up").
3. Long text is always `--text-2` on a neutral background. Never put paragraphs on a pastel fill.
4. Never hard-code a hex value in a page or component. Use a token. A new token goes in `global.css`
   for **both** light and dark mode.
5. Meaning never relies on colour alone: there's always a label, icon or text too.

---

## 3. Typography

| Role | Font | Size |
| --- | --- | --- |
| Page title `h1` | JetBrains Mono | `clamp(26px, 4vw, 36px)` (Home hero is larger) |
| Section heading `h2` | JetBrains Mono | 20px (in posts 22px) |
| Card title / `h3` | JetBrains Mono | 18–19px |
| Body | Inter | 16px, posts 17px, line-height 1.6 / 1.75 |
| Label (`.label`) | JetBrains Mono, UPPERCASE, tracked | 11px, `--muted` |
| Buttons, chips | JetBrains Mono | 14px / 12.5px |

No other fonts, and no new sizes unless added here.

---

## 4. Shape and spacing

- **Corners:** pills (`999px`) for buttons, chips and the menu; `12px` for cards and blocks; `10px` for diagram boxes.
- **Borders:** always 1px `--line`. Hover darkens a border to `--ink`, nothing else moves.
- **No shadows**, no gradients, no animation except colour transitions (respects reduced motion).
- **Width:** page content sits in `.wrap` (max 980px). Reading text (posts, blog list) is max 760px.
- **Vertical rhythm:** `.section` (40px top/bottom), `.section-head` for a heading with a link on the right.

---

## 5. Buttons

Every button is a `.btn`. The shared base is fixed: pill shape, 1px border, mono 600 font, no shadow,
hover changes only border/fill colour, green focus ring for keyboard users.

### Variants

| Class | Looks | Use |
| --- | --- | --- |
| `.btn.primary` | green fill | **The** main action. At most one per screen. |
| `.btn` | cream with border | Every other action (Download PDF, LinkedIn, Copy). |
| `.btn.quiet` | underlined text, no box | Low-priority navigation: "All posts →", "Full resume →", "← All posts". |
| `.btn[data-g="…"]` | group colour | Only when the button *is about* that skill group (e.g. a tag filter). |
| `.btn[aria-pressed]` | cream → filled when `true` | Toggles: tag filter, tabs. Selected = filled (group colour or green). |
| `:disabled` | 45% opacity | Unavailable actions. |

### Sizes

| Class | Height | Use |
| --- | --- | --- |
| *(default)* | ~42px | Page-level actions |
| `.sm` | ~30px | Inside cards, lists, code blocks, section heads |
| `.icon` / `.icon.sm` | 42 / 30px circle | Icon-only. **Must** have `aria-label` and `title`. |

Icons go *after* the text for "go somewhere" (`View resume →`), *before* for "do something" (`⤓ Download PDF`).

### Adding a new kind of button

Only add a variant if none of the above fits. Then:
1. Add it as a modifier on `.btn` in `global.css` (so it inherits the fixed base).
2. Its colour must come from an existing meaning (green action, a group, or neutral).
3. Use one of the two sizes.
4. Add a row to the table above.

Live reference: `design-samples/buttons.html` (local only, not deployed).

---

## 6. Building blocks

| Class / component | What |
| --- | --- |
| `.card` | Surface + 1px border + 12px corners. Hoverable cards darken the border. |
| `.chip` / `.chip[data-g]` | Small pill for facts and tags (not clickable). |
| `.label` | Small uppercase mono text for eyebrows, dates and metadata. |
| `.section`, `.section-head` | Page sections, heading row with a quiet link on the right. |
| `<Icon name="…" />` | Stroke icons in `currentColor`. Add new ones to `Icon.astro` in the same stroke style. |

---

## 7. Adding a page

1. Create `src/pages/<name>.astro` and wrap it in `<Base title="…" description="…" active="…">`.
   Add a menu tab in `Base.astro` only if it's a top-level page.
2. Open like every other page: a `.label` eyebrow, then the `h1`, then an optional intro in `--text-2`.
   ```astro
   <div class="wrap page">
     <p class="label">Section</p>
     <h1>Page title</h1>
     <p class="intro">One sentence about the page.</p>
   </div>
   ```
3. Build the body from `.section` / `.section-head` / `.card` / `.btn` / `.chip`. Page-scoped
   `<style>` is for layout only (grid, gaps), never new colours, fonts, shadows or corner sizes.
4. One primary button per screen. If the footer's "Email me" would be a second primary nearby,
   pass `contactPrimary={false}` to `Base`.
5. Check light and dark mode and a 375px-wide phone (no sideways scrolling).

---

## 8. Blog

### Writing a post

1. Copy the template `src/content/blog/_example-post.mdx` (the leading `_` keeps it off the site) to `src/content/blog/<url-slug>.mdx`.
2. Fill in the frontmatter:
   ```yaml
   title: "Reliable multi-step pipelines with Redis Streams"
   description: "One sentence. Shown on the card and as the lead under the title."
   date: 2027-01-10
   tags: ["redis-streams", "java", "spring-boot"]
   draft: true        # visible in `npm run dev` only; set false to publish
   ```
3. Write in Markdown and use the components below. Don't add `<style>` or raw colours to a post.

Drafts appear in `npm run dev` (marked "draft") and never in the built site.
The Blog menu tab appears automatically once one post is published.

### Blog list (`/blog`)

- One column of `PostCard`s, newest first, max 760px.
- Card: `DATE · N MIN READ` label → title (mono) → one-line description → tag chips. The whole card is clickable.
- Tag filter (toggle buttons) appears automatically once there are 6+ posts.
- The newest post also shows on Home under "Latest writing".

### Post page (fixed, posts can't change it)

1. Quiet "← All posts" link
2. `DATE · N MIN READ` label
3. Title
4. Description as the lead paragraph
5. Tag chips
6. Body in the reading column
7. Older / Newer links (only once there are 5+ posts)
8. Comments (only once `site.giscus.categoryId` is set)
9. "About the author" card with **View resume** (the one primary button), then the site footer with
   Email / LinkedIn / GitHub as secondary buttons.

### Comments

Comments come from [giscus](https://giscus.app): each post gets one GitHub Discussion in this repo, matched by
its path, in the **Announcements** category (only you and giscus can start threads there). Readers sign in with GitHub to comment or react. Settings live in
`site.giscus` in `src/site.config.ts`; an empty `categoryId` hides the section.

- giscus draws inside an iframe that can't read the site's tokens, so its colours are copied into
  `public/giscus/light.css` and `public/giscus/dark.css`. Change a token in `global.css`, change it there too.
- Its Comment button uses the green action colour; it's the only primary button inside the comments box.
- It follows the site's light/dark toggle, and loads only when a reader scrolls to it.

### Tags

Tags are lowercase and hyphenated (`spring-boot`, `redis-streams`). A tag gets a group colour if it's in
`src/lib/tags.ts`; anything else (e.g. `career`) stays neutral. Add a tag to the map only when it clearly
belongs to one group.

### What a post can contain

| Need | How |
| --- | --- |
| Headings | `##` and `###` only (the title is the `h1`) |
| Code | Fenced block with a language. Add `title="File.java"` for a file-name label. Copy button is automatic. |
| Inline code | Backticks |
| Callout | `<Callout>…</Callout>` (Note, grey edge), `type="tip"` (green edge), `type="warn"` ("Watch out", dark edge). Optional `title="…"`. |
| Event-flow diagram | `<Flow steps={[{ label, sub?, g?, edge? }]} caption="…" />`. Boxes use group colours, arrows are neutral. Stacks vertically on phones. |
| Image | `![alt text](./image.png)` next to the post; always meaningful alt text. |
| Table | Markdown table |
| Quote | `>`; for quoting someone else only, not for highlighting (use a Callout). |

Need something new (e.g. a sequence diagram, a comparison box)? Build it as a component in
`src/components/`, use only tokens and the shapes above, document it in this table, then use it.

---

## 9. Checklist before publishing anything

- [ ] Only tokens; no hex values, new fonts, shadows or corner sizes
- [ ] Colour only means a skill group or green "action"
- [ ] At most one primary button per screen
- [ ] Looks right in light **and** dark mode
- [ ] No sideways scroll at 375px wide
- [ ] Icon-only buttons have `aria-label`; images have alt text
- [ ] `npm run build` passes
