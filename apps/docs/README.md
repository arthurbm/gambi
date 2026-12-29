# gambi.sh

The landing page and the public documentation of Gambi, in English and Brazilian Portuguese. Built with [Astro](https://docs.astro.build) and [Starlight](https://starlight.astro.build).

To read the docs, go to [gambi.sh](https://gambi.sh). This file is for people and agents who change them.

## Run it

From the repository root:

```bash
bun install
bun run --cwd apps/docs dev          # http://localhost:4321
bun run --cwd apps/docs check:i18n   # every page and string exists in both languages
bun run --cwd apps/docs build        # also fails on a broken link or #anchor
```

## Where things are

| Path | What it holds |
| --- | --- |
| `src/content/docs/` | English pages. The path of the file is the address of the page |
| `src/content/docs/pt-br/` | The same pages in Portuguese, at the same paths |
| `src/content/i18n/` | Text of the landing and of the components |
| `src/components/lander/`, `src/components/how/` | The landing and the wiring diagram of "How it works" |
| `src/prompts.ts` | The instructions people paste into their coding agent |
| `src/pages/[...slug].md.ts` | Every page as Markdown, at its address plus `.md` |
| `src/lib/llms-index.mjs` | The list of pages in `llms.txt`, made from the sidebar and each `description` |
| `astro.config.mjs` | Sidebar, redirects, and the introduction of `llms.txt` |
| `vercel.json` | Short addresses of the install scripts |

## Before you change a page

- Write for two readers: a person who skims, and an agent that fetched only that page. Start with who the page is for.
- `description` is also the page's line in `llms.txt`. Say what the page is for and when to read it, in under 160 characters.
- Change both languages together. The rules are in [`translation-pt-br.md`](../../docs/reference/translation-pt-br.md).
- Check each claim against the code. [`docs-update.md`](../../docs/reference/docs-update.md) says which pages follow which part of it.
- The visual rules are in [`DESIGN.md`](DESIGN.md), and the story of the landing is in [`landing.md`](../../docs/product/landing.md) (Portuguese).
