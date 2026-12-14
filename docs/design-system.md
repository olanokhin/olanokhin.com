# Design system: olanokhin.com

One small system for every page. Tokens live in `src/styles/global.css`, components in
`src/styles/site.css`. Pages use tokens and component classes only: no raw hex colours,
pixel font sizes, inline styles or one-off spacing.

## Principles

1. **Quiet structure, loud evidence.** Surfaces, lines and labels stay calm; numbers,
   results and the call to action carry the colour.
2. **Inter for reading, mono for labelling.** Every sentence a visitor reads is set in Inter.
   JetBrains Mono is only for short labels: the `// section` line, chips, nav, dates.
3. **Two colours, two jobs.** Blue is the brand and the structure; amber is the action.
4. **Cool ground, neutral text.** The background and cards are cooled slightly toward the
   accent's hue (about 220°, low saturation), so the page reads calm and solid rather than
   warm. Text greys have no hue at all.
5. **Surfaces are opaque.** Any fill behind text, including hover, open and highlighted
   states, is a solid colour: tints are the accent mixed into `--surface`, never a
   transparent overlay that lets the background grid show through. Dark blue tints sit at
   OKLCH hue 270, slightly more violet than the accent (262), because a dark tint of the
   accent's own hue reads greenish.
6. **Hierarchy by size steps, not by bold alone.** A title is at least one step above its text.

## Colour

| Token | Value | Use |
|---|---|---|
| `--bg` | `#08090c` | page background, cooled toward the accent |
| `--surface` | `#101216` | cards, metrics, buttons, cooled toward the accent |
| `--surface-tint` | `#141720` (OKLCH .205 .019 270) | hover and open cards, `.cta-box`, loop fill |
| `--line` | white 7% | card borders, dividers, background grid |
| `--line-strong` | white 13% | button borders, row dividers, photos |
| `--text-strong` | `#f2f2f2` | headings |
| `--text` | `#e6e6e6` | emphasis, list items, values |
| `--text-body` | `#bdbdbd` | running text |
| `--text-muted` | `#8c8c8c` | meta, captions, labels |
| `--accent` | `#4f8cff` | brand blue: links, numbers, labels, focus, active nav |
| `--accent-soft` / `--accent-strong` | `#171b29` / `#1b2135` (OKLCH hue 270) | chip and primary-button fill, its hover |
| `--accent-line` | blue 28% | tinted borders |
| `--cta` | `#ffb03b` | amber: the call to action and key items |
| `--cta-ink` | `#1a1203` | text on amber |
| `--cta-soft` | amber 7% mixed into surface | `.chip-cta` fill |

**Blue and amber are complementary** (hues about 219° and 36°, roughly 180° apart), so
amber stands out on a blue page. Keep it that way:

- amber appears at most **once per screen** as a filled element (the main booking button:
  "Book a free 15-minute call" on `/` and `/services`);
- amber as a thin mark (`.pr-proof` border, `.is-key` check, `.chip-cta`) is for evidence
  and key deliverables only;
- everything else that needs colour is blue.

All text tokens pass WCAG AA on `--bg`: `--text-strong` 17.8:1, `--text-body` 10.6:1,
`--text-muted` 5.9:1, accent 6.2:1.

## Type

Families: `--font-sans` Inter (everything readable), `--font-mono` JetBrains Mono (labels),
`--font-logo` Syne (logo only).

| Token | Size | Role | Typical class |
|---|---|---|---|
| `--fs-display` | 37–54px fluid | page title | `.page-title`, `h1` |
| `--fs-2xl` | 30–44px fluid | home hero offer | `.hero-offer` |
| `--fs-xl` | 26px | section heading, step title, metric number | `.cta-box h2`, `.flow-title`, `.metric-num` |
| `--fs-lg` | 20px | block title | `.pr-title`, `.h-block` |
| `--fs-md` | 17px | card title, lead paragraph | `.card-title`, `.lead` |
| `--fs-base` | 15px | running text, list items | body, `.card-text`, `.list` |
| `--fs-sm` | 13px | meta, captions, buttons | `.card-meta`, `.btn` |
| `--fs-label` | 11px | mono labels, chips, nav | `.label`, `.chip` |

Line height: `--lh-tight` 1.1 for display, `--lh-snug` 1.35 for titles, `--lh-body` 1.65
for text. Running text is capped at `--measure` (62ch).

Weights: 400 text, 500 buttons and quiet emphasis, 600 strong emphasis, 700 titles,
800 display titles.

## Space

4px base: `--sp-1` 4 · `--sp-2` 8 · `--sp-3` 12 · `--sp-4` 16 · `--sp-5` 24 · `--sp-6` 32 ·
`--sp-7` 48 · `--sp-8` 64 · `--sp-9` 96.

- inside a component: `--sp-1` to `--sp-4`
- card padding: `--sp-5` (`--sp-4` on phones)
- gap between cards: `--sp-3`
- between a heading block and content: `--sp-6`
- between sections: `--sp-9`

## Shape, depth, motion

- Radius: `--r-sm` 6px for buttons and small controls, `--r-md` 10px for cards, images and
  panels, `--r-pill` for chips, status and loop nodes.
- Shadow: `--shadow-lift` for photos only, `--shadow-cta` for the amber button only.
- Motion: `--t` (0.2s) for hover colour changes. One entrance animation, on the page hero.
  The loop diagram's travelling dot is the only ambient motion. Everything stops under
  `prefers-reduced-motion`.

## Favicon

- The mark: two Syne ExtraBold "A"s for Alex Anokhin that share one leg, the first white
  (`--text-strong`), the second blue (`--accent`), as in the nav logo. It sits on `--bg`.
- Browser tab: a rounded tile (radius 7 of 32) with a hairline `#262b3b` edge, so it stays
  visible on dark tab bars. Home-screen icons (iOS, Android) are a full square, because the
  system rounds the corners itself.
- No other letters, words or pictures: at 16px only the two letters stay readable.
- All files in `public/favicon_io/` and `public/favicon.ico` come from `scripts/favicon.mjs`.
  To change the mark, edit the script and run `node scripts/favicon.mjs`; don't edit the
  PNGs by hand.

## Components

| Component | Class | Variants and notes |
|---|---|---|
| Section label | `.label` (also `.section-label`) | mono, muted, with a rule to the right |
| Eyebrow | `.eyebrow` | the label in blue, above a page title |
| Lead | `.lead` (also `.page-lead`, `.subtitle`) | paragraph under a title |
| Button | `.btn` | `.btn-primary` blue, `.btn-cta` amber (one per screen), `.btn-sm` |
| Chip | `.chip` | default blue, `.chip-quiet` neutral, `.chip-cta` amber |
| Card | `.card` + `.card-title`, `.card-text`, `.card-meta`, `.card-head` | `a.card` gets the hover state |
| List | `.list` arrows for facts, `.list-check` checks for deliverables | `.is-key` marks the one key item |
| Metrics | `.metrics` > `.metric` > `.metric-num`, `.metric-label` | three numbers in a strip |
| Key-value grid | `.terms-grid` > `.term` > `.term-k`, `.term-v` | |
| Status | `.status` + `.status-dot` | availability only |
| Call to action | `.cta-box` | closes a page |
| Process rail | `.flow` > `.flow-step` | numbered steps on a line (How I work) |
| Loop | `components/Loop.astro` | four-step cycle; the fourth node is the result |
| Principle row | `.pr-row` > `.pr-title`, `.pr-body`, `.pr-lead`, `.pr-detail`, `.pr-proof` | |
| Highlight | `.hl` | an accent number inside running text |
| Price list | `.service-columns` + `.service-list` > `.service-row` > `.service-name`, `.service-delivery` (`.service-outcome`), `.service-price` | three columns: name and format, result and detail, price and button; hairline rows, no cards |
| Case | `.case-card` > `.case-tag`, `.case-title`, `.case-row`, `.case-result` | in `.grid-2`; the result line is the evidence, in accent |

Older page classes (`.svc-card`, `.case-card`, `.tl-card`, `.r-card`, `.edu-card`, `.w-card`,
`.mode-card`, `.hack-item`, `.tl-tag`, `.r-card-tag`, `.role`, `.pill` and their title and
text parts) are grouped with these components in `site.css`, so they share one look. New
markup should use the component classes above.

## Do and don't

| Do | Don't |
|---|---|
| Set running text in Inter at `--fs-base` | Set paragraphs in mono or below 15px |
| Put a title at least one step above its text | Make a title the same size as its text, only bolder |
| Use amber for the one main action | Use amber for decoration or a second button |
| Use `--sp-*` for every margin, padding and gap | Use one-off values like 9px or 22px |
| Add a token when a value is truly new | Write a hex value or `style=""` in a page |
| Use the opaque tint tokens behind text | Use a transparent `rgba()` fill behind text |
| Keep text greys hue-free | Tint text greys, or warm the background |
