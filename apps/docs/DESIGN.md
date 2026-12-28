---
name: Gambi
description: A Brazilian power strip on a yellow table. People plug in the AI they already use, and your app fills up with what comes back.
colors:
  ground: "#ffffff"
  panel: "#eeeff1"
  sheet: "#ffffff"
  ink: "#131417"
  ink-2: "#3b3e45"
  ink-3: "#5f636b"
  line: "#dcdee2"
  line-2: "#b9bcc3"
  steel: "#8f949c"
  model: "#d3161c"
  model-strong: "#c99a12"
  harness: "#0f78c8"
  stop: "#d3161c"
  hub: "#131417"
  hub-ink: "#ffffff"
  primary: "#131417"
  primary-ink: "#ffffff"
  code-bg: "#16181b"
  code-ink: "#dfe6ef"
  code-dim: "#8a929d"
  code-line: "rgb(255 255 255 / 0.08)"
  code-accent: "#f2cf3a"
  code-scrollbar: "#56626f"
  selection-ink: "#17191c"
  ground-dark: "#131417"
  panel-dark: "#25282d"
  sheet-dark: "#1d1f23"
  ink-dark: "#f5f5f3"
  ink-2-dark: "#c3c6cc"
  ink-3-dark: "#9a9ea6"
  line-dark: "#2e3137"
  line-2-dark: "#4d525b"
  steel-dark: "#646a75"
  model-dark: "#ff4b45"
  model-strong-dark: "#f2cf3a"
  harness-dark: "#3ba7f5"
  stop-dark: "#ff4b45"
  hub-dark: "#f5f5f3"
  hub-ink-dark: "#131417"
  primary-dark: "#ffc90a"
  primary-ink-dark: "#131417"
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
  g-frame: "#131417"
  g-start: "#ffc90a"
  g-on-start: "#131417"
  g-sheet: "#ffffff"
  g-bibi: "#d3161c"
  g-arthur: "#0f78c8"
  g-lu: "#1b1c1f"
  g-caio: "#e85d04"
  g-app: "#14803a"
  g-here: "#ffc90a"
  g-on-here: "#131417"
  g-button: "#131417"
  g-button-ink: "#ffffff"
  g-quiet: "#131417"
  g-quiet-ink: "#ffffff"
  g-quiet-line: "#131417"
  g-table-dark: "#131417"
  g-on-table-dark: "#f5f5f3"
  g-ground-dark: "#131417"
  g-ink-dark: "#f5f5f3"
  g-ink-2-dark: "#b6b9c0"
  g-line-dark: "#34373d"
  g-line-strong-dark: "#7b818c"
  g-frame-dark: "#646a75"
  g-start-dark: "#1d1f23"
  g-on-start-dark: "#f5f5f3"
  g-sheet-dark: "#1d1f23"
  g-bibi-dark: "#ff4b45"
  g-arthur-dark: "#3ba7f5"
  g-lu-dark: "#f0efe9"
  g-caio-dark: "#ff8a2b"
  g-app-dark: "#35c76a"
  g-here-dark: "#2b2e34"
  g-on-here-dark: "#ffc90a"
  g-button-dark: "#ffc90a"
  g-button-ink-dark: "#131417"
  g-quiet-dark: "#2b2e34"
  g-quiet-ink-dark: "#f5f5f3"
  g-quiet-line-dark: "#868c97"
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
    fontSize: "0.86rem"
    fontWeight: 400
    lineHeight: 1.65
    fontFeature: "'liga' 0, 'calt' 0"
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
  quiet-button:
    backgroundColor: "{colors.g-quiet}"
    textColor: "{colors.g-quiet-ink}"
    rounded: "{rounded.small-button}"
    padding: "0 1.2rem"
    height: "3rem"
  app-panel:
    backgroundColor: "#ffffff"
    textColor: "#131417"
    rounded: "{rounded.panel}"
  app-panel-dark:
    backgroundColor: "#ebecee"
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
    rounded: "{rounded.small-button}"
    padding: "1.1rem 1.2rem"
---

# Design System: Gambi

## Overview

**The object: a power strip.** The landing is built around one real thing, a Brazilian power strip ("filtro de linha") with NBR 14136 sockets, rendered live in three.js on a solid table. The table is yellow in light and near-black in dark. The strip is the hub. Each person's AI is a plug with its own cord colour and that person's name in marker on masking tape. The green-and-yellow earth wire runs from the strip into "Your app", an HTML panel that fills up with what each AI returns. Pull a plug and that person's answer stays, greyed. Plug it back in and a new one arrives.

The same people and cords carry on through the page, and "How it works" draws the same strip as a flat wiring diagram. A visitor learns one picture.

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
| `g-ground`, `g-ink`, `g-ink-2` | Page, text, and secondary text |
| `g-line`, `g-line-strong` | 1px row rules, and 3px rules in "Before you connect" and the footer |
| `g-frame` | 3px frames in Connect and Builds: black in light, grey in dark |
| `g-start`, `g-on-start` | "Get started": yellow in light, dark grey in dark |
| `g-sheet` | Boxes on the landing and in the wiring diagram, and the page behind its steps |
| `g-bibi`, `g-arthur`, `g-lu`, `g-caio` | One cord colour per person |
| `g-app` | The green of the earth wire, always wound with yellow `#ffc90a` |
| `g-button`, `g-button-ink` | The filled button: black on the yellow table, yellow on the dark one |
| `g-quiet`, `g-quiet-ink`, `g-quiet-line` | Secondary buttons: black in light, grey in dark |

**The One Cord Rule.** A person has one cord colour everywhere: strip, app panel, Connect, examples, diagram. Set it with `data-who` in `landing.css`, which gives `--who` to everything inside, and `--on-who` for text on top of it. Bibi is red, Arthur is blue, Lu is black (off-white in dark), and Caio is orange. These colours name people. Never use them to mean "model" or "agent".

**The Full Colour Rule.** No pastels, tints, or washes. A surface is the table, white, near-black, or a full cord colour. Dark adds neutral greys.

**The Dark Yellow Rule.** In dark, landing controls and surfaces use yellow only for the main action, the 8px band above "Get started", and the active install tab. Large yellow areas glared.

**Fixed surfaces.** The app panel stays light in dark (`#ebecee`, white in light), and so does the "gambi" box in Connect. The command block is `#131417` in both themes.

### Docs pages

The `--e-*` roles: `ground`, `panel`, and `sheet` are tonal steps. `ink`, `ink-2`, and `ink-3` are text. `line` and `line-2` are hairlines. `steel` is for borders and scrollbars. `primary` fills buttons. The page you are on is marked in the sidebar with `--g-here`, the landing's yellow.

Diagrams use the landing's cords: `model` (red, like Bibi's) is a model and `harness` (blue, like Arthur's) is an agent. Blue is also the focus outline and the copied state. A caution or danger aside is text beside an 8px red bar (`stop`), with no tinted panel. `hub` fills the hub node. The `code-*` and `syntax-*` tokens make a slab that is dark in both themes.

## Typography

- **Archivo Variable** for everything people read. Its width axis (`font-variation-settings: "wdth"`) sets the role: 125 for the wordmark, 118 for the H1, 116 for section titles, 112 for subtitles, 100 for running text.
- **JetBrains Mono**, ligatures off, only for text a reader could type or receive: commands, code, paths.
- **Covered By Your Grace**, the marker hand, only for names on masking tape inside the 3D scene. The landing is the only page that loads it.

The H1 is three fixed lines (`landing.hero.one` to `three`). Section titles stop at 17ch (24ch in Connect) and leads at 54ch. No page has uppercase labels.

**Wordmark.** "gambi", lowercase, Archivo 780 at width 125. Type only, with no symbol. `src/components/Wordmark.astro` is the one source: the landing nav, its footer, and the docs header all render it, and the strip has the same word printed on it. The favicon is a socket on yellow.

## Layout

One measure (`spacing.measure`) and one gutter, through the `.band` class. Sections are separated by space, set with `.section`.

1. **Opening** (`lander/Hero.astro`): H1, lede, and two actions on the left. The app is on the right. The strip lies below and between them. A permanent caption says which part is Gambi, because the picture alone did not.
2. **Connect** (`Connect.astro`): one row for a model and one for an agent. Each reads person, gambi (takes the request, brings the answer), then what your app asks and gets back. The join command sits in a `<details>`. A closing sentence mentions the OpenAI-compatible API and links to the code on "How it works".
3. **Builds** (`Builds.astro`): two small apps to use on the page. In the blind test, three picks fill three sockets with the authors' colours. In the shared draft, the visitor accepts or rejects two suggestions. A note says no AI is called, and links to more patterns.
4. **Before you connect** (`Before.astro`): what passes through Gambi, what stays, the trusted-network notice, and five questions.
5. **Get started** (`Start.astro`): one command block, and one agent button.
6. **Club** (`Club.astro`): where the name comes from, and a link to the club.

Breakpoints that change the reading order:

- **60rem:** two-column sections stack, and the cord in Connect turns vertical.
- **52rem:** the opening becomes text, then the caption, then the strip, then the app. The cords run sideways and the earth wire runs down into the app.

## Components

### The strip
`lander/strip/` holds the scene. `parts.ts` builds the hardware (one unit is about 3 cm), `rope.ts` simulates the cords, and `scene.ts` has the camera, light, and hands. `lander/hero.ts` tells the story, and the scene knows nothing about it. The people are in `lander/people.ts`.

The strip has five sockets and four people, so one is always free. A green light marks a socket in use. What a hand can do:

- Click or tap a plug, or its tape, to pull it or put it back.
- Drag a plug with a mouse or pen (main button, captured until release) into any free socket, or leave it on the table. Touch only taps, so the page still scrolls.
- Press the red switch to turn everything off and on.

### Your app
A light panel with a 3px black border. It holds an example event page with four pieces: Lu's poster, Bibi's name, Caio's topic, and Arthur's invitation. Under each piece, a button says who made it. A piece's `data-state` is one of:

- `asking`: a dashed frame and a blinking mark.
- `done`: the answer is there.
- `empty`: unplugged, with no answer yet.
- `kept`: unplugged after answering. The answer stays, greyed, because erasing it suggested that the app loses what it received. Plugging back in brings the next one from `data-takes`.
- `off`: plugged in, but the strip is switched off. A person's button turns it on again.

In light the panel has a hard 7px black edge below it. In dark it has a 1px grey outline.

### Actions
- **Filled button** (`.go`): one in the opening, going to "Get started".
- **Agent button** (`AgentButton.astro`): a dashed outline, four agent marks, and "Set up with my agent". One click copies the setup prompt from `src/prompts.ts`. It appears in the opening and in "Get started".
- **Quiet button** (`.quiet` in Builds): actions inside the examples. Accept and reject are outlined, and the chosen one is filled.
- **Copy** (`Copy.astro`): the behaviour under every copy button on the landing. The label changes to say what to do next, and the button keeps its width. Like the example buttons, it is disabled until its script runs.

### Command block
One black block. System tabs are on top (macOS and Linux, Windows, npm, Bun), then one command and one copy icon. A command wraps between words. The tabs are radio inputs switched by CSS, so they work without JavaScript. Three links to the docs sit below it. Above it, a still shows the strip with one plug, "you".

### Marks and frames
- **8px bar** at the start of a line: who is speaking, in their cord colour. The trusted-network notice uses the same bar in red, and "Get started" opens with an 8px yellow band.
- **3px rule or frame:** a group. In Connect the person's frame has their cord colour and the app's is green. **1px rule:** rows inside a group.
- **Dashed line:** not there yet, or done by someone else. It is an empty piece in the app, an unplugged computer in the diagram, or the agent button.

### Wiring diagram
`components/how/Wiring.astro` is the strip as a flat SVG in a 600 by 626 box, with `how.css` for style and `how/copy.ts` for the words inside it. It has seven states, 0 to 6. State 0 is the finished circuit and each later state matches a step of the page. The slot is the caption.

From 60rem up, one sticky drawing on the table follows the step being read. Below that, each step has its own drawing. On this page the caution aside is a solid yellow plate in both themes.

### Docs pages
Starlight, styled by `src/styles/docs.css`.

- **Header:** ground with a `line` rule under it. The site title is the wordmark.
- **Sidebar and contents:** group labels are bold and in sentence case. The current page sits on `--g-here`: solid yellow in light, a dark fill with yellow text in dark.
- **Content:** each h2 after the first starts under a `line` rule. Links are ink with an underline. Inline code sits on a panel chip.
- **Tables:** no fills or zebra stripes. Headers use the label style, and numerals are tabular.
- **Asides:** note and tip are sheet panels with a `line-2` border. Caution and danger are text beside an 8px `stop` bar, with no fill.
- **Code blocks:** Expressive Code on the slab, which is dark in both themes and also holds the landing's join commands, with one theme (`gambi-slab` in `astro.config.mjs`), `rounded.md`, and no shadow.
- **Agent instructions** (`AgentPrompt.astro`): one of the three prompts in `src/prompts.ts` (`setup`, `join`, `integrate`), shown in full with a copy button. All three are on "With your agent".
- **Page actions** (`PageTitle.astro`): under every title, copy the page's Markdown or open it. `Head.astro` also announces it with `rel="alternate"`.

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
- **After the opening:** the visitor's hands drive the same loop. A plug they touch during the opening is left to them. An answer that arrives after its plug was pulled is dropped.
- **Sleep:** the scene stops rendering after 40 still frames, and while the whole opening is off screen. Any interaction wakes it.
- **Connect:** once per row, a light goes to the person and back (2600ms), then the result wipes in. Stacked rows show no light.
- **Blind test:** a pick floods each answer with its author's cord colour (620ms) and fills a socket (420ms).
- **Wiring diagram:** a wire draws itself in 700ms. In steps 3 and 5 a parcel goes down and a result comes back, once, at 1300ms per leg.
- **Easing:** `ease-out` for things that arrive, and `ease-in-out` for the light in Connect and the wires in the diagram.

### When it cannot move

| Case | What happens |
|---|---|
| Reduced motion | Everyone starts plugged in and the app starts full. Plugs jump instead of travelling, and an answer shows at once with no light on the cord. Connect shows its results from the start. The diagram changes state with no transition and no parcel. |
| No WebGL 2, or software rendering | `hero.ts` checks before it loads three.js, and knows software renderers by name. The still picture for the theme and width takes the strip's place. The app is full and its buttons stay disabled. |
| The scene fails or is slow | The same still and full app take over if loading fails or passes 6s, a frame throws, or the GPU context is lost. |
| No JavaScript | The same still pictures and full app, through `<noscript>`. The examples show their first state. Each step of "How it works" shows its own drawing. |

## Accessibility

- The canvas and stills are `aria-hidden`. The app panel tells the same story in HTML, and its buttons plug and unplug each person from the keyboard, with `aria-pressed`. The red switch has a button too, visible only while it has the focus.
- Colour never carries a name alone. The name is written next to every cord colour. The blind test's result line names what its sockets show.
- The diagram is `aria-hidden` and its caption is real text. The prose of each step stands without it.
- Focus is a 3px outline in Arthur's blue on the landing, the text colour in "Get started" (yellow on its tabs), and a 2px blue outline in the docs.
- Copy buttons and both examples announce their result through `role="status"`.
- Text inside the app and the diagram has little room. Check English and Portuguese at 1440, 1024, and 390px, in both themes.

## Stills

Renders of `StripScene` with a transparent background. Redo them after any change to the strip, the light, the people, or the cord colours. The hero uses `-narrow` up to 544px, `-medium` from 545 to 832px, and the plain file above that.

| File in `src/assets/lander/` | Laid out at | Extra sheet | File, in pixels | `appPort` |
|---|---|---|---|---|
| `strip-light.webp`, `strip-dark.webp` | 1440x828 | top 400 | 2880x2456 | bottom, 1164, 480 |
| `strip-light-medium.webp`, `strip-dark-medium.webp` | 660x576 | left 100, right 80 | 1680x1152 | top, 330, 560 |
| `strip-light-narrow.webp`, `strip-dark-narrow.webp` | 390x576 | left 110, right 40 | 1080x1152 | top, 195, 560 |
| `solo-en.webp`, `solo-pt.webp`, and `-dark` of each | 1160x560 | none | 2320x1120 | bottom, 1500, 60 |
| `og/strip.png` (outside `src/`, light) | 1200x630 | none | 1200x630 | bottom, 1400, 300 |

Scale is 2x, or 1x for `og/strip.png`. The `strip-*` files pass no `frame`, so they match the live scene. `solo-*` uses `frame` x 0.44, y 0.42, span 15.5, and one guest in red: "you" with "your model", or "você" with "seu modelo". `og/strip.png` uses x 0.56, y 0.7, span 16.5. The others use the four people from `people.ts`.

1. Open any page of the docs dev server in a scripted browser with a real GPU. The viewport is the layout size plus the extra sheet.
2. Load "Covered By Your Grace" and Archivo first. The scene paints the names once, when it is built.
3. Replace the body with one canvas at the layout size and make the page background transparent.
4. Import `/src/components/lander/strip/scene.ts` and run:

   ```js
   const scene = new StripScene({
     canvas, guests, frame,
     appPort: () => ({ side, x, y }),
     onChange() {}, onFail() {}, onHand() {}, onPower() {},
     quiet: true,
   });
   scene.setTheme(dark);
   scene.settle();
   ```

5. For the `strip-*` files, widen the sheet without moving the picture (`w` and `h` are the layout size):

   ```js
   const [W, H] = [left + w + right, top + h];
   canvas.style.width = `${W}px`;
   canvas.style.height = `${H}px`;
   scene.renderer.setSize(W, H, false);
   const { offsetX, offsetY } = scene.camera.view;
   scene.camera.setViewOffset(w, h, offsetX - left, offsetY - top, W, H);
   scene.wake();
   ```

   In the two wide files, first add a second earth-wire `Cord` that carries on straight from the end of `appCord` to y -390. The app covers it on the page.
6. Wait for the cords to come to rest, then take a screenshot with the background omitted. The WebP files are saved at quality 82, alpha quality 80.
7. If the sheet of `-medium` or `-narrow` changed, update `translateX` on `.still img` in `Hero.astro`.
8. If `og/strip.png` changed, render `public/og.png` again from `og/card.html`. The command is at the top of that file.

## Do's and Don'ts

### Do
- **Do** explain with the strip first. A new figure on the landing reuses its people, cords, sockets, and earth wire.
- **Do** open with what the visitor can make. In the landing's prose, "hub", "room", and "tunnel" wait until "How it works". Commands and code keep their real names.
- **Do** use real commands and SDK calls, checked against `packages/*`.
- **Do** finish both themes and both languages before calling a section done.
- **Do** build the complete page in HTML first, then let the script empty the app and fill it again.

### Don't
- **Don't** put code on the landing. Most people now ask a coding agent, so show how the product is used. Code lives on "How it works".
- **Don't** tell the same story twice with unrelated pictures.
- **Don't** use illustrated characters, tropical motifs, or a childish tone.
- **Don't** use gradients as decoration, glows, or blurred shadows on HTML surfaces. Soft shadows belong to the 3D scene.
- **Don't** fall back on generic AI-site defaults, such as a grid of identical icon cards or a purple gradient.
- **Don't** add a second filled button next to the first, or a third way to start.
- **Don't** set text in mono, or in the marker hand, to make it look technical or handmade.

## Values written twice

- **Cord colours** are in `tokens.css` and in `people.ts`, which feeds the 3D scene. Arthur's blue and Caio's orange differ slightly between the two. `Hero.astro` also repeats the light values for the white app panel.
- **The 52rem breakpoint** is in `Hero.astro`, in `hero.ts` (`NARROW`), and in `scene.ts` (`NARROW_PX`, in pixels).
- **Fixed yellow and black** (`#ffc90a`, `#131417`) are literals wherever a surface must not change with the theme.
- **Syntax colours** are in `tokens.css` and in the `gambi-slab` theme, because Expressive Code needs literal colours for its contrast math.
