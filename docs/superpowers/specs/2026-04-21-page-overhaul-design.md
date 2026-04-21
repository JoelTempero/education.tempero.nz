# Education.tempero.nz — Page Overhaul Design Spec

## Overview

Transform the current pricing calculator into a client-facing sales page + portfolio showcase for Tempero Creations' education media services. The page should demonstrate the craft it sells — cinematic, interactive, and rewarding to explore.

**Journey archetype:** Interactive Explorer
**Intensity:** 4 (Expressive)
**Audience:** School marketing managers, principals, comms staff
**Tech:** Static HTML/CSS/JS (no framework). Single `index.html` with external CSS/JS files.

---

## Page Structure

### Section 1: Hero

- Full-viewport looping showreel (15-30s, muted autoplay, YouTube embed or self-hosted MP4)
- Bold serif headline "Media in Education" with video clip-mask fill (video plays inside letterforms)
- Reduced-motion fallback: gold gradient fill on text
- No scroll indicator (Joel hates bouncing arrows — user knows how to scroll)
- On scroll: cinematic zoom pull — video scales down as the grid section peeks in from below

### Section 2: Media Production Grid

- Section heading "Media Production" with subtle parallax offset (scrolls slightly slower)
- 10 product cards in a responsive grid (3 columns desktop, 2 tablet, 1 mobile)
- Cards enter viewport with staggered fade-up (groups of 3-4, 100ms offsets)

**Card (collapsed state):**
- Thumbnail (still image or short looping clip)
- Service name
- One-line hook
- Playable video/photo indicator icon

**Card (hover state):**
- Thumbnail scales 1.03x
- Film-grain overlay fades in
- Card lifts with soft shadow bloom
- Touch devices: activates on tap-hold

**Card (expanded state):**
- Content cascades in: video embed first → description slides up → tier buttons cascade in (~600ms total)
- Embedded YouTube video (via lite-youtube-embed for performance) or photo gallery
- Full service description (all existing copy preserved)
- Tier selection buttons (Entry / Basic / Standard / Premium or product-specific variants)
- Quantity controls + "Add to quote" per tier
- Info lightbox for tier details (existing pattern preserved)
- Focus moves to expanded content for keyboard users
- Reduced-motion: instant expand, no cascade

### Section 3: Transition Divider

- Gradient wipe between sections (dark → slightly different dark)
- Subtle ambient line animation or particle trail marking the boundary
- Purely decorative — semantic section structure underneath

### Section 4: Websites & Apps Grid

- Section heading "Websites & Apps" with "Custom-built digital products with annual subscription" subtitle
- 4 product cards, same pattern as media grid
- Cards show subscription indicator tag
- Expanded view shows setup cost + annual pricing structure

### Section 5: Quote Sidebar

- Collapsible sidebar panel (desktop: always visible right side, mobile: slide-in from right)
- Running total with itemised breakdown
- GST exclusive note
- "Get in touch" CTA at bottom — mailto link (joel@tempero.nz) with pre-filled quote summary in body
- Mobile: floating button bottom-right to open/close
- **Add animation:** when item added, subtle fly-from-card effect or pulse/glow on sidebar + total animates up
- ARIA live region announces additions for screen readers

### Section 6: Footer / CTA

- Contact CTA — "Ready to capture your school's story?" (or similar)
- Tempero Creations logo + link to tempero.nz
- Placeholder space for future testimonials section

---

## Creative Enhancements (all 9)

All respect `prefers-reduced-motion`. The wow is additive — strip it away and the page works perfectly.

### Must-Haves
1. **Cinematic zoom pull** — hero video scales down on scroll, grid peeks in
2. **Staggered card entrance** — groups fade-up with 100ms offsets
3. **Cards that breathe** — hover: scale 1.03x, film-grain overlay, shadow bloom
4. **Smooth expand cascade** — content unfolds in sequence (~600ms)
5. **Quote add animation** — fly-to-sidebar or pulse + number animate
6. **Background texture** — barely-perceptible noise grain or slow-moving gradient hue shift

### Cherry-on-Top
7. **Video-in-text clip mask** — showreel plays inside hero headline letterforms
8. **Magnetic CTA buttons** — "Add to quote" buttons lean toward cursor (visual transform only)
9. **Parallax depth on headings** — section headings scroll slightly slower than content
10. **Section gradient wipe** — cinematic transition between media and web dev sections

---

## Design Tokens

### Palette (preserved from current, evolved)
- `--bg-dark: #1a1a1a` (primary background)
- `--bg-surface: rgba(255,255,255,0.03)` (cards)
- `--border-subtle: rgba(255,255,255,0.08)`
- `--text-light: #f5f5f5`
- `--text-muted: #999`
- `--accent-yellow: #e8b830`
- `--accent-gold: #e8c864`
- `--entry-purple: #b8b4d4`
- `--basic-pink: #e8b4b8`
- `--standard-coral: #d4a574`
- `--premium-gold: #e8c864`
- `--addons-cream: #f5f0e1`

### Typography
- **Headings:** Libre Baskerville (serif) — already in use
- **Body:** System sans-serif stack or a clean sans like Inter
- **Hero headline:** Oversized (clamp responsive, ~4-6rem)

### Motion
- Transitions: 0.2-0.3s ease for hover, 0.4-0.6s for reveals
- Scroll animations: IntersectionObserver-based, `triggerOnce: true`
- Stagger: max `index * 0.1s`, capped at 0.3s
- All gated behind `@media (prefers-reduced-motion: no-preference)`

---

## Products (14 total, content/pricing unchanged)

### Media Production (10)
1. End of Year Highlights — Entry $850 / Basic $1,750 / Standard $3,000 / Premium $4,500
2. Day Highlights — Entry $500 / Basic $750 / Standard $1,600 / Premium $2,500
3. Formal Events — Entry $500 / Basic $1,100 / Standard $1,450 / Premium $1,850
4. School Productions — Recording (Basic $600, Standard $900, Premium $1,200/show), Highlights (Standard $800, Premium $1,400), Documentary $2,000, Full Package $3,300
5. Advertising & Campaigns — International $3,500, "Introducing Ourselves" from $800, Testimonials from $150
6. Themed Highlights — Sports from $800, Arts from $850
7. Event Photography — from $150/session
8. Graphic Design — Production Pamphlets (Entry $350 / Basic $550 / Standard $650 / Premium $850), Advertising Posters from $75
9. Student Training — Entry from $125 / Basic $175 / Standard $265 / Premium $475 (min 5 students)
10. Music Videos — from $1,425

### Websites & Apps (4)
1. Recap Website — Entry $350 / Basic $450 / Standard $550 / Premium $700
2. School Website — Entry $1,180 ($700+$480/yr) / Basic $2,280 ($1,500+$780/yr) / Standard $3,700 ($2,500+$1,200/yr) / Premium $5,800 ($4,000+$1,800/yr)
3. School App — Entry $2,080 ($1,300+$780/yr) / Basic $3,700 ($2,500+$1,200/yr) / Standard $5,800 ($4,000+$1,200/yr) / Premium $8,400 ($6,000+$2,400/yr)
4. Department Portals — $4,700 ($3,500+$1,200/yr)

---

## Accessibility

- All animations gated behind `prefers-reduced-motion: no-preference`
- Semantic HTML structure (headings, sections, ARIA landmarks)
- Keyboard navigation: expand/collapse cards with Enter/Space, focus management on expand
- ARIA live region on quote sidebar for dynamic updates
- Colour contrast meets WCAG AA on all text
- YouTube embeds: lite-youtube-embed (loads on interaction, not on page load)
- No content gated behind hover or animation states

---

## Technical Approach

- **No framework** — vanilla HTML/CSS/JS
- **File structure:** Split from single index.html into `index.html` + `styles.css` + `main.js`
- **YouTube embeds:** lite-youtube-embed web component (lazy loads iframe on click)
- **Scroll animations:** IntersectionObserver API (no library needed for this scope)
- **Parallax/transforms:** CSS scroll-driven animations where supported, JS fallback
- **Clip-mask:** CSS `background-clip: text` with video background
- **Mobile-first:** CSS Grid + clamp() for responsive layout
- **Performance:** No heavy libraries. Total JS budget: <30KB gzipped.

---

## Content Required from Joel

- [ ] 15-30s showreel video (YouTube link or MP4 file)
- [ ] Thumbnail image or short clip for each of the 14 product cards
- [ ] YouTube links for product showcase videos (per product where available)
- [ ] One-line hooks for each product card face
- [ ] Photos for products without video (Event Photography, Graphic Design)
- [ ] Future: collect testimonials from schools

---

## Out of Scope

- Multi-page site (single page only)
- CMS or dynamic content management
- Contact form backend (CTA links to email or external form)
- SEO optimisation (can be added later)
- Analytics (can be added later)
