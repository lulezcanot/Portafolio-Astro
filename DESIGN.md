---
name: Portafolio Luis Lezcano Tirado
description: Taller de capas, a warm cream workbench where an interface is assembled in layers. Rounded sheets stack over each other, terracotta is the only accent, and a persistent Three.js browser window splits into four plates (structure, styles, components, screen).
colors:
  bg: "#f4efe6"
  surface: "#fbf8f2"
  sand: "#e9e2d4"
  sand-deep: "#ddd3c0"
  ink: "#1d1a16"
  ink-soft: "#5a5248"
  accent: "#c8532b"
  accent-strong: "#a63f18"
  accent-light: "#e27a50"
  accent-wash: "#f1d3c2"
  olive: "#6b7a5e"
  olive-strong: "#4f5e44"
  on-ink-soft: "#b9afa0"
  error: "#a3200c"
  error-wash: "#fbe9e3"
typography:
  display:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(2.9rem, 1.4rem + 6vw, 5.6rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(2.4rem, 1.5rem + 3.8vw, 4.4rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 1.1rem + 0.7vw, 1.65rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(1rem, 0.96rem + 0.2vw, 1.125rem)"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "clamp(0.78rem, 0.74rem + 0.18vw, 0.875rem)"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0"
rounded:
  sm: "10px"
  md: "16px"
  lg: "22px"
  xl: "30px"
  pill: "999px"
  dot: "50%"
spacing:
  gutter: "clamp(1.25rem, 4vw, 3.5rem)"
  measure: "62ch"
  xs: "0.4rem"
  sm: "0.8rem"
  md: "1.4rem"
  lg: "2.4rem"
  section: "clamp(5.5rem, 10vw, 8.5rem)"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.bg}"
    typography: "{typography.title}"
    rounded: "{rounded.pill}"
    padding: "0.8rem 1.4rem"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.8rem 1.4rem"
  button-ghost-hover:
    backgroundColor: "{colors.sand}"
    textColor: "{colors.ink}"
  nav-pill:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.4rem"
  nav-cv:
    backgroundColor: "{colors.accent-strong}"
    textColor: "{colors.surface}"
    rounded: "{rounded.pill}"
    padding: "0.55rem 0.95rem"
  status-chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.4rem 0.95rem 0.4rem 0.75rem"
  chip:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.2rem 0.6rem"
  case-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
  case-card-bar:
    backgroundColor: "{colors.sand}"
    textColor: "{colors.ink-soft}"
    typography: "{typography.label}"
  field-input:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    rounded: "12px"
    padding: "0.7rem 0.85rem"
---

# Design System: Portafolio Luis Lezcano Tirado

## Overview

**Creative North Star: "Taller de capas"**

Luis builds interfaces in layers: structure, styles, components, screen. The site is that interface being assembled and pulled apart in front of the visitor. A warm cream floor holds rounded sheets that stack over each other as you scroll, and one persistent object carries the story: a Three.js browser window (orthographic) split into four plates labelled HTML, CSS, React and UI. Each section tells the window how to pose through `[data-stage]` slots. It sits assembled in the hero, explodes with layer tags in "Sobre mí", shows the active case's screen in "Casos", and paints a mini form in "Contacto". Sending the form flattens the plates into one that reads "Mensaje enviado".

The system is warm, soft-edged and quiet. Depth comes from stacked sheets with rounded top corners and long, low-contrast shadows, never from glass, neon or hard offsets. Terracotta is the single accent and appears as shapes and small marks. Text on terracotta always uses the stronger shade.

The previous direction, "Despacho" (tape-orange field, condensed uppercase type, zero radius, thermal labels and a cardboard box), is an explicit anti-reference. Do not bring any of it back.

**Key Characteristics:**
- Cream (`bg`) is the floor. Sections alternate cream, sand and ink, and each new section is a sheet laid over the previous one.
- Rounded everywhere: pills for buttons, chips and nav; `r-lg` for cards and panels; `r-xl` for sheet tops.
- Sentence-case grotesque display (Bricolage Grotesque), plain grotesque body (Archivo), and mono (JetBrains Mono) only for data.
- A colour portrait cut out over a terracotta arch is the human anchor in "Sobre mí".
- On large screens the cases are a pinned stack of cards replaced by scroll. Otherwise they are a plain list.
- Project icons (`ProjectMark`) are provisional authored material, meant to be replaced by real screenshots.

## Colors

A warm, low-saturation palette: cream and sand surfaces, brown-black ink, terracotta as the only accent, and olive held back for state.

### Primary
- **Terracotta** (`accent`): shapes with no text on them, such as the portrait arch, list bullets, the timeline's current dot, the Stack marquee separators and the chip dot.
- **Terracotta Strong** (`accent-strong`): terracotta that carries text or acts as a control. This covers the CV nav pill, the active case number, external links ("Código", live sites), focus outlines, the form's focus border, the caret and the timeline fill. Contrast is 5.5:1 on cream and 4.9:1 on sand.
- **Terracotta Light** (`accent-light`): the accent on ink grounds (Stack group names, footer hover, selection on ink).
- **Terracotta Wash** (`accent-wash`): text selection on light grounds and the 3px focus ring around inputs.

### Secondary
- **Olive** (`olive`): the availability dot in the hero status chip. Never a field.
- **Olive Strong** (`olive-strong`): success lines in the contact form log.

### Neutral
- **Cream** (`bg`): page floor, hero, Casos and Contacto. Also `theme-color`.
- **Surface** (`surface`): cards, nav pill, status chip, contact panel, layer tags.
- **Sand** (`sand`): alternate sheets ("Sobre mí", Trayectoria), card header bars, the active nav link, ghost-button hover.
- **Sand Deep** (`sand-deep`): scrollbar thumb and the darker sides of the 3D plates.
- **Ink** (`ink`): text, primary buttons, the Stack and footer grounds.
- **Ink Soft** (`ink-soft`): secondary text on cream and sand, labels, the disabled submit button.
- **On-Ink Soft** (`on-ink-soft`): secondary text on ink.
- **Lines**: `--line` (ink at 14%) for dividers and card borders; `--line-strong` (ink at 30%) for chip, input and ghost-button borders.
- **Error pair** (`error`, `error-wash`): invalid field border and wash, error messages and error log lines.

### Named Rules
**The One Accent Rule.** Terracotta is the only accent. If you need a second colour to signal something, use olive for state. Never add blue, purple or gradients.
**The Strong-For-Text Rule.** Plain `accent` never carries text. Text and controls in terracotta use `accent-strong` on light grounds and `accent-light` on ink.
**The Olive Is State Rule.** Olive only says "available" or "sent". It is never decoration.

## Typography

**Display Font:** Bricolage Grotesque (600, 700, 800; fallback system-ui, sans-serif)
**Body Font:** Archivo (400, 500, 700; fallback system-ui, sans-serif)
**Label/Mono Font:** JetBrains Mono (400, 600; fallback ui-monospace, monospace)

**Character:** A friendly, slightly quirky grotesque in sentence case for headings, a neutral readable body, and a mono that behaves like code annotations. Fonts load through the Astro Fonts API (fontsource) into `--font-display`, `--font-body` and `--font-label`. Display and body are preloaded in `BaseLayout`.

### Hierarchy
- **Display** (700, `--step-4`, line-height 1, -0.03em): the hero name only.
- **Headline** (700, `--step-3`): section titles (Casos, Trayectoria, Stack, Hablemos) and the "Sobre mí" statement, whose words light up with scroll.
- **Title** (700, `--step-1` to `--step-2`): role names, case card titles, company names, timeline years, the contact recipient line.
- **Body** (400, `--step-0`, line-height 1.6): summaries and prose. `--measure` is 62ch, case prose caps at 52ch.
- **Label** (`.label`, 600, `--step--1`, `ink-soft`): field captions such as Contexto, Rol, Qué hice.
- **Data** (`.data`, JetBrains Mono 400, `--step--1`, tabular slashed-zero numbers): card bars ("Caso 02 / 07"), dates, chips and the stack meta line.

### Named Rules
**The Mono-Is-Data Rule.** JetBrains Mono carries numbers, dates, codes and technology chips. Never prose, never headings.
**The Sentence-Case Rule.** Headings are sentence case with tight negative tracking. No uppercase display, no condensed faces.
**The Step Scale Rule.** Sizes come from `--step--1` to `--step-4`, not ad hoc values.

## Layout

An 82rem centred column inside a fluid gutter (`clamp(1.25rem, 4vw, 3.5rem)`). Section padding runs roughly `clamp(5.5rem, 10vw, 8.5rem)` on top and `clamp(4.5rem, 9vw, 7rem)` at the bottom. The hero is `min-height: 100svh`.

Section grounds in order: hero cream, "Sobre mí" sand, Casos cream, Trayectoria sand, Stack ink (`.on-ink`), Contacto cream, footer ink.

Grids:
- Hero: 7fr / 5fr (copy left, 3D window slot right).
- "Sobre mí": the statement, then the portrait (11-17rem) beside the text, plus a slot where the window explodes.
- Casos: 4fr / 8fr (title, index and window slot left; cards right).
- Trayectoria: 6fr / 5fr (one block per employer on the left, timeline on the right).
- Stack: 3-column grid of skill groups (2 at 900px, 1 at 560px), under a looping marquee.
- Contacto: 5fr / 7fr (channels left, form panel right).

Breakpoints: 900px (every two-column grid collapses, layer tags hide, cases become a list), 820px (nav links fold into a "Menú" sheet), 600px ("Sobre mí" portrait stacks), 560px (Stack becomes a single column). The pinned cases stack needs width >= 901px, height >= 600px and no reduced motion. The section is `100svh + (n - 1) * 70svh` tall, and `motion.ts` sets `--card-h` to the tallest card so every card shares one height. The next card waits at 108% and dimmed cards recede behind the active one.

## Elevation & Depth

Depth means sheets of paper on a workbench. There are three shadows, all long, soft and ink-tinted:
- `--shadow-sheet` (`0 -16px 36px -20px`, ink 30%): cast upward by each section sheet onto the one before it.
- `--shadow-card` (`0 1px 2px` + `0 18px 36px -22px`): case cards and the contact panel.
- `--shadow-float` (`0 2px 6px` + `0 20px 40px -20px`): the floating nav pill, the mobile menu sheet and the layer tags.

The 3D window is the one true depth object. Its plates cast a soft ground shadow that widens as they separate.

### Named Rules
**The Paper Rule.** A shadow only says "this sheet lies on top". Never coloured, never a hard offset, never a glow (the status-dot pulse is the single exception).

## Shapes

Rounded and soft. Sections are sheets with `r-xl` (30px) top corners. They overlap the previous section by the same amount (`margin-top: -30px`) and cast `--shadow-sheet`. Cards and panels use `r-lg` (22px). Their header bars are sand with matching top corners. Buttons, chips, the nav, the status chip and radio options are pills. Inputs use 12px and index rows use `r-sm`. The portrait arch is a pill-topped shape (`999px 999px r-lg r-lg`) in terracotta. Borders are 1px, using `--line` for dividers or `--line-strong` for controls.

## Components

### Buttons
- **Primary** (`.btn`): ink pill, cream text, display face 700 at about 1.05rem, padding `0.8rem 1.4rem`, optional arrow icon.
- **Ghost** (`.btn--ghost`): transparent pill with a `--line-strong` border and ink text. On hover it fills with sand.
- **Hover** (pointer devices only): the primary button shifts to `accent-strong` and the arrow nudges 3px. **Press:** `scale(0.97)` at 120ms.
- **Text links:** inherit colour, underlined with a 0.07em thickness and 0.22em offset. External links use `accent-strong`.

### Navigation
- A floating surface pill, centred, with a 1px line border and `--shadow-float`. On the left, an ink "LLT" pill mark plus the name. In the middle, text links: hover fills them with sand, and the current section (`aria-current`) stays sand. On the right, a terracotta-strong "CV" pill. At 820px the links fold into a "Menú" toggle that opens a clip-path sheet (`r-lg`) whose last row is a terracotta CV link.

### Status chip
- A surface pill with a 1px border holding a pulsing olive dot and "Abierto a oportunidades". The pulse stops with reduced motion.

### Chips
- `.chip`: mono 0.78rem, 1px `--line-strong` border, pill, no fill. Used for technologies, the "Sobre mí" quick facts and Stack items. On ink the border uses the cream line. Contact radio options use a larger proportional-type pill that fills ink when checked.

### Case cards
- Surface card, `r-lg`, 1px line border, `--shadow-card`. The header bar is sand with mono "Caso NN / NN" and the year. The body has a display title linking to the case page (with a view-transition name), the summary beside a `ProjectMark` icon (76px ink tile), a two-column field list (Contexto, Rol, Qué hice) and technology chips. The footer holds a mono stack line, the "Ver el caso" ink pill, and `accent-strong` links for code or live sites. When a card has live sites, the stack line hides so the links fit.
- When a card becomes active its body settles in layer by layer (a 420ms rise with a 50ms stagger). Cards behind take a sand veil (`--dim`).

### Case page
- The same card language at page scale. The header has the title and an 88px `ProjectMark`, then a field column (Contexto, Rol, Qué hice, Tecnologías) beside the prose. Prose subheadings are Title size in ink. Prose lists use terracotta dot bullets. A dashed note box comes next, then pill buttons ("Ver el código", "Ver {sitio}", "Todos los casos"), and a "Siguiente caso" link at the end.

### Trayectoria
- One block per employer. Each block has the company name in Title size with an optional `ink-soft` context line (for example "en mis ratos libres"), and roles with mono dates in `accent-strong`, a Title-size role name and terracotta-dot points. The timeline is a 2px rail that fills with `accent-strong` on scroll. Each stop has a cream dot with an ink ring, and the latest stop is terracotta with a ping.

### Stack
- An ink sheet with a looping marquee of technologies (separated by terracotta dots, paused on hover, static with reduced motion). Below it, skill groups with `accent-light` names and chips with cream borders.

### Contact
- Channel rows (email copy button, LinkedIn, GitHub, Instagram, CV) in a ruled list that fills with sand on hover. The form panel is a surface card with a sand bar and a "Para" label over the recipient's name in Title size, followed by radio pills (Una oportunidad, Un proyecto, Un saludo) and fields.
- **Fields:** cream fill, 1px `--line-strong` border, 12px radius. **Focus:** surface fill, `accent-strong` border and a 3px `accent-wash` ring. **Error:** `error` border, `error-wash` fill and a bold `error` message.
- **Log:** feedback prints as short lines with a dot, each rising in over 360ms. Info lines are `ink-soft`, success lines `olive-strong` and errors `error`. No toasts, no alerts.

### Portrait
- A colour cut-out photo (`luis-recorte.webp`) over a terracotta arch. On reveal the arch wipes up with a clip-path over 760ms, then the photo rises.

### 3D window (scene)
- A fixed WebGL canvas (`z-index: 5`, no pointer events) that fades in when ready (`html[data-scene="ready"]`). It has four extruded plates with rounded corners and textures painted on canvas: Estructura (wireframe), Estilos (palette and type), Componentes (button and card) and Pantalla (a live screen for hero, about, case, contact or sent). It reads its colours and fonts from the CSS tokens at start-up.
- Slots set the pose with `data-spread`, `data-ry`, `data-rx`, `data-size`, `data-screen`, `data-case`, `data-tags` and `data-hidden`. Hovering the window opens the plates a little more.
- **Layer tags:** DOM labels (surface pill, mono key in `accent-strong`) that follow each plate's edge while the window is exploded. They hide below 900px.
- **Fallback:** an SVG poster in the hero slot that fades out when the scene is ready. Without WebGL (`html.no-webgl`) the other slots collapse and only the poster remains.

### ProjectMark
- An ink rounded tile (120 grid, `rx` 30) with a cream line glyph: cart, quiz, lock, chart, neural, atom or shop. The glyph paths live in `src/data/marks.ts` and are shared with the scene's canvas. They are provisional art.

## Motion

- `--ease-out` `cubic-bezier(0.23, 1, 0.32, 1)` for all UI. `--ease-in-out` is reserved for the scene. No ease-in on UI.
- `--dur-press` 120ms (`scale(0.97)`), `--dur-ui` 200ms (colour and background), `--dur-reveal` 560ms. Reveals (`[data-reveal]`) rise 18px with a 60ms stagger via `--i`.
- Lenis smooth scroll drives GSAP ScrollTrigger. Anchor links scroll with an ease-out quart over 1.3s.
- Native view transitions between pages run for 260ms, and case titles morph from card to page.
- **Reduced motion:** content shows immediately, Lenis is off, the marquee and pulses stop, cases become a list and the scene jumps straight to each pose.

## Do's and Don'ts

### Do:
- **Do** keep cream as the floor and alternate sand and ink sheets, each one overlapping the previous with rounded top corners.
- **Do** use `accent-strong` for any terracotta that carries text or acts as a control, and plain `accent` only for shapes.
- **Do** use Bricolage Grotesque in sentence case for headings and JetBrains Mono only for data and chips.
- **Do** gate hover effects behind `(hover: hover) and (pointer: fine)` and give every press `scale(0.97)` at 120ms.
- **Do** let sections drive the 3D window through slot attributes rather than hard-coding positions in `scene.ts`.
- **Do** keep content readable without WebGL, without JavaScript (hidden states only under `.js`) and with reduced motion.
- **Do** print form feedback as short log lines, not toasts or alerts.

### Don't:
- **Don't** use dark-mode neon, glass cards, gradient text or a terminal aesthetic.
- **Don't** bring back anything from "Despacho": tape-orange fields, condensed uppercase type, zero radius, thick ink borders, barcodes or thermal-print steps.
- **Don't** add a second accent colour or use olive as decoration.
- **Don't** use hard offset shadows or coloured glows.
- **Don't** set prose or headings in the mono face.
- **Don't** treat the provisional `ProjectMark` icons and covers as final art.
