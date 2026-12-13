---
name: Gambi
description: An illustrated guide to connecting an app to people’s models and coding agents.
colors:
  ground: "#f1f3f5"
  panel: "#e8ecf0"
  sheet: "#fbfcfd"
  ink: "#0c131d"
  ink-2: "#3c4859"
  ink-3: "#5d6a7c"
  line: "rgb(12 19 29 / 0.14)"
  line-2: "rgb(12 19 29 / 0.24)"
  steel: "#8a9bb1"
  model: "#8a6500"
  model-strong: "#c99a12"
  harness: "#086f88"
  stop: "#c2382a"
  hub: "#0c131d"
  hub-ink: "#f1f3f5"
  primary: "#0c131d"
  primary-ink: "#f6f7f9"
  code-bg: "#16181b"
  code-ink: "#dfe6ef"
  code-dim: "#8a929d"
  code-line: "rgb(255 255 255 / 0.08)"
  code-accent: "#f2cf3a"
  code-scrollbar: "#56626f"
  selection-ink: "#17191c"
  ground-dark: "#17191c"
  panel-dark: "#1d2024"
  sheet-dark: "#22262b"
  ink-dark: "#eceef1"
  ink-2-dark: "#b4bac3"
  ink-3-dark: "#939aa5"
  line-dark: "rgb(236 238 241 / 0.1)"
  line-2-dark: "rgb(236 238 241 / 0.2)"
  steel-dark: "#56626f"
  model-dark: "#f2cf3a"
  harness-dark: "#4fd1e8"
  stop-dark: "#ef5a44"
  hub-dark: "#e7ecf3"
  hub-ink-dark: "#17191c"
  primary-dark: "#f2cf3a"
  primary-ink-dark: "#17191c"
  code-bg-dark: "#121417"
  syntax-keyword: "#ff8f7a"
  syntax-string: "#f2cf3a"
  syntax-function: "#6fdcf0"
  syntax-constant: "#b9c7ff"
  syntax-comment: "#858d99"
  syntax-punctuation: "#a7b0bc"
typography:
  display:
    fontFamily: "Archivo Variable, system-ui, sans-serif"
    fontSize: "clamp(2.3rem, 3.7vw, 3.75rem)"
    fontWeight: 680
    lineHeight: 1.02
    letterSpacing: "-0.03em"
    fontVariation: "'wdth' 108"
  headline:
    fontFamily: "Archivo Variable, system-ui, sans-serif"
    fontSize: "clamp(1.9rem, 3.6vw, 3rem)"
    fontWeight: 650
    lineHeight: 1.04
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 116"
  title:
    fontFamily: "Archivo Variable, system-ui, sans-serif"
    fontSize: "1.45rem"
    fontWeight: 680
    letterSpacing: "-0.015em"
    fontVariation: "'wdth' 110"
  title-sm:
    fontFamily: "Archivo Variable, system-ui, sans-serif"
    fontSize: "1.08rem"
    fontWeight: 700
    lineHeight: 1.3
    fontVariation: "'wdth' 110"
  lede:
    fontFamily: "Archivo Variable, system-ui, sans-serif"
    fontSize: "clamp(1.08rem, 1.35vw, 1.24rem)"
    fontWeight: 400
    lineHeight: 1.55
    fontVariation: "'wdth' 100"
  body:
    fontFamily: "Archivo Variable, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
    fontVariation: "'wdth' 100"
  button:
    fontFamily: "Archivo Variable, system-ui, sans-serif"
    fontSize: "0.98rem"
    fontWeight: 600
    fontVariation: "'wdth' 100"
  control:
    fontFamily: "Archivo Variable, system-ui, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 650
    fontFeature: "'tnum'"
    fontVariation: "'wdth' 90"
  label:
    fontFamily: "Archivo Variable, system-ui, sans-serif"
    fontSize: "0.78rem"
    fontWeight: 700
    letterSpacing: "0.09em"
    fontVariation: "'wdth' 80"
  pinned-name:
    fontFamily: "Archivo Variable, system-ui, sans-serif"
    fontSize: "clamp(0.8rem, 2.7cqi, 1rem)"
    fontWeight: 700
    lineHeight: 1.15
    fontVariation: "'wdth' 104"
  pinned-offer:
    fontFamily: "Archivo Variable, system-ui, sans-serif"
    fontSize: "clamp(0.68rem, 2cqi, 0.8rem)"
    fontWeight: 600
    lineHeight: 1.2
    fontFeature: "'tnum'"
    fontVariation: "'wdth' 76"
  readout:
    fontFamily: "Archivo Variable, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 650
    lineHeight: 1.1
    fontFeature: "'tnum'"
  wordmark:
    fontFamily: "Archivo Variable, system-ui, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 700
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 118"
  mono:
    fontFamily: "JetBrains Mono Variable, ui-monospace, monospace"
    fontSize: "0.92rem"
    fontWeight: 400
    fontFeature: "'liga' 0, 'calt' 0"
  mono-code:
    fontFamily: "JetBrains Mono Variable, ui-monospace, monospace"
    fontSize: "0.86rem"
    fontWeight: 400
    lineHeight: 1.65
rounded:
  mark: "2px"
  sm: "4px"
  label: "6px"
  tab: "8px"
  md: "10px"
  lg: "12px"
  xl: "14px"
  pill: "999px"
spacing:
  gutter: "clamp(1rem, 4vw, 3.5rem)"
  measure: "84rem"
  section: "clamp(4.5rem, 10vw, 8rem)"
  columns: "clamp(2rem, 5vw, 4.5rem)"
  figure: "2.4rem"
  lead: "1.1rem"
  row: "1rem"
  inline: "0.75rem"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-ink}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: "0 1.3rem"
    height: "2.9rem"
  button-primary-dark:
    backgroundColor: "{colors.primary-dark}"
    textColor: "{colors.primary-ink-dark}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: "0 1.3rem"
    height: "2.9rem"
  button-text:
    textColor: "{colors.ink-2}"
    typography: "{typography.button}"
  tag:
    textColor: "{colors.ink-3}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.1rem 0.45rem"
  example-tab:
    textColor: "{colors.ink-3}"
    rounded: "{rounded.tab}"
    padding: "0.65rem 0.9rem"
  example-tab-selected:
    textColor: "{colors.ink}"
    rounded: "{rounded.tab}"
    padding: "0.65rem 0.9rem"
  code-tabs:
    backgroundColor: "{colors.code-bg}"
    textColor: "{colors.code-ink}"
    typography: "{typography.mono-code}"
    rounded: "{rounded.xl}"
    padding: "1.1rem 1.2rem"
  warning:
    textColor: "{colors.stop}"
    rounded: "{rounded.lg}"
    padding: "1rem 1.2rem"
  doc-link:
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    padding: "0.85rem 0"
---

# Design System: Gambi

## Landing page

Show how people connect the tools they already use to an app the visitor can build. The opening sentence and illustration should make sense before anyone knows what a hub, room or harness means.

### Composition

- Use the same hand-drawn wordmark for the site title, the connection in the illustration and the footer. Keep Archivo for reading and JetBrains Mono for the instructions a visitor can copy.
- The landing has its own palette in `src/styles/landing.css`. Navy ink on pale blue paper becomes pale ink on navy at night. Light in the workshop and the Recife skyline through the window change with the theme.
- Keep the app above the Gambi wordmark, between Bibi’s and Arthur’s laptops. Make it easy to follow the cables from the app through Gambi to each tool. Keep the tool names, ownership, status and captions in HTML so they can be translated.
- Build the shared workbench in layers. The window sits behind the painted portraits, the computers cast shadows on the desk, and books and coffee frame the foreground. Keep the sides of the SVG visible, then clip at the edge of the stage. The table and playback strip extend to both edges of the viewport.
- At 610px and below, raise the app window and bring the computers closer. Adjust the SVG groups in `People.astro` alongside the button positions in `Display.astro`. Check the longest labels in both locales at 320px.
- The landing lives at `/` and `/pt-br/`. The titles and descriptions come from each index page. Translate the interface in `src/content/i18n/` and the two copyable prompts in `src/prompts.ts`.

### Motion and interaction

Bibi and Arthur connect independently. The app asks Bibi’s model a question, then receives a file from Arthur’s agent in a separate exchange. The visitor can watch the full sequence, pause it or replay either exchange by selecting a laptop. The scene is a browser simulation. Keep the label visible in every state.

Use the shared clock in `lander/motion.ts` for the scenery, screen light and signals on the cables. Timing and results live in `timeline.ts`. Keep the portraits steady and move the surrounding layers at different speeds. Trace each request through the wordmark to its destination and carry the result back. Show one caption at a time. With reduced motion or JavaScript disabled, start on the completed illustration with both results visible.

### After the illustration

Name the OpenAI-compatible API and the Gambi SDK below the scene. Link to the localized `how-it-works` page here and in the navigation. Its `DeskDiagram.astro` reuses the portraits and shows which machine opens each connection. Keep both routes, their copyable examples and the comparison of what crosses the hub visible without interaction.

Each illustrated example opens a guide. Keep the title, description and link visible before interaction. Let visitors try Gambi on one machine or integrate it into an existing project. Keep both prompts available for review and manual copying, with an installation command and links to the guides. Explain what runs where, who can connect, which sessions and files are visible, and whose usage is billed.

### Checking changes

Run the translation check and docs build from the repository root. Test the timeline with `bun test apps/docs/src/components/lander/timeline.test.ts`. Review the layout in both languages and themes, including narrow screens and the static end state. After changing the opening art or headline, regenerate the social card using the commands in `og/card.html`.

## Documentation

The neutral colors and component tokens above describe the Starlight reading pages. See `src/styles/tokens.css` for both themes and `src/styles/docs.css` for Starlight overrides. Use the model, harness and stop colors consistently in technical diagrams.

### Docs pages (Read mode)
The docs are Starlight pages in the same world, tuned for reading rather than persuading. `src/styles/docs.css` maps Starlight's `--sl-*` variables to the tokens and styles the parts Starlight draws.

- **Header:** ground with a Line rule under it. The site title is the landing's wordmark (`src/components/SiteTitle.astro`). Search is a sheet box with a Line 2 border at `rounded.md` on desktop and a bare icon on phones. The theme select keeps Starlight's Dark, Light, and Auto options in the control recipe. On phones the menu button is a round toggle: ground fill, Line 2 border, ink 2 icon.
- **Sidebar and table of contents:** group labels and "On this page" use the label recipe (uppercase, width 80, ink 3). Links are ink 2 at 0.94rem and turn ink on hover. The current page sits on a panel fill with `rounded.label` and 600 weight; there is no colored bar. The current heading in the table of contents is ink at 600.
- **Content:** body is Archivo at 1.0625rem with 1.65 line height in a 46rem column. The page title is 650 at width 112. Each h2 after the first starts under a Line rule with 1.6rem above it, so long reference pages read as sections; h3 is 650 at width 106. Links are ink with a 1px Line 2 underline that turns ink on hover. Inline code is mono on a panel chip with a Line border.
- **Tables:** no fills or zebra stripes. Headers use the label recipe over a Line 2 rule, rows are split by Line, and numerals are tabular.
- **Asides:** note and tip are sheet panels with a Line 2 border at `rounded.lg` and an ink title. Caution and danger use the warning recipe (stop at 55% for the border, 7% fill, stop title), so the only red on a docs page marks a real stop, such as "Trusted networks only".
- **Tabs:** the example-tab recipe: ink 3 labels at width 96 over a Line 2 rule; the selected tab is ink with a 2px primary underline.
- **Code blocks:** Expressive Code on the code slab in both themes, with one theme (`gambi-slab` in `astro.config.mjs`) built from the `syntax-*` tokens, a Line border, `rounded.lg`, no shadow, a `code-line` rule under the title bar, and the `code-accent` underline on the active file tab.
- **Pagination:** Line 2 boxes at `rounded.lg` with no shadow. "Previous" and "Next" use the label recipe and the page title sits under them at 650.
- **Focus:** the cyan focus ring, offset 2px.

### Docs diagrams
System diagrams in the docs are written as Mermaid in Markdown and drawn to SVG at build time by Pele (`src/plugins/mermaid.mjs`, a Sätteri mdast plugin). Pele colors and fonts are CSS variables, so `.diagram` in `docs.css` maps them to tokens and one SVG serves both themes.

- **Grammar:** nodes are sheet boxes with a steel border at 6px radius; clusters (a participant machine, the hub's parts) are panel boxes with a condensed uppercase label. Arrows are ink 3 and point the way a connection is opened, so every tunnel arrow points at the hub. A thick arrow (`==>`) marks the tunnel.
- **Color:** apply Mermaid classes to show each role. `:::model` strokes a node in signal yellow, `:::harness` in track cyan, `:::stop` in stop red, and `:::hub` fills a circle with the hub color. Each class needs a `classDef` with a stroke width only, because Pele's parser rejects `var()` in `classDef`; the color comes from CSS.
- **Captions:** `title="..."` on the fence becomes the figure caption and the SVG's accessible name. State the point of the figure in one sentence.
- **Phones:** wide flowcharts get a second drawing laid out for a 358px column, shown under a container query. A drawing that cannot re-flow (a sequence diagram, a wide flowchart) shrinks to 70% and then scrolls sideways, with a fade at the right edge that clears at the end of the scroll.
- **Text:** Pele cannot mix fonts inside one label, so endpoints and frame names in diagrams are set in Archivo, not mono.
- **llms.txt:** each figure carries its Mermaid source in a hidden `<pre>`, so the generated llms files keep a readable copy instead of SVG.
