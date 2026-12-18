# education.tempero.nz

## Project Overview
- **Type:** Cinematic portfolio + sales page for Tempero Creations' education media services
- **Tech:** Vanilla HTML/CSS/JS (index.html + styles.css + main.js), Google Fonts (Libre Baskerville + Inter), lite-youtube-embed
- **Design:** Dark theme (#1a1a1a), Interactive Explorer journey, Intensity 4 (Expressive), creative enhancements gated behind prefers-reduced-motion
- **Hosting:** Firebase Hosting — site `education-tempero-nz` on project `tempero-nz`
- **Live URL:** https://education-tempero-nz.web.app
- **Status:** Live and iterating — pricing tweaks deployed 2026-09-24; some real images wired in, placeholders remain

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
- **All 14 products preserved exactly** — same pricing, tiers, volume discounts, custom controls (exceptions, 2026-09-24: Event Photography is $650 per event (~2hrs coverage), replacing the $150/session slider; Websites & Apps no longer show prices)
- **Web products = pricing on request** — the 4 web cards show a feature list + "Contact for pricing" mailto button (subject pre-filled per product) instead of tier grids
- **Creative enhancements are additive** — page works perfectly with reduced-motion

## Known Issues
- Some legacy CSS may still linger (old summary-line styles, budget styles) — needs QA pass
- Dead `toggleProduct()` function in main.js — leftover from old expand pattern, safe to remove
- Mailto CTA quote pre-fill code exists in plan but may not be wired into current updateSummary()
- Dead web-product pricing code in main.js (productDetails, originalPrices, selections, summary/discount/clearAll loops for recap-website, school-website, school-app, dept-portal). Null-safe and harmless, but can be removed
- `CONTENT-TEMPLATE.csv` is publicly served (not in the firebase.json ignore list)
- `Assets/Images/training` has no file extension

## Session Log

### 2026-12-18
- Fonts (Font Book): body font Inter -> Allerta (Google Fonts link, weight 400 only; Allerta has no 500/600). Libre Baskerville unchanged. Not deployed.

### 2026-11-08
- Department Portals → **Department Systems** (card, summary labels, mailto subject). Generalised to system management; dropped "Monthly support" and "Full management for your selected department"; Performing Arts no longer the lead example — so it doesn't sound like another company's product. Internal `dept-portal` keys/classes unchanged. Deployed (done from a tempero.nz session).

### 2026-09-24
- Event Photography: $150/session slider → briefly 4 tiers → settled on a single "Per Event" option at $650 (~2hrs coverage each). Sidebar shows "N events"
- Websites & Apps: replaced all 4 tier grids with feature bullet lists + "Contact for pricing" mailto CTA; new `.web-features` / `.web-contact` styles in styles.css; section subtitle updated
- Deployed 3x to Firebase (education-tempero-nz)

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
1. **Decide on "Annual subscription" tags** on the web card faces — keep or remove now pricing is hidden
2. **Hide CONTENT-TEMPLATE.csv** — add to firebase.json ignore, redeploy
3. **Clean up dead code** — web-product pricing code + `toggleProduct()` in main.js, legacy CSS
4. **Wire in remaining real content** — replace picsum placeholders + Big Buck Bunny IDs (see CONTENT-TEMPLATE.csv); fix `training` image extension
5. **QA pass** — all product modals, pricing/volume discounts, mobile sidebar, device mockups
6. **Custom domain** — connect education.tempero.nz to the Firebase site
7. **Testimonials + SEO/analytics** — testimonials section, meta/OG image, GA4
