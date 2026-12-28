# Doc Update Checklist

When you change a public contract or behavior, update the corresponding docs in the same PR.

## What to update when

Public pages are named by their path under `apps/docs/src/content/docs/`. Each one has a Portuguese counterpart under `pt-br/`.

| If you change... | Internal docs | Public docs |
|---|---|---|
| Management or inference HTTP routes | `docs/reference/contracts.md`; `docs/reference/architecture.md` only if the concept changes | `reference/api.md`; `guides/call-models.mdx` or `guides/work-with-agents.mdx` if they show the route |
| Error names, codes, messages, or envelope shape | `docs/reference/contracts.md` | `reference/api.md`, `reference/sdk.md`, `troubleshooting/common-issues.md` (it quotes messages word for word) |
| Tunnel calls (`TunnelRpcs`) | `docs/reference/contracts.md`, `docs/reference/architecture.md` | `concepts/architecture.md` |
| What the network must allow, what crosses the hub, what stays local | `docs/reference/architecture.md` | `concepts/tunnel-first.mdx`, `how-it-works.mdx`, the "Before you connect" text of the landing, `README.md` |
| Runtime constants (ping interval, reconnection deadline, inference idle timeout, `MAX_ARTIFACT_BYTES`, etc.) | `docs/reference/contracts.md` | `concepts/architecture.md`, `reference/api.md`, `reference/cli.mdx`, `reference/sdk.md`, `troubleshooting/common-issues.md` |
| SSE event types or metrics | `docs/reference/contracts.md`, `docs/reference/observability.md` | `reference/observability.md`, `reference/api.md` |
| Model routing | `docs/reference/contracts.md`, `GLOSSARY.md` | `reference/api.md`, `reference/sdk.md`, `guides/call-models.mdx`, `troubleshooting/common-issues.md` |
| SDK: `createGambi`, discovery | `docs/reference/architecture.md` | `reference/sdk.md`, `guides/call-models.mdx`, `guides/patterns.mdx`, `README.md`, `packages/sdk/README.md` |
| SDK: `createClient`, `client.harness` | `docs/reference/architecture.md` | `reference/sdk.md`, `guides/work-with-agents.mdx`, `how-it-works.mdx`, `packages/sdk/README.md` |
| SDK: `createHub`, `createParticipantSession`, `createHarnessParticipantSession` | `docs/reference/architecture.md` | `reference/sdk.md`, `guides/custom-participant.mdx`, `packages/sdk/README.md` |
| Sharing a model (`participant join --model`, provider headers) | `docs/reference/contracts.md` | `guides/share-a-model.mdx`, `start/quickstart.mdx`, `reference/cli.mdx`, `apps/docs/src/prompts.ts` |
| Sharing a harness, adapters, login checks, workspace | `docs/reference/architecture.md` | `guides/bring-your-harness.mdx`, `reference/cli.mdx`, `troubleshooting/common-issues.md`, `apps/docs/src/prompts.ts`, `README.md` |
| CLI commands, flags, exit codes, environment variables | `docs/reference/contracts.md`, `docs/reference/validation.md` | `reference/cli.mdx`, `start/with-your-agent.mdx` ("If you are the agent"), `apps/docs/src/prompts.ts`, `packages/cli/README.md` |
| Installation, first run | | `start/installation.mdx`, `start/quickstart.mdx`, `apps/docs/src/prompts.ts`, the start block of the landing, `README.md`, `packages/cli/README.md` |
| Install scripts or their short addresses (`apps/docs/vercel.json`) | `docs/reference/release-architecture.md` | `start/installation.mdx`, `guides/migrate-from-gambiarra.mdx`, `README.md` |
| TUI screens or options | | `apps/tui/README.md` |
| What Gambi does and does not do | `docs/product/vision.md`, `docs/product/landing.md` | `start/introduction.mdx`, `concepts/whats-next.mdx`, `README.md` |
| Release process or distribution | `docs/reference/release-architecture.md` | |
| Versioning rules | `docs/reference/versioning.md` | `start/installation.mdx` |

## Pages for agents

Many readers ask a coding agent to do the work, and the agent fetches one page.

- **Markdown pages.** Every page is served as Markdown at its address plus `.md`, by `apps/docs/src/pages/[...slug].md.ts`. A page has to make sense alone, so say who it is for in the first paragraph and give commands that run as they are.
- **`llms.txt`.** It lists every page in the sidebar with its `description`, and opens with rules an agent needs before acting. The list is built by `apps/docs/src/lib/llms-index.mjs`; the rules are `llmsDetails` in `apps/docs/astro.config.mjs`. Keep `description` on one line, under 160 characters: what the page is for and when to read it. When you add a page, add it to the sidebar.
- **Prompts.** `apps/docs/src/prompts.ts` has three, each in both languages: `setup` (set up Gambi), `join` (join someone's room), and `integrate` (add Gambi to a project). They contain commands, page addresses, and one heading anchor of `start/with-your-agent.mdx`, and the build does not check them. After you rename a page, a flag, or that heading, search this file.
- **Moved pages.** Add a redirect in `apps/docs/astro.config.mjs` for each language. The link checker does not cover READMEs or `docs/`, so search those too.

## Localization

The public docs ship in English (site root) and Brazilian Portuguese (`/pt-br/`), using Starlight's i18n.

- Every page under `apps/docs/src/content/docs/` has a Portuguese counterpart at the same path under `apps/docs/src/content/docs/pt-br/`. When you change an English page, update its counterpart in the same PR. Internal links in Portuguese pages carry the `/pt-br` prefix.
- Landing and component strings live in `apps/docs/src/content/i18n/en.json` and `pt-BR.json`, read with `Astro.locals.t()`. Add every new key to both files.
- CI enforces both rules with `bun run --cwd apps/docs check:i18n`. It checks that the pages and keys exist, not that the translation is current.
- The three agent prompts have one version per language in `apps/docs/src/prompts.ts`.
- Terms, markup rules, and length limits for Portuguese copy: [`translation-pt-br.md`](translation-pt-br.md).

## Audiences

- `docs/` — internal: agent-facing operational reference and architectural rationale.
- `apps/docs/src/content/docs/` — public: end-user reference and guides (Astro Starlight site).
- `README.md`: the same story as the landing, shorter. Defer detail to the public docs.
- `packages/sdk/README.md`, `packages/cli/README.md`, `apps/tui/README.md`: the npm pages of `gambi-sdk`, `gambi`, and `gambi-tui`. The CLI build copies its README into the published package. Use full `https://gambi.sh` links, and write for someone who arrived from npm.
- `apps/docs/README.md`: for people who change the site.
