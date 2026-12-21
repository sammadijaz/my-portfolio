# Design

The visual style of sammadijaz.me. Component names below refer to files in `src/`.

## Idea

An exhibition poster, not a dashboard. One very large line of type sits on a rule that runs the full width of the screen. A quiet statement answers it from the opposite side. Everything else is paper, ink and a little gold.

## Color

| Token | Value | Use |
|---|---|---|
| paper | `#e5e5e0` | Page background |
| ink | `#000000` | Text, rules, dark sections, buttons |
| white | `#ffffff` | Text on ink, buttons on ink |
| gold | `#cfa355` | One accent at a time: a key word, a hover, a divider, an input in focus |

- Soften text by lowering ink or white to 60%, never by adding a gray.
- On paper, gold is for shapes, hovers and very large words. It is too light for small text there. On ink it can be text.
- Paper and ink alternate from section to section. An ink section that meets paper gets a 2rem corner radius on that edge.
- There is one theme. Pages do not switch for dark mode.

## Type

One family: Amiamie, in Regular 400, Light 300 and Light Italic. The files are in `public/fonts`.

| Role | Style |
|---|---|
| Title | Regular, uppercase, 45px on phones to 128px on desktop, line height under 1 |
| Eyebrow | Light, uppercase, 14px, `0.5rem` letter spacing |
| Statement | Light, uppercase, 24 to 32px, right aligned |
| Large phrase | Light, 42 to 100px, centered, with one word in Regular, one in Italic and one in gold |
| Heading | Light, 36 to 48px |
| Body | Light, 20 to 30px, relaxed line height, 60% opacity on ink |
| Label and tag | Light, uppercase, 12 to 14px, `0.1em` letter spacing |

Regular already looks bold next to Light. That contrast does the work, so heavier weights stay out.

## Layout

- Side margins are 2.5rem at every size. Titles start at 1.75rem, so their thick strokes line up with the text optically.
- Titles and content sit left, statements sit right. Center only large phrases and buttons.
- Major sections fill the screen.
- Lists are full-width rows divided by rules: 2px ink on paper, 1px white at 30% on ink. Numbers are written `01`, `02`.

## Pieces

**Section header.** Eyebrow, title, 2px rule, statement. It opens every page and major section. The title nearly touches the rule. (`SectionHeader.jsx`)

**Row.** Name and arrow above a rule, small uppercase details below it. On hover, an ink panel wipes up from the bottom and the text turns white. (`Works.jsx`)

**Button.** A square-cornered block in the opposite color, with generous padding, spaced uppercase text and an optional icon. It turns gold on hover. Use one per section. (`Cta.jsx`)

**Marquee.** A band of large light words with a small symbol between them. Scrolling speeds it up and sets its direction. Use one or two per page. (`Marquee.jsx`)

**Field.** Label above, 2px underline, no box. The underline turns gold in focus. (`ContactFormPage.jsx`)

**Card.** 1rem corners, a photograph behind a screenshot, text over a fade to ink. Only for projects with pictures. (`ProjectCard.jsx`)

**Menu.** A black circle at the top right, 56px on phones and 80px on desktop. It hides when scrolling down and opens an ink panel with title-sized links. (`Navbar.jsx`)

## Motion

Things rise into place and settle. Nothing bounces for attention.

| Moment | Motion |
|---|---|
| Header arrives | Up from below over 1s, `circ.out`, title 0.2s after the block |
| Lines of text | Up 100px, 0.3s apart, `back.out` |
| Images | Revealed upward with a clip over 2s, `power4.out` |
| Hover | 0.15 to 0.3s |

Animate `transform`, `opacity` and `clip-path` only. When the visitor asks for reduced motion, show the finished state.

## Speed

The style depends on type, so type has to arrive first.

- The title is readable before any 3D, photo or animation loads. There is no loading screen.
- The first load, without 3D, stays under 250 KB. 3D loads afterwards and stays under 1 MB.
- Fonts are subset WOFF2, at most three files, with the title's font preloaded.
- Images are WebP at the size they are shown, with width and height set, and load lazily below the first screen.
- Icons are inline SVG. Nothing is fetched from an icon or font service.
- 3D and marquees stop when they leave the screen.

## Access

- Every control is a real button or link with a visible gold focus outline.
- Text meets 4.5:1 contrast. That means 60% opacity or more for ink on paper and white on ink.
- Decoration is hidden from screen readers. A row or card without a destination is not a link and has no arrow.

## Voice

Short and confident, first person, with a wink in the eyebrow: "404 No Bugs Found". Headings are one or two words. Anything a visitor must act on is said plainly.
