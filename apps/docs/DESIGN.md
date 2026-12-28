---
name: Gambi
description: A Brazilian power strip on a yellow table. People plug in the AI they already use, and your app fills up with what comes back.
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
  g-table: "#ffc90a"
  g-on-table: "#131417"
  g-ground: "#ffffff"
  g-ink: "#131417"
  g-ink-2: "#44474e"
  g-line: "#d5d7db"
  g-line-strong: "#131417"
  g-sheet: "#ffffff"
  g-bibi: "#d3161c"
  g-arthur: "#0f78c8"
  g-lu: "#1b1c1f"
  g-caio: "#e85d04"
  g-app: "#14803a"
  g-button: "#131417"
  g-button-ink: "#ffffff"
  g-table-dark: "#131417"
  g-on-table-dark: "#f5f5f3"
  g-ground-dark: "#131417"
  g-ink-dark: "#f5f5f3"
  g-ink-2-dark: "#b6b9c0"
  g-line-dark: "#34373d"
  g-line-strong-dark: "#f5f5f3"
  g-sheet-dark: "#1d1f23"
  g-bibi-dark: "#ff4b45"
  g-arthur-dark: "#3ba7f5"
  g-lu-dark: "#f0efe9"
  g-caio-dark: "#ff8a2b"
  g-app-dark: "#35c76a"
  g-button-dark: "#ffc90a"
  g-button-ink-dark: "#131417"
typography:
  wordmark:
    fontFamily: "Archivo Variable, system-ui, sans-serif"
    fontSize: "1.55rem"
    fontWeight: 780
    lineHeight: 1
    letterSpacing: "-0.055em"
    fontVariation: "'wdth' 125"
  display:
    fontFamily: "Archivo Variable, system-ui, sans-serif"
    fontSize: "clamp(2.7rem, 5.5vw, 5.75rem)"
    fontWeight: 720
    lineHeight: 0.95
    letterSpacing: "-0.045em"
    fontVariation: "'wdth' 118"
  title:
    fontFamily: "Archivo Variable, system-ui, sans-serif"
    fontSize: "clamp(2.1rem, 4.3vw, 4rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.035em"
    fontVariation: "'wdth' 116"
  sub:
    fontFamily: "Archivo Variable, system-ui, sans-serif"
    fontSize: "clamp(1.3rem, 1.9vw, 1.7rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 112"
  lead:
    fontFamily: "Archivo Variable, system-ui, sans-serif"
    fontSize: "clamp(1.1rem, 1.4vw, 1.3rem)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Archivo Variable, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.5
  tape:
    fontFamily: "Covered By Your Grace, cursive"
  docs-title:
    fontFamily: "Archivo Variable, system-ui, sans-serif"
    fontWeight: 650
    lineHeight: 1.06
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 112"
  docs-label:
    fontFamily: "Archivo Variable, system-ui, sans-serif"
    fontSize: "0.78rem"
    fontWeight: 700
    letterSpacing: "0.09em"
    fontVariation: "'wdth' 80"
  mono:
    fontFamily: "JetBrains Mono Variable, ui-monospace, monospace"
    fontSize: "0.9rem"
    fontWeight: 400
    lineHeight: 1.7
    fontFeature: "'liga' 0, 'calt' 0"
  docs-mono:
    fontFamily: "JetBrains Mono Variable, ui-monospace, monospace"
    fontSize: "0.86rem"
    fontWeight: 400
    lineHeight: 1.65
rounded:
  sm: "4px"
  docs-link: "6px"
  small-button: "10px"
  md: "12px"
  panel: "16px"
spacing:
  gutter: "clamp(1.25rem, 4.2vw, 4rem)"
  measure: "88rem"
  section: "clamp(4.5rem, 9vw, 8.5rem)"
components:
  button-primary:
    backgroundColor: "{colors.g-button}"
    textColor: "{colors.g-button-ink}"
    rounded: "{rounded.md}"
    padding: "0 1.6rem"
    height: "3.4rem"
  button-primary-dark:
    backgroundColor: "{colors.g-button-dark}"
    textColor: "{colors.g-button-ink-dark}"
    rounded: "{rounded.md}"
    padding: "0 1.6rem"
    height: "3.4rem"
  agent-button:
    backgroundColor: "transparent"
    textColor: "{colors.g-on-table}"
    rounded: "{rounded.md}"
    padding: "0.5rem 1.15rem 0.5rem 0.8rem"
    height: "3.4rem"
  app-panel:
    backgroundColor: "#ffffff"
    textColor: "#131417"
    rounded: "{rounded.panel}"
  install-block:
    backgroundColor: "#131417"
    textColor: "#ffffff"
    rounded: "{rounded.panel}"
  code-slab:
    backgroundColor: "{colors.code-bg}"
    textColor: "{colors.code-ink}"
    typography: "{typography.mono}"
    rounded: "{rounded.md}"
    padding: "1.35rem 1.4rem"
---

# Design System: Gambi

## Overview

**The object: a power strip.** The landing is built around one real thing, a Brazilian power strip ("filtro de linha") with NBR 14136 sockets, rendered live in three.js on a solid table. The table is yellow in light and near-black in dark. The strip is the hub. Each person's AI is a plug with its own cord colour and that person's name in marker on masking tape. The green-and-yellow earth wire runs from the strip into "Your app", an HTML panel that fills up with what each AI returns. Pull a plug and that piece leaves the app.

The same people and cords carry on down the page. The next section shows them as real commands and code, and "How it works" draws the same strip as a flat wiring diagram. A visitor learns one picture and meets it three times.

**Gambiarra is ingenuity here, and it is treated seriously.** The strip is a well-made object, lit and drawn with care. It is not a joke, a cartoon, or a tropical postcard.

There are two surfaces:

- **The landing and "How it works"** use the `--g-*` tokens: full colours, black, white, and the table.
- **The docs pages** use the `--e-*` tokens: a neutral ink-and-steel base, tuned for reading.

Both share Archivo, JetBrains Mono, and the wordmark. Both themes are first-class on both surfaces.

## Colors

Tokens live in `src/styles/tokens.css`. In the frontmatter, `g-<name>` is `--g-<name>` and every other key is `--e-<name>`. A `-dark` key is the value under `[data-theme="dark"]`. Tokens with no `-dark` key keep their light value.

### Landing and "How it works"

| Token | Use |
|---|---|
| `g-table`, `g-on-table` | The table under the strip, and text on it |
| `g-ground`, `g-ink`, `g-ink-2` | Page, text, and secondary text between the two table sections |
| `g-line`, `g-line-strong` | 1px row rules, and the 3px rules and frames |
| `g-sheet` | Boxes in the wiring diagram and the page behind its steps |
| `g-bibi`, `g-arthur`, `g-lu`, `g-caio` | One cord colour per person |
| `g-app` | The green of the earth wire, always wound with yellow `#ffc90a` |
| `g-button`, `g-button-ink` | The filled button: black on the yellow table, yellow on the dark one |

**The One Cord Rule.** A person has one cord colour everywhere: strip, app panel, code, examples, diagram. Set it with `data-who` in `landing.css`, which gives `--who` to everything inside. Bibi is red, Arthur is blue, Lu is black (off-white in dark), and Caio is orange. These colours name people. Never use them to mean "model" or "agent".

**The Full Colour Rule.** No pastels, tints, or washes. A surface is the table, white, near-black, or a full cord colour.

**Fixed surfaces.** Two things keep their light colours in dark: the app panel (white, because it is a screen of its own) and the "Get started" section (yellow `#ffc90a`, so the page ends on the table it began on).

### Docs pages

The `--e-*` roles: `ground`, `panel`, and `sheet` are tonal steps. `ink`, `ink-2`, and `ink-3` are text. `line` and `line-2` are hairlines. `steel` is for borders and scrollbars. `primary` fills the selected state and the copy button.

Three signal colours have fixed meanings in diagrams: `model` (yellow) is a model, `harness` (cyan) is an agent, and `stop` (red) is where something stops. Cyan is also the docs focus outline and the copied state. Red is also the caution and danger aside. `hub` fills the hub node. The `code-*` and `syntax-*` tokens make a slab that is dark in both themes.

## Typography

- **Archivo Variable** for everything people read. Its width axis (`font-variation-settings: "wdth"`) sets the role: 125 for the wordmark, 118 for the H1, 116 for section titles, 112 for subtitles, 100 for running text. On docs pages, 80 is for uppercase labels.
- **JetBrains Mono**, ligatures off, only for text a reader could type or receive: commands, code, paths.
- **Covered By Your Grace**, the marker hand, only for names on masking tape inside the 3D scene. The landing is the only page that loads it.

The H1 is three fixed lines (`landing.hero.one` to `three`). Section titles stop at 17ch and leads at 54ch. The landing has no uppercase labels.

**Wordmark.** "gambi", lowercase, Archivo 780 at width 125. Type only, with no symbol. `src/components/Wordmark.astro` is the one source: the landing nav, its footer, and the docs header all render it, and the strip has the same word printed on it. The favicon is a socket on yellow.

## Layout

One measure (`spacing.measure`) and one gutter, through the `.band` class. Sections are separated by space, set with `.section`.

1. **Opening** (`lander/Hero.astro`): H1, lede, and two actions on the left. The app is on the right. The strip lies below and between them, across the full width.
2. **Connect** (`Connect.astro`): one row for a model and one for an agent. The person's command is on the left and the app's code on the right, joined by a cord and a socket.
3. **Builds** (`Builds.astro`): a blind test the visitor can vote in, a debate, and a text edited by two people's agents.
4. **Before you connect** (`Before.astro`): what passes through Gambi, what stays, the trusted-network notice, and five questions.
5. **Get started** (`Start.astro`): one command block, and one agent button.
6. **Club** (`Club.astro`): where the name comes from, and a link to the club.

Breakpoints that change the reading order:

- **60rem:** two-column sections stack, and the cord in Connect turns vertical.
- **52rem:** the opening becomes text, then the strip, then the app. The camera turns so the cords run sideways and the earth wire runs down into the app.

## Components

### The strip
`lander/strip/` holds the scene. `parts.ts` builds the hardware (one unit is about 3 cm), `rope.ts` simulates the cords, and `scene.ts` has the camera, light, and hands. `lander/hero.ts` tells the story, and the scene knows nothing about it. The people are in `lander/people.ts`.

The strip has five sockets and four people, so one is always free. A green light marks a socket in use. What a hand can do:

- Click or tap a plug, or its tape, to pull it or put it back.
- Drag a plug with a mouse or pen into any free socket, or leave it on the table. Touch only taps, so the page still scrolls.
- Press the red switch to turn everything off and on.

### Your app
A white panel with a 3px black border. It holds an example event page with four pieces: Lu's poster, Bibi's name, Caio's topic, and Arthur's invitation. Under each piece, a button says who made it. A piece has three states: `done`, `asking` (a dashed frame and a blinking mark), and `empty` ("Bibi is not connected"). In light the panel has a hard 7px black edge below it. In dark it has a 1px grey outline.

### Actions
- **Filled button** (`.go`): one in the opening, going to "Get started".
- **Agent button** (`AgentButton.astro`): a dashed outline, four agent marks, and "Set up with my agent". One click copies the setup prompt from `src/prompts.ts`. It appears in the opening and in "Get started".
- **Copy** (`Copy.astro`): the behaviour under every copy button on the landing. The label changes to say what to do next, and the button keeps its width.

### Command block
One black block. System tabs are on top (macOS and Linux, Windows, npm, Bun), then one command and one copy icon. The tabs are radio inputs switched by CSS, so they work without JavaScript. Three links to the docs sit below it.

### Code slab
Dark in both themes, and pure black on the landing in dark. The edge where the cord goes in is an 8px bar: the person's colour on their side, green on the app's side.

### Marks and frames
- **8px bar** at the start of a line: who is speaking, in their cord colour. The trusted-network notice uses the same bar in red.
- **3px rule or frame:** a group. **1px rule:** rows inside a group.
- **Dashed line:** not there yet, or done by someone else. It is an empty piece in the app, an unplugged computer in the diagram, or the agent button.

### Wiring diagram
`components/how/Wiring.astro` is the strip as a flat SVG in a 600 by 626 box, with `how.css` for style and `how/copy.ts` for the words inside it. It has seven states, 0 to 6. State 0 is the finished circuit and each later state matches a step of the page. The slot is the caption.

From 60rem up, one sticky drawing on the table follows the step being read. Below that, each step has its own drawing. On this page the caution aside is a solid yellow plate in both themes.

### Docs pages
Starlight, styled by `src/styles/docs.css`.

- **Header:** ground with a `line` rule under it. The site title is the wordmark.
- **Sidebar and contents:** group labels are uppercase, condensed, and `ink-3`. The current page sits on a panel fill at weight 600, with no coloured bar.
- **Content:** each h2 after the first starts under a `line` rule. Links are ink with an underline. Inline code sits on a panel chip.
- **Tables:** no fills or zebra stripes. Headers use the label style, and numerals are tabular.
- **Asides:** note and tip are sheet panels with a `line-2` border. Caution and danger use the `stop` border and a light `stop` fill.
- **Code blocks:** Expressive Code on the slab, with one theme (`gambi-slab` in `astro.config.mjs`), `rounded.md`, and no shadow.
- **Ask your agent** (`AgentPrompt.astro`): the setup prompt shown in full, with a copy button.

### Docs diagrams
Mermaid in Markdown, drawn to SVG at build time by Pele (`src/plugins/mermaid.mjs`). Colours are CSS variables, so one SVG serves both themes.

- Nodes are sheet boxes and clusters are panel boxes. Arrows point the way a connection is opened, so tunnel arrows point at the hub. A thick arrow (`==>`) is the tunnel.
- `:::model`, `:::harness`, `:::stop`, and `:::hub` apply the fixed colours. Each needs a `classDef` with a stroke width only, because Pele rejects `var()` there.
- `title="..."` on the fence becomes the caption and the accessible name. Put the point of the figure in one sentence.
- Wide flowcharts get a second drawing for phones. A drawing that cannot re-flow shrinks to 70% and then scrolls sideways.
- Each figure keeps its Mermaid source in a hidden `<pre>`, for the llms files.

## Motion

Motion shows cause and effect: something is plugged in, a request travels, and a piece appears. Nothing loops for decoration.

- **Opening sequence:** people plug in one at a time, 1150ms apart. A plug travels for 420ms and goes in with resistance and a click for 300ms. Then the app asks: light runs from the app to the strip and down that person's cord, their socket light blinks for 700ms, and light runs back. The piece wipes in over 480ms. The hint to pull a plug appears after the last person plugs in.
- **Pulses:** each leg takes 480ms. The cord swells a little where the light is. The earth wire carries one pulse at a time, and other requests wait their turn.
- **After the opening:** the visitor's hands drive the same loop. An answer that arrives after its plug was pulled is dropped.
- **Sleep:** the scene stops rendering after 40 still frames, and while it is off screen. Any interaction wakes it.
- **Blind test:** a vote floods each answer with its author's cord colour (620ms).
- **Wiring diagram:** a wire draws itself in 700ms. In steps 3 and 5 a parcel goes down and a result comes back, once, at 1300ms per leg.
- **Easing:** `ease-out` for things that arrive, and `ease-in-out` for the wires in the diagram.

### When it cannot move

| Case | What happens |
|---|---|
| Reduced motion | Everyone starts plugged in and the app starts full. Plugs jump instead of travelling. A request the visitor starts still sends its light down the cord. The diagram changes state with no transition and no parcel. |
| No WebGL 2, or software rendering | `hero.ts` checks before it loads three.js. The still picture for the theme and width takes the strip's place. The app is full and its buttons stay disabled. |
| No JavaScript | The same still pictures and full app, through `<noscript>`. Each step of "How it works" shows its own drawing. |

## Accessibility

- The canvas and stills are `aria-hidden`. The app panel tells the same story in HTML, and its buttons plug and unplug each person from the keyboard, with `aria-pressed`. The red switch is pointer-only, and those buttons cover what it does.
- Colour never carries a name alone. The name is written next to every cord colour.
- The diagram is `aria-hidden` and its caption is real text. The prose of each step stands without it.
- Focus is a 3px outline in Arthur's blue on the landing, black in "Get started", and a 2px cyan outline in the docs.
- Copy buttons and the blind test announce their result through `role="status"`.
- Text inside the app and the diagram has little room. Check English and Portuguese at 1440, 1024, and 390px, in both themes.

## Stills

These files are renders of `StripScene` with a transparent background. Render them again after any change to the strip, the light, the people, or the cord colours.

| File | Size | Scale | Theme | `frame` | `appPort` |
|---|---|---|---|---|---|
| `src/assets/lander/strip-light.webp`, `strip-dark.webp` | 1440x828 | 2x | one each | none | bottom, 1164, 480 |
| `strip-light-narrow.webp`, `strip-dark-narrow.webp` | 390x576 | 2x | one each | none | top, 195, 560 |
| `solo-en.webp`, `solo-pt.webp` | 1160x560 | 2x | light | x 0.44, y 0.42, span 15.5 | bottom, 1500, 60 |
| `og/strip.png` | 1200x630 | 1x | light | x 0.56, y 0.7, span 16.5 | bottom, 1400, 300 |

The `strip-*` files pass no `frame`, so they match the live scene at that size. The `solo-*` files have one guest in red: "you" with "your model", or "você" with "seu modelo". The others use the four people from `people.ts`.

1. Run the docs dev server and open any page in a scripted browser, with the viewport and scale from the table.
2. Load "Covered By Your Grace" and Archivo first. The tape and the printed name are painted when the scene is built.
3. Replace the body with one full-size canvas and make the page background transparent.
4. Import `/src/components/lander/strip/scene.ts` and run:

   ```js
   const scene = new StripScene({
     canvas, guests, frame,
     appPort: () => ({ side, x, y }),
     onChange() {}, onPower() {},
     quiet: true,
   });
   scene.setTheme(dark);
   scene.settle();
   ```

5. Wait for the cords to come to rest, then take a screenshot with the background omitted. The WebP files are saved at quality 82.
6. If `og/strip.png` changed, render `public/og.png` again from `og/card.html`. The command is at the top of that file.

## Do's and Don'ts

### Do
- **Do** explain with the strip first. A new figure on the landing reuses its people, cords, sockets, and earth wire.
- **Do** open with what the visitor can make. In the landing's prose, "hub", "room", and "tunnel" wait until "How it works". Commands and code keep their real names.
- **Do** use real commands and SDK calls, checked against `packages/*`.
- **Do** finish both themes and both languages before calling a section done.
- **Do** build the complete page in HTML first, then let the script empty the app and fill it again.

### Don't
- **Don't** tell the same story twice with unrelated pictures.
- **Don't** use illustrated characters, tropical motifs, or a childish tone.
- **Don't** use pastels, gradients as decoration, glows, or blurred shadows on HTML surfaces. Soft shadows belong to the 3D scene.
- **Don't** fall back on generic AI-site defaults, such as a grid of identical icon cards or a purple gradient.
- **Don't** add a second filled button next to the first, or a third way to start.
- **Don't** add a symbol to the wordmark.
- **Don't** set text in mono, or in the marker hand, to make it look technical or handmade.

## Values written twice

- **Cord colours** are in `tokens.css` and in `people.ts`, which feeds the 3D scene. Arthur's blue and Caio's orange differ slightly between the two. `Hero.astro` also repeats the light values for the white app panel.
- **Fixed yellow and black** (`#ffc90a`, `#131417`) are literals wherever a surface must not change with the theme.
- **Syntax colours** are in `tokens.css` and in the `gambi-slab` theme, because Expressive Code needs literal colours for its contrast math.
