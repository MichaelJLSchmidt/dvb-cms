# Art direction v3 «Bernstein»

Replaces v2 «Neuer Morgen» (rejected 2026-12-16). Visual page: `index.html` (published as a Claude artifact). Code: `apps/web/src/styles/tokens.css` and `apps/web/src/components/`.

## Idea

**Bernstein** (amber): warm light, held with precision. The orange of the unchanged logo becomes a light source, a slowly moving amber glow, on warm paper with a lot of air. Everything around it is exact: hairlines, line drawings drawn in code, mono labels, numbers. *Bern* sits in the name only, as quiet pride, not as a motif.

It tells the WHY, «People. Passion. Digital value for a new tomorrow.»: the glow is passion and the new tomorrow, the precision is Swiss engineering and stability, the live pulse (moving drawings, ticking Bern clock) is «am Puls der Zeit».

## Reference: identia.com, what we took and what we did not

First analysed from page text and the builder's case study, then studied live in Chrome on 16 Dec 2026 (Webflow, GSAP + ScrollTrigger, Lenis smooth scroll, Lottie; fonts Saans and Geist Mono; light background #f1eeee, dark #000).

| Taken over (design language) | Made our own for DV Bern |
|---|---|
| Light, airy pages with warm orange/amber gradients; a WebGL gradient that drifts behind the closing call to action | One amber glow per page (hero or closing CTA), WebGL with CSS fallback, leaning towards the pointer |
| Background shifts light → dark → light while scrolling | `[data-zone="dark"]` sections turn the whole page dark (registered CSS colour properties, 550 ms) |
| Two-beat headlines: «Use cases. Where resolved identity changes the decision.» | «Thema. Aussage.»: first beat muted, second in ink, written by editors as two sentences |
| Proof strip of four figures, logo row of customers | 49 years, 200+ people, ISO 27001, 3 areas; real public-sector customers named on dvbern.ch |
| Three capability cards, numbered «who we serve» list with line illustrations animated in code | Three areas (Consulting, Software, IT-Services) and five sectors, with our own five line drawings |
| FAQ, closing CTA with eyebrow and two buttons, dense footer | Same structure; footer with live Bern clock and certifications |
| Hero card: a photo split into facets (video), mono tags with a pointed end | The amber light split by drifting seams drawn in code; tags such as «Bern», «ISO 27001» set in the CMS |
| Pinned identity graph that builds in four steps (Lottie) | `dv-story`: our own network of terms per step around an amber core, in SVG |

Not taken: Identia's logo, images, videos, copy, code, colour values and fonts. The hexagon appears only once, as the core of the scroll story.

## Colour

| Token | Value | Use |
|---|---|---|
| `--paper` | `#F7F5F0` | page background (warm white) |
| `--paper-2` | `#EFECE5` | cards |
| `--stone` | `#E0DBD1` | hairlines |
| `--ink-900` | `#0F1B24` | text, filled buttons (16:1 on paper) |
| `--slate` | `#5E6872` | muted text, first headline beat (5.2:1) |
| `--night` / `--night-2` | `#0C161E` / `#15232D` | dark sections, footer |
| `--amber-100…500` | `#FFEBCF` `#FFD49A` `#FFBC5C` `#FF9A1F` | glow, dots, hover fills, drawing accents |
| `--ember` | `#F2622E` | core of the glow only |
| `--amber-ink` | `#A84A00` | amber as text on paper (5.3:1, AA) |
| `--logo-orange` / `--logo-ink` | `#FFA100` / `#031E2F` | logo only, unchanged |

Rules: amber is light, not paint. It appears as the glow, as small dots and as the one moving part of a drawing; never as large flat areas or as text on paper (use `--amber-ink`). Theme tokens (`--bg --ink --soft --line --card --accent`) swap in dark zones; components only use theme tokens.

## Type

- **Hanken Grotesk** (variable 100–900, SIL OFL): everything. Headlines weight 500, tight tracking (−0.035 to −0.045 em). Text 400, 17 px / 1.6.
- **JetBrains Mono** (SIL OFL): small labels only (eyebrows, figures' captions, facts, clock), uppercase, +0.06 to 0.08 em.
- Scale (desktop): hero 116 px · H2 60 px · H3 21–26 px · lead 21 px · body 17 px · label 12.5 px. Fluid with `clamp()`.
- **Office (Windows + Mac):** both fonts are free (OFL) and can be rolled out to all devices via Intune/Jamf; templates then use Hanken Grotesk for titles and text. Fallback where not installed: Aptos (titles and text) and Consolas (labels).

## Layout

- Content width 1280 px, gutters `max(5vw, 20px)`, section spacing `clamp(88px, 11vw, 168px)`. Lots of air; one idea per section.
- Section opening: mono label with an amber dot → two-beat H2 on the left → lead on the right.
- Hairlines (1 px) instead of boxes where possible; cards are `--card` with a 1 px inset line, radius 16 px (large panels 28 px).
- Buttons: pill, 48 px. Filled ink for the main action, hairline outline for the second. Hover: the amber dot grows into the fill.
- At most one dark section between light ones; the footer is always dark.

## Motion

Measured on identia.com (live, 16 Dec 2026) and rebuilt with CSS and a few lines of plain JS. Calm, from the first second.

| What | How |
|---|---|
| Reveal | Fade in and rise 14 px, 900 ms `cubic-bezier(.33,1,.68,1)`; elements arriving together follow 120 ms apart. |
| Light ↔ dark | When a dark section reaches mid-screen, the theme colours (registered custom properties) cross-fade over 550 ms ease-in-out. |
| Link and button hover | Letters roll up one after another: a copy sits one line below (text shadow), 600 ms `cubic-bezier(.65,.05,0,1)`, 18 ms per letter. |
| Hero | A card full of amber light (WebGL, drifting, follows the pointer). Paper-white seams grow outward from one junction, ring by ring, then mono tags appear in the facets; the junctions keep drifting. The headline rises word by word. |
| Hero on scroll | The card eases back (scale 0.94, rounder corners) as it leaves, via a CSS scroll-driven animation. |
| Scroll story (`dv-story`) | Dark, pinned while it scrolls past. A network grows around an amber hexagon core, one step per screen; the current step burns amber, earlier ones turn white; the step bar fills with the scroll. The core pulses. |
| Between pages | One plain cross-fade (380 ms, cross-document view transitions, CSS only). The header and the hero card stay in place; the amber light carries on from page to page (one clock per visit, and the new page starts from a small picture of the old light). The hero entrance plays on the first page of a visit only; after that pages arrive composed, and what is already on screen is not revealed again. Browsers without view transitions simply change pages. |
| Scrolling | The wheel glides (Lenis, `lerp` 0.1); touch stays native; anchors glide below the header. |
| Details | Line drawings draw themselves, then loop slowly; figures count up once; the footer clock ticks in Bern time. |

Everything is visible without JavaScript and stops under `prefers-reduced-motion`. One small library: identia uses GSAP, Lenis and Lottie; we use only Lenis (MIT, ~4 KB gzip) for the gliding wheel scroll, and get the rest with CSS transitions, one scroll listener and SVG.

## Line drawings

Five drawings, all 240 × 160, 1.25 px strokes in the muted colour with one amber moving part:

| Kind | Stands for | Used for |
|---|---|---|
| `rings` | advice that grows outwards | Digital Consulting, education |
| `bars` | lines of code | Software, companies |
| `nodes` | infrastructure, networks | IT-Services, cantons and municipalities |
| `wave` | the pulse | AI feature, social insurance |
| `steps` | building up | construction and procurement |

## Voice

Short, concrete, calm. Two-beat headlines. «Sie» for customers, «du» on career pages (as on dvbern.ch today). No superlatives, no buzzwords; numbers and names instead.

## Do / don't

- Do: one glow per page · real figures and customers · one amber accent per drawing · generous spacing.
- Don't: orange text or orange areas · more than one dark section in a row · photos with orange filters · stock illustrations · the «V» as a graphic element (rejected in v1) · Bern landmarks as motifs (rejected in v1).
