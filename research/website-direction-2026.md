# Splise website direction, late 2026

> **Update, 2026-11-28:** after this research the brand moved off cream and copper. The current identity is the spliced-square mark in Midnight `#0B1A2E` and Cobalt `#3D6BFF` on Ice `#F3F5F8`, set in Schibsted Grotesk (see `brand/BRAND.md`). Section 0 explains why the old palette was dropped. The anti-slop checklist, motion, imagery, three.js and stack guidance below still apply. Where they mention copper, read it as cobalt; where they mention the weld, read it as the S seam.

Research date: 2026-11-28. Sources are mostly GitHub repos and the sites and articles they link to. Package versions were read from the npm registry on this date. GitHub repos were checked by fetching their raw README (HTTP 200). Anything I could not confirm is marked **[unverified]**.

---

## 0. Read this first: the brand sits on the #1 "AI default" of 2026

Anthropic's own `frontend-design` skill (anthropics/skills, `skills/frontend-design/SKILL.md`) lists the looks that "AI-generated design right now clusters around". **Cluster #1** is, word for word:

> "a warm cream background (near #F4F1EA) with a high-contrast serif display and a terracotta or warm-clay accent (often near #D97757 — Anthropic's own Claude-interaction accent, so on a user's brief it reads as a tell)"

Splise's palette is paper **#F3EFE6**, a serif display (Fraunces) and copper **#BF5E38**. Measured against that cluster:
- **The ground is the same color.** #F3EFE6 and #F4F1EA are both hue 42°, at lightness 0.93 vs 0.94 and saturation 0.35 vs 0.31. Nobody will see a difference.
- **The accent is close.** #BF5E38 is hue 17° and #D97757 is hue 15°. Splise's copper is darker and less saturated, but it is the same color family.
- **Other repos flag the same look.**
  - `claudiusararu/unslop-ui-skill` (TELLS.md) lists cream `#faf8f4`–`#f5f1ea` as "now a tell of its own".
  - Impeccable's README says the "tasteful default" a model builds without guidance is "cream page, thin serif, italic accent, pill buttons".
  - `avivgerz-hue/unslop` even ships the look as a ready-made preset called `anthropic-warm-editorial`.

**This doesn't mean drop the brand. It means the palette alone can't carry it.** A visitor who has seen 200 Claude-built landing pages will match "cream + serif + clay" to "made with AI" in half a second. The brand has to win on things a template can't copy:

1. **Copper as a metal, not a color.**
   - Use copper only at the seam or weld: thin lines, joints, a foil-like highlight and the "heat" of a join.
   - Never use it for big flat fills or wash backgrounds, and never for every link and icon.
   - As a target, copper should cover under 2% of any screen's pixels.
2. **Lean on espresso #241F1C.** Use full dark sections, not a dark mode toggle, so the page is not cream from top to bottom. A paper → espresso → paper rhythm already breaks the cluster.
3. **Give the paper real material.**
   - Use a fibre or tooth texture at very low contrast.
   - Optionally move the ground a step greyer or cooler, for example toward #EFEDE7 or #F1EFEA, to get off the exact #F4F1EA point. This is worth testing in the brand deck.
   - Either way, the texture and the dark sections matter more than the hex value.
4. **Avoid the typographic chrome that marks the cluster.**
   - No italic accent word in headlines.
   - No tracked ALL-CAPS eyebrows.
   - No mono micro-labels.
   - No "A · B · C" meta strings.
   - No "→" glued to buttons.
5. **Show the subject's world.** That means ERP screens, order confirmations, WhatsApp threads with a supplier, delivery notes, yards, pallets and rebar. The `frontend-design` skill's core principle is: "The subject's industry, subject matter, materials, and vernacular are where distinctive visual choices come from."

### Contrast facts for the deck (WCAG 2.x, computed)

| Pair | Ratio | Verdict |
|---|---|---|
| Ink #1C1916 on paper #F3EFE6 | 15.25 | Body text, all sizes |
| Copper #BF5E38 on paper | **3.76** | Large text (≥24px, or ≥18.66px bold), rules and icons only. **Not body text.** |
| Copper-small #8C4124 on paper | 6.32 | Small copper text and links. AA pass. |
| Paper on copper (paper text on a copper button) | **3.76** | Fails AA for normal-size labels. Make primary buttons ink, or use copper with ink text (4.06, borderline). |
| #E4B08A on espresso #241F1C | 8.45 | Copper-on-dark text. Good. |
| Paper on espresso | 14.21 | Body on dark. Good. |
| Copper #BF5E38 on espresso | 3.78 | Lines and large text only. |

---

## 1. TL;DR rules (15)

1. **Spend boldness in one place: the seam.**
   - One memorable thing per page: the weld or splice moment.
   - Everything else stays quiet: ink on paper, generous measure, no decoration that doesn't carry information.
   - This follows the "Restraint" section of Anthropic's frontend-design skill.
2. **Copper is reserved for joins.**
   - Use it for the seam in the mark, the line that connects two systems in a diagram, and a focus ring.
   - Don't use it for whole buttons, card fills, gradient washes or every link.
3. **No template page anatomy.**
   - Avoid this order: centered hero → logo bar → 3 icon cards → "How it works" in 3 numbered steps → stat band → 3 testimonials → 3-tier pricing → FAQ → CTA band that repeats the hero → 4-column footer.
   - The sequence itself is the fingerprint (TELLS.md §4; antislop R-05).
4. **Asymmetric, left-aligned, editorial grid.**
   - 12 columns, with the headline on roughly 7 of them.
   - Prose at a 60–72ch measure. A width system: full-bleed media, about a 1200px grid, about a 680px prose column.
   - Never one `max-w-7xl` box for everything.
5. **Type has two jobs.**
   - Fraunces: display only. Tune the `opsz` axis to size, keep `SOFT` and `WONK` low or zero (no wonky "trendy" glyphs), and use real weight contrast.
   - IBM Plex Sans: everything else. That includes labels, captions and nav, which should be a step smaller, in sentence case and untracked (Hallmark Floor #9).
   - IBM Plex Mono only for real data such as an order number, SKU or EDI line, never as decoration.
6. **Words that a COO in Tilburg would say out loud.**
   - Banned: unleash, empower, supercharge, seamless, revolutionize, AI-powered, next-gen, "in today's fast-paced world", and "Not just X, it's Y".
   - Write about specific outcomes, such as "Orders from email land in Exact as drafts. Your planner approves."
7. **No invented proof.**
   - No fake logos, testimonials, avatars or metrics, and no "Trusted by 500+ companies".
   - Anonymous is fine. Write anonymized but real cases, like "120-person building-materials wholesaler, 3 branches: 1,900 email orders/month, now 82% auto-drafted".
   - Rules: antislop R-17/R-18/R-36/R-38, Hallmark Floor #8.
8. **Show the real thing, not an illustration of "AI".**
   - Real UI fragments rebuilt in HTML: an email becoming an ERP order line, a WhatsApp message becoming a stock check.
   - Diagrams of the actual mechanism.
   - Documentary photos of the client's world.
   - Banned: robots, brains, sparkles, glowing orbs, chrome blobs, isometric mockups on gradients and AI-generated people.
9. **Motion: one orchestrated moment, then stillness.**
   - Use a single hero sequence of about 1.2–1.6s (the seam welding).
   - Don't fade-and-slide-up every section or lift every card on hover.
   - Motion that answers a user action is welcome. Use ease-out for enters, 150–300ms in the UI, and only `transform` and `opacity`.
   - Every animation needs a `prefers-reduced-motion` fallback.
10. **Native scroll.**
    - No scroll-jacking. Lenis is optional and on balance not worth it for a calm B2B brand.
    - For progress effects use CSS scroll-driven animations (Baseline since Firefox 159, Oct 2026), wrapped in `@supports (animation-timeline: view())`.
11. **WebGL is a garnish, never the content.**
    - At most one canvas per page, loaded after LCP.
    - Show a static poster frame for reduced-motion users, Save-Data, low GPU tiers and phones as needed.
    - Pause the canvas off-screen. Never put text inside the canvas.
12. **Surfaces: borders and tone over shadows.**
    - A real radius scale (for example 2 / 6 / 12px by nesting level).
    - No pill-everything, no glassmorphism, no `shadow-md` under every card, no cards inside cards, no bento grid as the default.
13. **Textures must be material, not decoration.**
    - Paper fibre or tooth at under 4% contrast, plus optional fine engraving-style linework.
    - Avoid dot grids, blueprint grids, aurora blobs and noise sprinkled over gradients (antislop R-07; TELLS.md §3).
14. **The quality floor isn't optional.**
    - Visible `:focus-visible` everywhere (copper ring with an ink offset).
    - Keyboard reachable, 24px+ hit targets (44px on mobile), AA contrast.
    - `tabular-nums` on figures. Content visible with JS off.
15. **Static HTML first.**
    - Every word of copy is in the server-rendered HTML, because GPTBot and ClaudeBot do not execute JS (Vercel/MERJ crawl study).
    - Add JSON-LD (`Organization` + `ProfessionalService` + `Service` + `Article` for cases).
    - LCP element is text, under 2.0s on mid-range mobile.

---

## 2. Anti-slop checklist (merged from the repos in §6.1)

Run this before shipping any page. Each item is a "fail if true" check. Sources are in brackets.

### Color & surface
- [ ] Purple, indigo or violet anywhere. That includes hue 250–280, Tailwind `indigo-600 #4f46e5` / `violet-600 #7c3aed`, `#8B5CF6`, and purple→blue / blue→cyan / amber→pink gradients. [TELLS §2–3, antislop R-01, Hallmark Floor 11]
- [ ] Gradient-clipped headline text (`bg-clip-text text-transparent`). [TELLS §1]
- [ ] Aurora, mesh or radial "orbs" (`blur-3xl opacity-30`), a spotlight glow behind the hero, or neon glow shadows. [TELLS §3, antislop R-13]
- [ ] Glassmorphism (`bg-white/10 backdrop-blur`) on the nav, cards or modals. At most one chrome element, ever. [antislop R-10]
- [ ] Uniform soft shadow (`rgba(0,0,0,.1)`) under every card. One radius on everything. [frontend-design cluster #4, TELLS §3]
- [ ] Dot, grid or graph-paper background. A faint `white/5` grid fading out on a dark hero. [antislop R-07]
- [ ] Grey body text (`gray-400/500`), white on a light gradient, or any text under 4.5:1. [antislop R-25]
- [ ] Copper used as a flat fill on large areas, or as the color of every link, icon and badge. [Splise-specific]
- [ ] Pure `#000` / `#0B0B0B` / `#111` "tinted black". Use espresso #241F1C and ink #1C1916. [frontend-design cluster #5]

### Typography
- [ ] Inter or Geist by default. A `font-sans` stack left untouched. [all repos]
- [ ] The trending trio: Space Grotesk + an Instrument Serif italic accent word + Inter. [TELLS §1]
- [ ] **One word in a headline set in italic, bold or color.** [frontend-design, Hallmark Floor 3, m0rphMZ rule 3]
- [ ] A tracked ALL-CAPS eyebrow above headings ("HOW IT WORKS"), or a hairline + spaced-caps kicker. [frontend-design, Hallmark Floor 9, antislop R-06]
- [ ] Monospace for nav, labels or eyebrows to borrow "dev cred". [frontend-design cluster #5, TELLS §1, m0rphMZ rule 4]
- [ ] `tracking-tighter` on every heading, or negative tracking on body text. [TELLS §1]
- [ ] Forced `<br>` in headlines. Headlines longer than about 9 words or wrapping to 4+ lines. [TELLS §1; Hallmark: hero head ≤7 words / 50 chars]
- [ ] Non-tabular figures in numbers and tables. [TELLS §1, m0rphMZ rule 18]
- [ ] Title Case On Every Heading. [TELLS §8]

### Layout & components
- [ ] Centered hero (`max-w-3xl mx-auto text-center`) with eyebrow + H1 + subhead + two equal buttons ("Get started" / "Learn more"). [TELLS §4]
- [ ] Hero pill badge ("Now with AI ✨"). [TELLS §5, antislop R-09]
- [ ] 3 identical icon cards: a Lucide glyph in an `h-12 w-12 rounded-lg bg-primary/10` tile. [all repos: "the most-generated component on earth"]
- [ ] "How it works" as 3 numbered circles. Numbered markers (01/02/03) on content that isn't a real sequence. [frontend-design, antislop R-05]
- [ ] Bento grid as the default section layout. [antislop R-05, TELLS §5]
- [ ] A fake terminal window or a hand-drawn browser or OS window as the hero visual. [antislop R-05, Hallmark Floor 11]
- [ ] A "Trusted by" logo bar right under the hero, a stat band of 4 equal big numbers, 3 equal testimonial cards with stars. [TELLS §4–5]
- [ ] A 4-column footer (Product / Company / Resources / Legal) on a 6-page site. [antislop R-05]
- [ ] The same `py-20` everywhere, and every section built as centered title + subtitle + card grid. [TELLS §4, antislop "Uniform Section Rhythm"]
- [ ] Sticky frosted nav: logo left, links centered, CTA right, with blur. [TELLS §4]
- [ ] Cards inside cards. [Hallmark Floor 11, Impeccable]
- [ ] "→" appended to link and button text. Middle-dot meta strings. Decorative status dots. [frontend-design, Hallmark Floor 10, antislop R-08]

### Icons & imagery
- [ ] Emoji as icons or bullets. [Hallmark Floor 11, TELLS §7]
- [ ] Sparkle, star, magic wand, lightning, robot, brain or diamond icons for "AI". [antislop R-04]
- [ ] Icon SVGs the model drew itself (malformed geometry). [TELLS §7]
- [ ] Undraw, Storyset, Corporate-Memphis people, 3D blob characters. [antislop R-22]
- [ ] AI-generated people, garbled text inside images, rocket, lightbulb or gears metaphors, handshake stock. [TELLS §6]
- [ ] A fake dashboard with up-and-to-the-right charts and lorem rows. [TELLS §6]

### Motion
- [ ] Fade-up on every section and hover-lift on every card. [frontend-design, Emil Kowalski `remove-animations`]
- [ ] `transition: all`, or animating `width`, `height`, `top` or `left`. [Hallmark Floor 2, Vercel guidelines]
- [ ] Any animation without a `prefers-reduced-motion: reduce` path. Anything moving longer than 5s without a pause control. [antislop R-39]
- [ ] `ease-in` on enter animations. [Emil Kowalski]

### Copy
- [ ] Unleash, empower, supercharge, seamless, revolutionize, elevate, harness, cutting-edge, "AI-powered" as the headline. [unslop-mcp SLOP-COPY, TELLS §8]
- [ ] "Whether you're a startup or an enterprise", "Say goodbye to X", rule-of-three tics ("Fast. Secure. Reliable."). [TELLS §8]
- [ ] Em-dash as the default connector. Antislop R-02 bans it outright. For Splise, use it sparingly at most. [antislop R-02, TELLS §8]
- [ ] An FAQ made of generic questions. A navbar that links to pages that don't exist. [antislop R-24/R-28]
- [ ] "Submit", "Learn more" or "Get started" as CTAs. Name the action instead, for example "Book a 30-minute process review". [frontend-design writing section]

### Floor (never ship)
- [ ] No visible `:focus-visible`. A clickable `div`. A form that "thanks" without sending. Mobile layout broken at 390px. Content invisible with JS off. `overflow-x: hidden` on html/body instead of `clip`. [Hallmark Floor 4/6/7/12, antislop R-03/R-32/R-39]

**Tooling to enforce it:**
- `npx impeccable detect <url|dir>`: 62 deterministic rules, SARIF output for CI. Waive with `npx impeccable ignores add-value overused-font ...`.
- `node skills/hallmark/scripts/sloplint.mjs <file> --render`: renders at 8 widths.
- `npx -y unslop-mcp audit . --fail-under 95`: 72 rules, gives a 0–100 score.
- **Caveat:** these linters may flag Splise's own cream + serif + copper. Use their waiver mechanisms and write down the reason ("brand palette, decided"), as Hallmark's Reflex tier intends.

---

## 3. Pattern references (2026)

### 3.1 Patterns worth using, and how to apply them for Splise

| Pattern | Status late 2026 | Splise use |
|---|---|---|
| **Editorial serif display + humanist sans body** | Mainstream for "serious" AI/B2B (Anthropic, Mercury, Hebbia, Attio, Harvey style). Now so common it is itself a default (§0). | Keep, but Fraunces must be *set*, not just picked: `opsz` matched to size, weight 500–600 for display, `SOFT` 0–30, `WONK` 0. Big size contrast, for example a 72–96px display against 17–18px body. |
| **Mono for data** | Overused as chrome. Fine for real data. | Use Plex Mono only inside rebuilt UI fragments (order numbers, SKUs, EDI lines). |
| **Grain / paper texture** | Fine when it reads as material. Slop when it is noise over a gradient. | One tiled 256–512px AVIF/PNG of paper fibre at 2–4% opacity, or Paper Shaders `PaperTexture` / `GrainGradient` (static, `speed={0}`). Never animate the grain. |
| **Bento grids** | Flagged as a default by antislop R-05 and TELLS.md. | **No.** Use a "case ledger" instead: a real table of anonymized engagements (sector, systems, volume, outcome) with `tabular-nums`. That is far more on-brand for an operator. |
| **CSS scroll-driven animations** (`animation-timeline: view()/scroll()`) | **Baseline newly available**: Chrome 115+, Safari 26+, Firefox 159 (on by default, Oct 2026). Separate from *scroll-triggered* animations (Chrome 145 only). | Use for the one progress device: the seam line drawing down the "how we work" column as you read (`stroke-dashoffset` driven by `view()`). Wrap in `@supports` and disable under reduced motion. |
| **View transitions** | Same-document is Baseline (Firefox 144, Oct 2025). Cross-document `@view-transition` is still **limited** (Firefox not supported). | Optional progressive enhancement: `@view-transition { navigation: auto; }` with a quiet 200ms crossfade, plus the mark morphing between pages. The site must not depend on it. |
| **Smooth scroll (Lenis)** | Common on awards sites. Reads as "agency showing off". | Skip. Native scroll is calmer and more accessible. |
| **Text reveal (SplitText)** | GSAP SplitText is now free, so it is everywhere. Per-letter reveals are a tell. | At most a single line-by-line reveal of the hero headline, under 600ms, with a reduced-motion path. Or nothing at all. |
| **Real product UI as hero** | Taste-skill, Hallmark and unslop all push "show the product". | Splise sells implementation, so "the product" is the before → after flow. Build it in HTML/CSS, e.g. an email from "Inkoop – Bouwmaat" turning into a draft order line in the ERP with a copper seam joining them. |
| **Diagrams of the mechanism** | Taste-skill ships "node-and-line diagrams" for tech pages. | The mark *is* a node-and-line diagram (two bars + seam). Build one diagram language from it: systems are bars, Splise is the seam. |

### 3.2 Galleries to pull references from

- **Recent (formerly Godly)**: godly.website now redirects to **recent.design** (verified). Bold and experimental; good for motion references.
- **Siteinspire**: siteinspire.com. Strongest for minimal and editorial work, with a filter by style and type.
- **Land-book**: land-book.com. Landing pages.
- **SaaSpo**: saaspo.com. SaaS sections by type.
- **Lapa Ninja**: lapa.ninja.
- **Httpster**: httpster.net. Typographic.
- **minimal.gallery**: has an `agency` tag.
- **Curated**: curated.design. Real live sites.
- **One Page Love**: onepagelove.com.
- **Awwwards collections**: awwwards.com. Use only "Corporate" and "Business & Corporate" plus honorable mentions. SOTD winners skew toward experimental studio sites.
- **Refero**: refero.design. Real product UI, useful for the rebuilt-UI fragments.
- **Cosmos**: cosmos.so. Mood boards; good for material, texture and photography references for the deck.

### 3.3 Sites worth studying for this niche

All resolved on 2026-11-28. The notes on what to take from each are my own read of each site.

**Restraint and craft (the stated benchmark):**
- **stripe.com**: density done calmly; the canvas gradient is the single "moment".
- **linear.app**: strict type hierarchy, almost no color, motion only where it explains.
- **anthropic.com**: the warm editorial baseline that Splise must *not* look like a clone of. Compare side by side in the deck.
- **mercury.com**, **ramp.com**: finance-grade seriousness without being cold.

**AI implementation and services competitors (direct comparables):**
- **distyl.ai** ("Architecting the AI-Native Enterprise")
- **fractional.ai** ("AI transformation, powered by engineering excellence")
- **tribe.ai** ("Enterprise AI that ships, scales, and compounds")
- **palantir.com**

Screenshot all four for a "what everyone does" slide.

**Vertical AI with editorial or serif treatment:** **hebbia.com** (finance), **harvey.ai** (legal), **rogo.ai** (finance), **sierra.ai**, **decagon.ai**.

**Same customer world (distribution, procurement, ERP):**
- **didero.ai**: AI procurement agents for manufacturers and distributors.
- **campfire.ai**: AI-native ERP.
- **flexport.com**: logistics.

These show how the ICP is already being addressed.

**Engineering-serious tone:**
- **oxide.computer**: a sober industrial brand that ships real technical detail.
- **posthog.com**: the counter-example of personality done deliberately.

**Studios for tasteful WebGL craft (reference for motion only, not tone):**
- **lusion.co**
- **basement.studio**
- **darkroom.engineering**: the Lenis authors, formerly Studio Freight.
- **mathis-biabiany.fr**

---

## 4. three.js hero concepts for "splice / two strands joining / copper seam"

### 4.1 Library landscape (npm versions on 2026-11-28)

| Lib | Version | Notes |
|---|---|---|
| three | **0.187.0** | `WebGPURenderer` + TSL, falls back to WebGL2. Examples gallery has 621 demos. |
| @react-three/fiber | **9.8.2** | React 19. Use `frameloop="demand"` for mostly static scenes. |
| @react-three/drei | **10.7.9** | `<Line>`, `<CubicBezierLine>`, `<Trail>`, `<PerformanceMonitor>`, `<AdaptiveDpr>`, `useDetectGPU`, `<View>`. |
| @react-three/postprocessing / postprocessing | 3.2.2 / 6.39.6 | Avoid bloom (a glow tell). At most SMAA plus a very light vignette. |
| makio-meshline (Makio64) | r186+ | Modern TSL MeshLine: WebGPU+WebGL2, instancing, variable width, "3D cylindrical tube normals", R3F docs. **Best fit for strands.** |
| meshline (pmndrs) / THREE.MeshLine (spite) | 3.3.1 | Classic WebGL thick lines with dash-offset "draw-on". |
| ogl | 1.0.11 (last publish Jan 2025) | Around 10× lighter than three. Ideal for a single full-screen shader or `Polyline`. Stable but low activity. |
| @paper-design/shaders(-react) | **0.0.82**, pin exact | Zero-dependency canvas shaders. `PaperTexture`, `GrainGradient`, `Waves`, `FlutedGlass`, `Dithering`, `HalftoneDots`, `MeshGradient`, `GodRays`. Apache-2.0. |
| gsap | **3.15.1** | 100% free including SplitText and ScrollTrigger since Apr 30, 2025 (Webflow). |
| motion (motion.dev) | **14.14.0** | React UI motion, layout animations. |
| lenis | 1.3.29 | Smooth scroll. Not recommended for Splise (§3.1). |
| @theatre/core | 0.7.2 (**last publish May 2024**) | Treat as stale. Use GSAP timelines instead. |
| curtainsjs → gpu-curtains | 8.1.6 (stale 2024) → **0.17.5** (active) | DOM-synced planes. gpu-curtains is the WebGPU successor. Overkill here. |
| three-globe | 2.45.6 | **Don't**: the "global network" globe is a B2B cliché. |
| @shadergradient/react | 2.4.20 | **Don't**: animated gradient blobs are the purple-gradient tell's cousin. |
| detect-gpu | 5.0.70 | GPU tier gating. |
| Unicorn Studio | (unicorn.studio) | No-code WebGL scenes. OK for prototyping a hero in the deck, not for production. |

### 4.2 Performance and fallback pattern (applies to all concepts)

1. **LCP is the headline text**, never the canvas.
2. Ship a **static poster** (AVIF, about 30–60KB, the final frame of the animation) in `<picture>` with fixed `width`/`height`.
3. Mount the canvas only when all of these hold:
   - `matchMedia('(prefers-reduced-motion: no-preference)')`
   - `!navigator.connection?.saveData`
   - detect-gpu tier ≥ 2
   - in viewport (IntersectionObserver)
   - after `requestIdleCallback`
   Use a dynamic `import()` so three never sits in the main bundle.
4. Crossfade poster → canvas once the first frame renders. If anything fails, the poster simply stays.
5. Render settings:
   - Clamp `dpr` to `[1, 1.5]`.
   - Use `frameloop="demand"` and invalidate only during the intro and on pointer move.
   - Stop on `visibilitychange` and when off-screen.
   - Use drei `<PerformanceMonitor>` to step detail down.
6. **Budget:** scene JS ≤ 150KB gzip (three core is the bulk; OGL concept ≤ 25KB), 60fps on a 2022 mid-range Android, zero CLS.
7. Never put text inside WebGL. Labels are HTML on top, so they are crawlable and accessible. Mark the canvas `aria-hidden="true"`.

### 4.3 Concept A: "Paper seam" (recommended for v1; no WebGL needed)

- **What the visitor sees.** The mark at hero scale: two staggered ink bars cut from slightly thicker paper. They cast a 1px warm shadow and have a visible fibre edge.
- **The intro.** On load the bars slide about 8px into their staggered offset (320ms, ease-out). Then the copper seam draws across the gap over about 900ms.
- **The heat tint.** The seam's color is animated along the stroke, like a weld cooling: #E4B08A (hot) → #BF5E38 → #8C4124 at the cooled end.
- **After the intro.** Nothing moves.
- **Scroll.** Further down, in "how we work", the same seam becomes a vertical line connecting real artifacts. Each artifact is an HTML fragment: an Outlook email, an Excel order list, a WhatsApp message, an Exact/AFAS/SAP Business One order line. The seam draws via `animation-timeline: view()`.
- **Tech.** Inline SVG + CSS. Optional paper fibre from a static AVIF, or `@paper-design/shaders-react` `<PaperTexture>` rendered once. Total about 5–15KB, perfect LCP, works with JS off (static final state).
- **Why.** It is the most "serious operator" option, it is unmistakably the brand mark, and it carries no WebGL risk.
- **Closest open-source references:**
  - SVG `stroke-dashoffset` draw-on: classic technique, and the same idea as Jeremboo/animated-mesh-lines' dash animation.
  - WebKit's "A guide to scroll-driven animations with just CSS".
  - Paper Shaders `paper-texture`.

### 4.4 Concept B: "Fusion splice" (the WebGL hero, if one is wanted)

- **The metaphor.** Fibre-optic *fusion splicing*: two fibres are aligned and an electric arc welds them into one. It fits Splise literally and avoids sci-fi.
- **The scene.**
  - Two bundles of about 24–48 thin ink tubes enter from left and right. They are vertically offset like the mark's stagger and slightly frayed (each strand is a `CatmullRomCurve3` with low-frequency noise).
  - In the center, the strands converge and pass through a short **copper sleeve or bead**: emissive #BF5E38 with a soft specular highlight. No bloom, just a small additive sprite at most.
  - Past the join, the two bundles continue as **one ordered bundle**, so the chaos ends at the seam.
- **Idle.** Strands breathe with roughly 1–2px noise amplitude at low frequency.
- **Pointer.** Slight tension and straightening near the cursor.
- **Scroll.** The camera dollies along the joined bundle, then hands off to the static poster.
- **Rendering.**
  - Matte "pencil-on-paper" shading: MeshLine-style screen-space lines, or lit tubes with a toon or matcap material in warm greys.
  - Background is the paper color, so the canvas blends into the page.
  - On the espresso version, strands are #3A322D and the bead is #E4B08A.
- **Tech.**
  - three r187 `WebGPURenderer` (with WebGL2 fallback) + **Makio64/makio-meshline**, which has instancing, variable width and tube normals, and an R3F wrapper.
  - Or the classic route: `Line2`/`LineMaterial` (three `webgl_lines_fat`) or drei `<CubicBezierLine>`.
- **Closest open-source references:**
  - Codrops **"Drawing With Light: An Exploration of Lit GPU Tubes with TSL and WebGPU"** (Mathis Biabiany, 2026-09-07). Starts from makio-meshline and builds lit, occluding tubes. 1,500+ strands.
  - three.js examples `webgl_lines_fat`, `webgpu_lines_fat`, `webgl_geometry_extrude_splines` (TubeGeometry along splines) and `webgl_modifier_curve_instanced`.
  - **Jeremboo/animated-mesh-lines** (Codrops, MeshLine draw-on and dash animation).
  - Codrops "Exploring Procedural Geometry with Three.js and WebGPU" (2026-08-11).

### 4.5 Concept C: "Ledger loom" (for a section or case-study header rather than the hero)

- **The scene.**
  - Two "documents" made of horizontal ruled lines, like ledger or spreadsheet rows. On the left is an email, on the right an ERP table.
  - They **unravel into threads**, cross the gap and **reweave into one aligned row**.
  - A single copper thread is stitched through the join, like a weld or a seam in fabric.
- **Variant.** Rows of a real (anonymized) order unravel from a PDF and land as ERP fields.
- **Tech.** Ribbon geometry per row (about 20–30 ribbons per card), vertex-shader displacement driven by a progress uniform. This is the "Unwoven" technique. OGL is enough if it stays 2.5D.
- **Closest open-source references:**
  - Codrops **"Building an Infinite Loom: Unravelling Images into Threads with Three.js"** (2026-09-05). Unwoven demo by Clément Grellier: each card is 26 horizontal ribbons. Around 8 ribbons reads as torn paper, around 60 as hair. Demo repo link **[unverified]**; Codrops pages returned 403 to my fetcher.
  - three.js `webgl_modifier_curve_instanced`.
  - nickdistefano/OGL-Polylines (small OGL Polyline example).

**Pick for the deck:** use Concept A as the brand's motion signature on every slide and page, because it maps 1:1 to the mark. Mock Concept B as an optional "flagship" hero still. A single rendered frame of B also works as a print or deck cover image.

---

## 5. Recommended stack (late 2026)

**Primary: Next.js 16.4 (App Router) + React 19.3, fully static.**
- `next` 16.4.6 is current. There is no Next 17, and a Nov 2026 security release exists, so stay on a patched 16.4.x.
- All pages are Server Components and statically generated. Use `output: 'export'` or SSG on Vercel or Cloudflare.
- **One** client island: the hero (`'use client'`, `dynamic(() => import('./Hero3D'), { ssr: false })`, mounted behind the gating in §4.2).
- `next/font` to self-host Fraunces and IBM Plex Sans:
  - Subset to Latin plus Dutch and German diacritics.
  - Load Fraunces as a variable font with only the `opsz`/`wght` axes you use; drop `SOFT`/`WONK` if they stay at 0.
  - Preload only the display face.
- `next/og` for OG images set in real type, not AI art.

**Alternative: Astro 7.4.**
- MIT. Cloudflare acquired the Astro team on 2026-01-16 and says it stays open source.
- Zero JS by default; the hero is `client:visible`.
- Arguably the better fit for a pure content and marketing site. Pick it if nobody needs React app features.

**Styling: vanilla modern CSS** (recommended for a bespoke, token-led brand).
- Tokens on `:root`: color in `oklch()` with hex fallbacks, type scale, spacing, radius by nesting level.
- `@layer reset, tokens, base, components, utilities`, nesting, container queries.
- `text-wrap: balance` (headings of 2–3 lines only) and `pretty` (body).
- `color-mix()` for tints, `@supports (animation-timeline: view())`, `@view-transition`.
- Hallmark's floor rules fit straight in: every color and font through a token, `overflow-x: clip`, `minmax(0,1fr)` tracks.

**Or Tailwind v4.3** (`tailwindcss` 4.3.5) if the team prefers utilities. Reset the default theme (`@theme { --color-*: initial; --font-*: initial; --shadow-*: initial; }`) and define only Splise tokens. Tailwind and shadcn defaults (`indigo-600`, `rounded-xl`, `shadow-sm`, `zinc` dark stack) are the single biggest slop vector.

**No shadcn/ui** on the marketing site. It is fine later for an app.

**Motion:**
- CSS first, then the Web Animations API, then **Motion 14** for React interaction states (Vercel guideline order).
- **GSAP 3.15** only if the hero timeline needs sequencing (free, including ScrollTrigger).
- No Lenis.

**3D:** three 0.187 + R3F 9.8 + drei 10.7 + makio-meshline (Concept B), or OGL 1.0 for a single shader (Concept C or a texture). Paper Shaders 0.0.82 (pin exact) for the paper texture if it isn't a static image.

**QA in CI:**
- `npx impeccable detect --sarif`, with brand waivers on record.
- Lighthouse CI budgets: LCP < 2.0s, CLS < 0.05, INP < 200ms, JS on the home page ≤ 90KB gzip excluding the lazy 3D chunk.
- axe-core.
- Playwright screenshots at 390 / 768 / 1280 / 1440 / 1920.

### Agentic-SEO and AI-crawler concerns

- **Content must be in the HTML.**
  - Vercel/MERJ analysed 500M+ GPTBot fetches and found zero JS execution. GPTBot downloads JS in about 11.5% of requests and ClaudeBot in about 23.8%, but neither runs it.
  - Googlebot (and therefore Gemini) does render JS.
  - So: SSG everything, no copy injected client-side, no content in tabs that need JS to reveal (use `<details>` or plain sections), and the contact form posts with JS off.
- **robots.txt:** explicitly allow `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `Claude-SearchBot`, `Claude-User`, `PerplexityBot`, `Google-Extended` (unless the policy says otherwise). Add an XML sitemap with `lastmod`.
- **JSON-LD:**
  - `Organization`: name, logo, url, contactPoint. Anonymous brand, so no founders and minimal `sameAs`.
  - `ProfessionalService`: `areaServed`, `knowsAbout` (e.g. "Exact Online", "AFAS", "SAP Business One", "WhatsApp Business API").
  - One `Service` per offering, with `serviceType` and `provider`.
  - `Article` for each anonymized case, plus `BreadcrumbList`.
  - `FAQPage` only for real questions.
  - Whether AI answer engines weigh this markup is **[unverified]**. It is cheap, and Google uses it.
- **llms.txt:** optional and low value. Ahrefs found 97% of llms.txt files got zero requests (May 2026), and Google says Search doesn't use them. Add a short one only if it costs nothing.
- **Write extractable answers.**
  - Each page opens with a plain 1–2 sentence statement of what it is, for example "Splise connects AI to the systems a wholesaler already runs: email, ERP, spreadsheets and WhatsApp."
  - Headings phrased the way buyers ask: "What does an implementation cost?", "Which ERPs do you work with?"
  - Concrete numbers with units and dates.
- **Speed:**
  - Text LCP, fonts preloaded with `font-display: swap` and size-adjusted fallbacks (no CLS), images in AVIF with explicit dimensions.
  - The hero image, if any, uses `fetchpriority="high"` and is never lazy-loaded.
  - No render-blocking third-party scripts (antislop R-40). Analytics: a cookieless, deferred script.

---

## 6. Sources

### 6.1 Anti-slop skills, rules and linters (GitHub; star counts from GitHub search on 2026-11-28)

**Official and largest:**
- **anthropics/skills** → `skills/frontend-design/SKILL.md`. https://github.com/anthropics/skills/tree/main/skills/frontend-design
  - Read in full.
  - Key rules: the 5 AI clusters quoted in §0; no single accented headline word; no all-caps labels; no unnecessary eyebrows; numbered markers only for real sequences; one orchestrated motion moment; "spend your boldness in one place"; the "remove one accessory" self-critique; a two-pass plan (4–6 hex tokens, type roles, ASCII wireframes) and a mirror test against the generic default.
  - Article: https://claude.com/resources/articles/improving-frontend-design-through-skills
  - Plugin copy: https://github.com/anthropics/claude-code/tree/main/plugins/frontend-design
- **Leonxlnx/taste-skill** (about 122k★). https://github.com/Leonxlnx/taste-skill. Site: https://tasteskill.dev
  - v2.5: classifies the business (software, tech, service…).
  - Shaders and scroll scenes only for software, tech and gaming pages, within a 4-WebGL-context cap, with static phone and reduced-motion fallbacks. **"Service" pages get zero WebGL.**
  - One section per screen, equal edges, real photos and real brand icons, a headless-Chrome checker at 1440/1024/768/390.
  - Older styles live in https://github.com/Leonxlnx/taste-skill-classics
- **pbakaus/impeccable** (about 118k★). https://github.com/pbakaus/impeccable. Docs: https://impeccable.style/docs
  - 24 commands (`critique`, `audit`, `quieter`, `distill`, `polish`…).
  - A 62-rule deterministic detector run as `npx impeccable detect` (CLI, SARIF, Chrome extension).
  - Writes `PRODUCT.md` / `DESIGN.md`. Started from Anthropic's frontend-design.
- **Nutlope/hallmark** (about 62k★, Together AI). https://github.com/Nutlope/hallmark. Site: https://www.usehallmark.com
  - The "Floor" of 16 non-waivable rules quoted in §2.
  - Fifty material themes, `sloplint.mjs --render`, a fresh-context reviewer.
  - Hero ≤7-word headline and ≤12-word sentence; about 80 words per screen.
- **heydamir/unslop** (about 23k★). https://github.com/heydamir/unslop
  - Audit first, then direction (character, world, signature detail).
  - Then passes in order: spacing → color → icons → copy → type → layout → details → visuals → motion.
- **miqdadbadjuber/anti-slop** (about 10k★, "antislop"). https://github.com/miqdadbadjuber/anti-slop. Single file: https://raw.githubusercontent.com/miqdadbadjuber/anti-slop/main/antislop.md. Site: https://antislop.ai.id
  - 40 rules in 3 tiers: Hard Gate, Purpose-Gate and Quality Locks. Includes R-01 gradients, R-05 template layouts and bento, R-10 glass dose cap, R-17/18/36/38 no fabricated proof, R-39 semantics and reduced motion, R-40 performance.
- **claudiusararu/unslop-ui-skill**. https://github.com/claudiusararu/unslop-ui-skill
  - `TELLS.md`: about 100 tells in 9 categories, each with a fix. The most concrete catalog, and the source of the cream-background warning.

**Smaller, with specific angles:**
- **avivgerz-hue/unslop** (`unslop-mcp`): https://github.com/avivgerz-hue/unslop. 72-rule linter in 7 pillars, WCAG + APCA engine, 100+ banned copy clichés, and 10 presets including `anthropic-warm-editorial` and `swiss-editorial`.
- **m0rphMZ/unslop-design-skill**: https://github.com/m0rphMZ/unslop-design-skill. 20 fast rules, for example "Unitalicize random words", "Mono only where needed", "Inner radius = outer − padding", "Use tabular nums".
- f42gh/anti-ai-slop-design: https://github.com/f42gh/anti-ai-slop-design
- Microck/ui-unslop: https://github.com/Microck/ui-unslop
- felipebasurto/unslop-ui: https://github.com/felipebasurto/unslop-ui. UI copy, eyebrows, numbering, decorative icons, status dots.
- wwewtech/anti-slop-design, Krirox/anti-ai-slop-skills, SalvatoreCampagnese/unslop-skill, agiwhitelist/auteur (anti-slop linter gate): listed in search results, not read.

**Motion and interface craft:**
- **emilkowalski/skills**: https://github.com/emilkowalski/skills (skill pages at https://aiforui.dev/skills). Includes `remove-animations` (kills fade-ins on every section), `review-animations`, `choreograph`, `animation-performance`. Also "Agents with Taste": https://emilkowal.ski/ui/agents-with-taste
- **vercel-labs/web-interface-guidelines**: https://github.com/vercel-labs/web-interface-guidelines (also https://vercel.com/design/guidelines). Animation order CSS > WAAPI > JS, compositor-only properties, interruptible, honor reduced motion, 24px/44px hit targets, `:focus-visible`.
- raunofreiberg/interfaces: https://github.com/raunofreiberg/interfaces

### 6.2 Web platform and status
- Scroll-driven animations Baseline (Firefox 159): https://web.dev/blog/web-platform-10-2026. Mozilla intent to ship: https://groups.google.com/a/mozilla.org/g/dev-platform/c/uLZPrpA5Ic0
- WebKit guide to scroll-driven animations with just CSS: https://www.webkit.org/blog/17101/a-guide-to-scroll-driven-animations-with-just-css/
- Scroll-triggered animations (Chrome 145, separate feature): https://developer.chrome.com/blog/scroll-triggered-animations
- Same-document view transitions Baseline: https://web.dev/blog/same-document-view-transitions-are-now-baseline-newly-available
- Cross-document view transitions (limited): https://caniuse.com/cross-document-view-transitions and https://web-platform-dx.github.io/web-features-explorer/features/cross-document-view-transitions

### 6.3 three.js, WebGL and shader resources
- three.js: https://github.com/mrdoob/three.js. Examples: https://threejs.org/examples/#webgl_lines_fat, #webgpu_lines_fat, #webgl_geometry_extrude_splines, #webgl_modifier_curve_instanced (all verified 200)
- R3F: https://github.com/pmndrs/react-three-fiber. drei: https://github.com/pmndrs/drei. postprocessing: https://github.com/pmndrs/postprocessing and https://github.com/pmndrs/react-postprocessing
- pmndrs/meshline: https://github.com/pmndrs/meshline. spite/THREE.MeshLine: https://github.com/spite/THREE.MeshLine
- **Makio64/makio-meshline**: https://github.com/Makio64/makio-meshline (docs https://meshline.makio.io, demos https://meshline-demo.makio.io)
- Jeremboo/animated-mesh-lines: https://github.com/Jeremboo/animated-mesh-lines
- Codrops, "Drawing With Light: Lit GPU Tubes with TSL and WebGPU" (2026-09-07): https://tympanus.net/codrops/2026/09/07/drawing-with-light-an-exploration-of-lit-gpu-tubes-with-tsl-and-webgpu/ (found via search; page returned 403 to the fetcher)
- Codrops, "Building an Infinite Loom: Unravelling Images into Threads with Three.js" (2026-09-05): https://tympanus.net/codrops/2026/09/05/building-an-infinite-loom-unravelling-images-into-threads-with-three-js/ (summary via search; page returned 403 to the fetcher)
- Codrops, "Exploring Procedural Geometry with Three.js and WebGPU" (2026-08-11): https://tympanus.net/codrops/2026/08/11/exploring-procedural-geometry-with-three-js-and-webgpu/
- Maxime Heckel, "Field Guide to TSL and WebGPU": https://blog.maximeheckel.com/posts/field-guide-to-tsl-and-webgpu/
- OGL: https://github.com/oframe/ogl. OGL Polyline example: https://github.com/nickdistefano/OGL-Polylines
- Paper Shaders: https://github.com/paper-design/shaders (gallery https://shaders.paper.design, Apache-2.0)
- gpu-curtains: https://github.com/martinlaxenaire/gpu-curtains. curtainsjs (stale): https://github.com/martinlaxenaire/curtainsjs
- Theatre.js (stale): https://github.com/theatre-js/theatre. GSAP: https://github.com/greensock/GSAP. GSAP free announcement: https://webflow.com/blog/gsap-becomes-free. Lenis: https://github.com/darkroomengineering/lenis. Motion: https://github.com/motiondivision/motion
- detect-gpu: https://github.com/pmndrs/detect-gpu. react-three-offscreen: https://github.com/pmndrs/react-three-offscreen. r3f-perf: https://github.com/utsuboco/r3f-perf. react-three-next starter: https://github.com/pmndrs/react-three-next
- Not recommended, listed for completeness: three-globe https://github.com/vasturiano/three-globe, ShaderGradient https://github.com/ruucm/shadergradient, whatamesh (Stripe-style gradient) https://github.com/jordienr/whatamesh

### 6.4 Stack and SEO
- Next.js blog (16.x line, 16.4; Nov 2026 security release): https://nextjs.org/blog. Next 16: https://nextjs.org/16
- Cloudflare acquires Astro (2026-01-16): https://www.cloudflare.com/press/press-releases/2026/cloudflare-acquires-astro-to-accelerate-the-future-of-high-performance-web-development/
- Tailwind CSS: https://github.com/tailwindlabs/tailwindcss. Astro: https://github.com/withastro/astro
- Vercel, "The rise of the AI crawler" (no JS execution by GPTBot or ClaudeBot): https://vercel.com/blog/the-rise-of-the-ai-crawler
- Ahrefs llms.txt study (97% of files never requested): https://ahrefs.com/blog/llmstxt-study/

### 6.5 Galleries (resolved 2026-11-28; some behind bot checks)
recent.design (formerly godly.website) · siteinspire.com · land-book.com · saaspo.com · lapa.ninja · httpster.net · minimal.gallery · curated.design · onepagelove.com · awwwards.com · refero.design · cosmos.so

### Unverified or caveats
- The star counts are huge for skills repos that are months old. I'm reporting what GitHub search returned without judging them.
- I could not read the Codrops article bodies (403); their technique summaries come from search snippets. I found no GitHub demo repos for the two Sept 2026 Codrops pieces.
- Whether AI answer engines use schema.org markup is unverified.
- Next 16.4.6, Tailwind 4.3.5, Motion 14.14.0, three 0.187.0 and the other versions are npm registry values on 2026-11-28.
