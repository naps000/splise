# Splise brand guidelines (v1.1)

Splise (pronounced “splice”) is an anonymous, global AI implementation firm. We join AI to the tools a company already runs, one manual process at a time, and keep a person on the step that matters.

The full guidelines are a slide deck: the source is in `guidelines-deck/project/`. The colour, type and logo values are also in `tokens.json`, so the website and other code can read them.

## The idea

Two pieces, joined so they hold. The mark is a solid square cut by an S-shaped seam into two identical pieces, one rotated 180° into the other. It is square enough for an app icon, and the S is for Splise.

**Personality:** precise, calm, trustworthy, plain-spoken, quietly capable. Never a hype AI startup.

## Logo

| File | Use |
| --- | --- |
| `logo/lockup-horizontal.svg` | Primary logo, on light |
| `logo/lockup-horizontal-reverse.svg` | On Midnight |
| `logo/lockup-horizontal-mono*.svg` | One colour: print, stamps, on Cobalt |
| `logo/lockup-stacked*.svg` | Square-ish spaces |
| `logo/mark*.svg` | The mark alone, at 32 px and above |
| `logo/mark-small*.svg` | Below 32 px: the seam opens from 3 to 4.2 units |
| `logo/app-icon.svg`, `logo/favicon.svg` | App icon and browser tab |
| `logo/png/` | PNG exports, including `favicon-32.png`, `apple-touch-icon.png` (180) and `app-icon.png` (1024) |

- **Construction:** a 40 × 40 square, with the seam 3 units wide. The S runs on three lines 10 units apart, through two 5-unit curves.
- **Wordmark:** “splise” in lowercase Schibsted Grotesk SemiBold at −2% tracking, outlined. In the lockup, the mark is as tall as the l and sits on the baseline.
- **Clear space:** a quarter of the mark’s width on every side.
- **Minimum size:** the lockup at 120 px / 30 mm, the mark at 32 px / 8 mm. Below that, use the small mark.
- **Never:**
  - stretch, recolour, rotate or outline it;
  - add shadows or effects;
  - swap the two pieces’ colours;
  - retype the wordmark;
  - put it on a low-contrast background.

## Colour

| Name | Hex | Role |
| --- | --- | --- |
| Midnight | `#0B1A2E` | Primary: text, dark grounds, the upper piece |
| Cobalt | `#3D6BFF` | Accent: the lower piece, highlights, large shapes |
| Cobalt Deep | `#2F5BEB` | Links, buttons, small cobalt text |
| Cobalt Light | `#8FA9FF` | Cobalt text on Midnight |
| Ice | `#F3F5F8` | Main light ground |
| Fog | `#E3E8EF` | Panels and quiet sections |
| Slate | `#4A5568` | Secondary text on light |
| Steel | `#9AA6B8` | Secondary text on Midnight |

- **Proportion:** about 60% Ice, 25% Midnight, 10% Fog and 5% Cobalt, with one accent per view.
- **Cobalt on Ice is 4.1:1.** Use it for large text (32 px and up), shapes and the mark only.
- **Approve `#178A55` and Flag `#9A6412`** are product status colours. Always pair them with a word.

## Type

- **Schibsted Grotesk:** for headlines and text, at 400, 500 and 600.
- **JetBrains Mono:** for data only, such as PO numbers, quantities and field values.
- **Rules:**
  - Sentence case everywhere.
  - Tighten tracking on display sizes only.
  - No italic accent words in headlines and no all-caps labels.

## Visual language

- **Imagery:** show the real work, rebuilt: orders, emails, delivery notes, WhatsApp threads. Use documentary photos of yards and sites. No stock handshakes, AI people, robots, brains, sparkles or glowing networks.
- **Icons:** as few as possible, simple 2 px line icons. Name the client’s real tools instead.
- **The seam:** one cobalt S-curve or line where two things join, used once per layout.
- **Motion:** one moment, then stillness. The two pieces slide together on load; after that, nothing moves unless the user acts.

## Voice

Concrete, calm, honest. Say what happens, then stop.

- **We say:** “A person approves anything that moves money.”
- **We don’t say:** “Unleash the power of AI.”
- Examples are labelled as examples, and results are measured before they are claimed.

**Recommended tagline:** *AI, spliced into the work you already do.* Short form: *Your tools, joined.*

## Regenerating the logo

`tools/mark_c.py` holds the mark geometry. `tools/make_brand_c.py <SchibstedGrotesk-600.woff2> logo/` rebuilds every logo SVG with the wordmark outlined. It needs `fonttools`, `uharfbuzz` and `shapely`. `tools/make_figs.py` builds the construction, clear-space and misuse figures.

## History

An earlier identity (cream and copper, serif wordmark, a “weld” mark) was retired on 2026-11-28 because it matched the most common AI-generated look of 2026. Its files have been removed from the repo. Everything in `brand/` now is the current identity; don’t reintroduce cream, copper or the old mark.
