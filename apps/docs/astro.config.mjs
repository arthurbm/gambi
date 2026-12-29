// @ts-check

import { readFileSync } from "node:fs";
import { satteri } from "@astrojs/markdown-satteri";
import starlight from "@astrojs/starlight";
import { defineConfig } from "astro/config";
import starlightLinksValidator from "starlight-links-validator";
import starlightLlmsTxt from "starlight-llms-txt";
import { llmsIndex } from "./src/lib/llms-index.mjs";
import { mermaidDiagrams } from "./src/plugins/mermaid.mjs";

const SITE = "https://gambi.sh";

/** Inlined into every page's <head> so it runs before first paint. */
const localeRedirect = readFileSync(
  new URL("./src/scripts/locale-redirect.js", import.meta.url),
  "utf8"
);

/**
 * Code blocks sit on the dark slab in both themes (DESIGN.md), so Expressive Code gets one theme built from the syntax
 * tokens in src/styles/tokens.css.
 */
const slab = {
  name: "gambi-slab",
  type: "dark",
  colors: {
    "editor.background": "#16181b",
    "editor.foreground": "#dfe6ef",
    "editor.selectionBackground": "#3a3f46",
  },
  tokenColors: [
    {
      scope: ["comment", "punctuation.definition.comment"],
      settings: { foreground: "#858d99" },
    },
    {
      scope: [
        "keyword",
        "storage",
        "storage.type",
        "storage.modifier",
        "keyword.operator.new",
      ],
      settings: { foreground: "#ff8f7a" },
    },
    {
      scope: ["string", "string.template", "markup.inline.raw"],
      settings: { foreground: "#f2cf3a" },
    },
    {
      scope: [
        "entity.name.function",
        "support.function",
        "meta.function-call",
        "entity.name.tag",
      ],
      settings: { foreground: "#6fdcf0" },
    },
    {
      scope: [
        "constant",
        "constant.numeric",
        "constant.language",
        "support.constant",
        "variable.other.constant",
        "entity.name.type",
        "support.type",
        "entity.other.attribute-name",
        "support.type.property-name",
      ],
      settings: { foreground: "#b9c7ff" },
    },
    {
      scope: ["punctuation", "meta.brace", "keyword.operator"],
      settings: { foreground: "#a7b0bc" },
    },
    {
      scope: ["variable", "variable.parameter"],
      settings: { foreground: "#dfe6ef" },
    },
  ],
};

/** @param {string} label @param {string} pt @param {string} slug */
const page = (label, pt, slug) => ({
  label,
  slug,
  translations: { "pt-BR": pt },
});

/** Grouped by what the reader came to do. llms.txt lists the same pages. */
const sidebar = [
  {
    items: [
      page("Introduction", "Introdução", "start/introduction"),
      page("How it works", "Como funciona", "how-it-works"),
      page("Installation", "Instalação", "start/installation"),
      page("Quick start", "Início rápido", "start/quickstart"),
      page("With your agent", "Com seu agente", "start/with-your-agent"),
    ],
    label: "Start here",
    translations: { "pt-BR": "Comece aqui" },
  },
  {
    items: [
      page("Share a model", "Compartilhar um modelo", "guides/share-a-model"),
      page(
        "Share a coding agent",
        "Compartilhar um agente",
        "guides/bring-your-harness"
      ),
    ],
    label: "Bring your AI",
    translations: { "pt-BR": "Traga sua IA" },
  },
  {
    items: [
      page("Call models", "Chamar modelos", "guides/call-models"),
      page(
        "Work with agents",
        "Trabalhar com agentes",
        "guides/work-with-agents"
      ),
      page("Several AIs together", "Várias IAs juntas", "guides/patterns"),
      page(
        "Custom participant",
        "Participante próprio",
        "guides/custom-participant"
      ),
    ],
    label: "Build an app",
    translations: { "pt-BR": "Crie um app" },
  },
  {
    items: [
      page("CLI", "CLI", "reference/cli"),
      page("SDK", "SDK", "reference/sdk"),
      page("HTTP API", "API HTTP", "reference/api"),
      page("Observability", "Observabilidade", "reference/observability"),
    ],
    label: "Reference",
    translations: { "pt-BR": "Referência" },
  },
  {
    items: [
      page("Why tunnels", "Por que túneis", "concepts/tunnel-first"),
      page("Architecture", "Arquitetura", "concepts/architecture"),
      page("What's next", "O que vem a seguir", "concepts/whats-next"),
      page("Why the name Gambi", "Por que o nome Gambi", "concepts/why-gambi"),
    ],
    label: "Concepts",
    translations: { "pt-BR": "Conceitos" },
  },
  {
    items: [
      page(
        "Common issues",
        "Problemas comuns",
        "troubleshooting/common-issues"
      ),
      page(
        "Migrate from Gambiarra",
        "Migrar do Gambiarra",
        "guides/migrate-from-gambiarra"
      ),
    ],
    label: "Help",
    translations: { "pt-BR": "Ajuda" },
  },
];

const llmsDetails = `Gambi connects an app to AI that people run on their own computers. One computer runs the hub (\`gambi hub serve\`). Each person joins a room on it and shares a model (Ollama, LM Studio, vLLM, OpenRouter, any OpenAI-compatible server) or a coding agent (Claude Code, Codex, OpenCode). The app sends requests to the room.

Before acting for someone:

- The hub has no authentication. Use it only on a trusted network and never expose it to the internet.
- API keys and logins stay on the computer that owns them. Never pass one on the command line; use \`--header-env\`.
- To call a room with an OpenAI client, create a separate one with a placeholder key such as \`gambi\`. An existing client would send its real key to the hub.
- Sharing an agent sends copies of every file in its workspace folder to the hub. Use a new, empty folder. Apps in the room can approve what the agent asks to do on its owner's computer.
- Hub and participants must run the same minor version.
- Every command accepts \`--format json\` and \`--no-interactive\`. A command that finishes prints one JSON document. \`hub serve\`, \`participant join\`, and \`events watch\` keep running and print one JSON line per event.
- \`hub serve\` and \`participant join\` accept \`--dry-run\`.

Each page below is plain Markdown. Fetch only what the task needs: "Bring your AI" to share something, "Build an app" to use what others share. Portuguese versions live under \`/pt-br/\`, for example ${SITE}/pt-br/start/quickstart.md.

${llmsIndex(sidebar, SITE)}`;

// https://astro.build/config
export default defineConfig({
  site: SITE,
  // Pages that moved or were folded into another one.
  redirects: {
    "/architecture/overview": "/concepts/architecture/",
    "/explanation/tunnel-first": "/concepts/tunnel-first/",
    "/explanation/whats-next": "/concepts/whats-next/",
    "/explanation/why-gambi": "/concepts/why-gambi/",
    "/guides/ai-tools": "/guides/call-models/",
    "/guides/quickstart": "/start/quickstart/",
    "/guides/remote-providers": "/guides/share-a-model/",
    "/pt-br/guides/ai-tools": "/pt-br/guides/call-models/",
    "/pt-br/guides/remote-providers": "/pt-br/guides/share-a-model/",
  },
  markdown: {
    processor: satteri({ mdastPlugins: [mermaidDiagrams] }),
  },
  vite: {
    ssr: {
      noExternal: ["zod"],
    },
  },
  integrations: [
    starlight({
      plugins: [
        // Fails the build on a broken internal link or #anchor, in every locale.
        starlightLinksValidator(),
        starlightLlmsTxt({
          projectName: "Gambi",
          description:
            "Connect an app to the AI models and coding agents people run on their own computers, through a hub on a trusted local network.",
          details: llmsDetails,
          promote: ["start/*", "how-it-works*", "guides/*", "reference/*"],
          demote: ["concepts/*"],
        }),
      ],
      title: "Gambi",
      // English stays at the root so existing links keep working; Portuguese
      // lives under /pt-br/. src/scripts/locale-redirect.js picks one from
      // the visitor's device on their first page.
      defaultLocale: "root",
      locales: {
        root: { label: "English", lang: "en" },
        "pt-br": { label: "Português", lang: "pt-BR" },
      },
      // Link-preview card. Source and re-render command: og/card.html.
      head: [
        {
          tag: "script",
          content: localeRedirect,
        },
        {
          tag: "meta",
          attrs: { property: "og:image", content: "https://gambi.sh/og.png" },
        },
        { tag: "meta", attrs: { property: "og:image:width", content: "1200" } },
        { tag: "meta", attrs: { property: "og:image:height", content: "630" } },
        {
          tag: "meta",
          attrs: {
            property: "og:image:alt",
            content:
              "People and AI, together in your app. A Gambi power strip with four people's AI plugged into it.",
          },
        },
        {
          tag: "meta",
          attrs: { name: "twitter:image", content: "https://gambi.sh/og.png" },
        },
      ],
      customCss: [
        "@fontsource-variable/archivo/wdth.css",
        "@fontsource-variable/jetbrains-mono/index.css",
        "./src/styles/tokens.css",
        "./src/styles/docs.css",
      ],
      components: {
        Head: "./src/components/Head.astro",
        Hero: "./src/components/Hero.astro",
        PageTitle: "./src/components/PageTitle.astro",
        SiteTitle: "./src/components/SiteTitle.astro",
      },
      expressiveCode: {
        themes: [slab],
        useStarlightUiThemeColors: false,
        styleOverrides: {
          borderRadius: "12px",
          borderColor: "var(--e-line)",
          codeBackground: "var(--e-code-bg)",
          codeFontFamily: "var(--e-mono)",
          codeFontSize: "0.86rem",
          codeLineHeight: "1.65",
          codePaddingBlock: "0.95rem",
          codePaddingInline: "1.15rem",
          uiFontFamily: "var(--e-text)",
          focusBorder: "#4fd1e8",
          scrollbarThumbColor: "var(--e-code-scrollbar)",
          frames: {
            frameBoxShadowCssValue: "none",
            editorBackground: "var(--e-code-bg)",
            editorTabBarBackground: "var(--e-code-bg)",
            editorTabBarBorderBottomColor: "var(--e-code-line)",
            editorActiveTabBackground: "var(--e-code-bg)",
            editorActiveTabForeground: "var(--e-code-ink)",
            editorActiveTabIndicatorTopColor: "transparent",
            editorActiveTabIndicatorBottomColor: "var(--e-code-accent)",
            editorActiveTabIndicatorHeight: "2px",
            terminalBackground: "var(--e-code-bg)",
            terminalTitlebarBackground: "var(--e-code-bg)",
            terminalTitlebarForeground: "var(--e-code-dim)",
            terminalTitlebarBorderBottomColor: "var(--e-code-line)",
            terminalTitlebarDotsForeground: "var(--e-code-dim)",
            terminalTitlebarDotsOpacity: "0.45",
            inlineButtonForeground: "var(--e-code-ink)",
            inlineButtonBorder: "var(--e-code-dim)",
          },
        },
      },
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/arthurbm/gambi",
        },
      ],
      sidebar,
    }),
  ],
});
