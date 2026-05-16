# education.tempero.nz

## Project Overview
- **Type:** Cinematic portfolio + sales page for Tempero Creations' education media services
- **Tech:** Vanilla HTML/CSS/JS (index.html + styles.css + main.js), Google Fonts (Libre Baskerville + Inter), lite-youtube-embed
- **Design:** Dark theme (#1a1a1a), Interactive Explorer journey, Intensity 4 (Expressive), creative enhancements gated behind prefers-reduced-motion
- **Hosting:** Firebase Hosting — site `education-tempero-nz` on project `tempero-nz`
- **Live URL:** https://education-tempero-nz.web.app
- **Status:** Design iteration in progress — modal UX, device mockups, placeholder content wired in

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
- **Cards open in modal** — centered overlay with backdrop fade + scale animation, replaces old in-place grid expand
- **Device mockups for web products** — CSS device frames with "Rimu Valley School" demo data instead of video embeds for the 4 Websites & Apps cards
- **Firebase multi-site hosting** — education site is `education-tempero-nz`, separate from main `tempero-nz` site
- **All 14 products preserved exactly** — same pricing, tiers, volume discounts, custom controls
- **Creative enhancements are additive** — page works perfectly with reduced-motion

## Known Issues
- Some legacy CSS may still linger (old summary-line styles, budget styles) — needs QA pass
- Dead `toggleProduct()` function in main.js — leftover from old expand pattern, safe to remove
- Mailto CTA quote pre-fill code exists in plan but may not be wired into current updateSummary()

## Session Log

### 2026-04-26
- Replaced in-place card expand with animated centered modal (backdrop fade, scale in, Escape/click-away close)
- Added picsum placeholder images + Big Buck Bunny video embeds for all 14 cards
- Built CSS device mockups for 4 Websites & Apps products with "Rimu Valley School" demo data (recap yearbook, school website, phone app, sports department portal)
- Updated hero text: "School Media Done Right" / "education.tempero.nz"
- Created CONTENT-TEMPLATE.csv for Excel-friendly content entry
- Fixed modal transparent background (--bg-surface was near-transparent)

### 2026-04-21
- Brainstormed and designed full page overhaul (spec: docs/superpowers/specs/2026-04-21-page-overhaul-design.md)
- Wrote 20-task implementation plan (docs/superpowers/plans/2026-04-21-page-overhaul.md)
- Implemented all tasks: hero, card grid, sidebar, footer, 9 creative enhancements
- Fixed JS syntax error (stray brace from extraction) and legacy CSS conflicts
- Set up Firebase Hosting (education-tempero-nz site) — accidentally deployed to default site first, resolved
- Created CONTENT-TEMPLATE.md for Joel to fill in assets

## Next Steps
1. **Joel: Fill in content** — thumbnails, YouTube IDs, showreel video, review hooks (see CONTENT-TEMPLATE.csv)
2. **Wire in real content** — replace picsum placeholders and Big Buck Bunny video IDs with Joel's actual assets
3. **Design feedback pass** — Joel to review modal UX, device mockups, and overall page flow on localhost
4. **QA pass** — test all 14 products in modal, pricing logic, volume discounts, mobile sidebar, device mockup rendering
5. **Custom domain** — connect education.tempero.nz to the Firebase hosting site
6. **Collect testimonials** — add testimonials section to footer when available
7. **SEO + analytics** — add meta tags, OG image, GA4 when ready to go public
