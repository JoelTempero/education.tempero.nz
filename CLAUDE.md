# education.tempero.nz

## Project Overview
- **Type:** Cinematic portfolio + sales page for Tempero Creations' education media services
- **Tech:** Vanilla HTML/CSS/JS (index.html + styles.css + main.js), Google Fonts (Libre Baskerville + Inter), lite-youtube-embed
- **Design:** Dark theme (#1a1a1a), Interactive Explorer journey, Intensity 4 (Expressive), creative enhancements gated behind prefers-reduced-motion
- **Hosting:** Firebase Hosting — site `education-tempero-nz` on project `tempero-nz`
- **Live URL:** https://education-tempero-nz.web.app
- **Status:** Structure complete, awaiting content (thumbnails, YouTube IDs, showreel)

## Playbooks In Use

### Always
- `JoelTempero.md`
- `TokenDiscipline.md`

### Current Phase
- `Creativity.md` — intensity 4, Interactive Explorer journey

### Available
- `DesignSystem.md` — if evolving the visual language further
- `SEO.md` — if optimising for search
- `Accessibility.md` — if auditing a11y
- `Deployment.md` — for custom domain setup

## Key Decisions
- **No framework** — vanilla HTML/CSS/JS for simplicity and deployability
- **Single page** — hero → media grid (10 cards) → divider → web grid (4 cards) → footer
- **Cards expand in-place** (grid-column: 1/-1) rather than modal or separate page
- **Firebase multi-site hosting** — education site is `education-tempero-nz`, separate from main `tempero-nz` site
- **All 14 products preserved exactly** — same pricing, tiers, volume discounts, custom controls
- **Creative enhancements are additive** — page works perfectly with reduced-motion

## Known Issues
- Some legacy CSS may still linger (old summary-line styles, budget styles) — needs QA pass
- Card expand click area might need tweaking once real thumbnails are in (test with actual images)
- Mailto CTA quote pre-fill code exists in plan but may not be wired into current updateSummary()

## Session Log

### 2026-04-21
- Brainstormed and designed full page overhaul (spec: docs/superpowers/specs/2026-04-21-page-overhaul-design.md)
- Wrote 20-task implementation plan (docs/superpowers/plans/2026-04-21-page-overhaul.md)
- Implemented all tasks: hero, card grid, sidebar, footer, 9 creative enhancements
- Fixed JS syntax error (stray brace from extraction) and legacy CSS conflicts
- Set up Firebase Hosting (education-tempero-nz site) — accidentally deployed to default site first, resolved
- Created CONTENT-TEMPLATE.md for Joel to fill in assets

## Next Steps
1. **Joel: Fill in content** — thumbnails, YouTube IDs, showreel video, review hooks (see CONTENT-TEMPLATE.md)
2. **Wire in content** — once Joel provides assets, update index.html with real image paths and video IDs
3. **QA pass** — test all 14 products expand/collapse, pricing logic, volume discounts, mobile sidebar
4. **Custom domain** — connect education.tempero.nz to the Firebase hosting site
5. **Collect testimonials** — add testimonials section to footer when available
6. **SEO + analytics** — add meta tags, OG image, GA4 when ready to go public
