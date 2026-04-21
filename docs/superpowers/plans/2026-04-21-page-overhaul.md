# Education.tempero.nz Page Overhaul — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform the pricing calculator into a cinematic portfolio + sales page with interactive card grid, creative animations, and preserved quote-building functionality.

**Architecture:** Split the monolithic `index.html` (4700+ lines) into `index.html` (structure), `styles.css` (design + animations), and `main.js` (all logic). The product data, state management, and pricing logic are extracted as-is into JS. The HTML is restructured into hero → media grid → divider → web dev grid → footer, with the quote sidebar remaining as a fixed panel. Creative enhancements (scroll animations, parallax, magnetic buttons, clip-mask) are layered on top and gated behind `prefers-reduced-motion`.

**Tech Stack:** Vanilla HTML/CSS/JS, CSS custom properties, IntersectionObserver API, lite-youtube-embed web component, CSS `background-clip: text`.

---

## File Structure

```
index.html          — Page structure (hero, grids, sidebar, footer, lightbox)
styles.css          — All styling: tokens, layout, cards, sidebar, animations, responsive
main.js             — Product data, state, UI logic, scroll animations, creative effects
Assets/Images/      — TC_2025_Logo.png (existing), product thumbnails (from Joel)
```

**Why not more files?** This is a static single-page site with no build tool. Three files keeps it simple and deployable anywhere. The JS is large (~500 lines) but cohesive — it's all one page's logic.

---

## Task 1: Extract CSS into `styles.css`

**Files:**
- Create: `styles.css`
- Modify: `index.html`

- [ ] **Step 1: Create `styles.css` with design tokens and base reset**

```css
/* styles.css */
:root {
    --bg-dark: #1a1a1a;
    --bg-surface: rgba(255,255,255,0.03);
    --bg-surface-hover: rgba(255,255,255,0.06);
    --border-subtle: rgba(255,255,255,0.08);
    --border-hover: rgba(255,255,255,0.15);
    --text-light: #f5f5f5;
    --text-muted: #999;
    --accent-yellow: #e8b830;
    --accent-gold: #e8c864;
    --entry-purple: #b8b4d4;
    --basic-pink: #e8b4b8;
    --standard-coral: #d4a574;
    --premium-gold: #e8c864;
    --addons-cream: #f5f0e1;
    --radius-card: 16px;
    --radius-btn: 12px;
    --shadow-bloom: 0 8px 32px rgba(232, 184, 48, 0.08);
    --transition-hover: 0.25s ease;
    --transition-reveal: 0.5s ease;
}

*,
*::before,
*::after {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Libre Baskerville', 'Book Antiqua', Palatino, serif;
    background-color: var(--bg-dark);
    color: var(--text-light);
    min-height: 100vh;
    overflow-x: hidden;
}
```

- [ ] **Step 2: Move ALL existing `<style>` content from `index.html` into `styles.css`**

Copy the full contents of the `<style>` block (lines 10-600+ in current index.html) into `styles.css` after the base reset. Then remove the `<style>...</style>` block from `index.html` and add a link tag in `<head>`:

```html
<link rel="stylesheet" href="styles.css">
```

- [ ] **Step 3: Verify the page renders identically**

Open `index.html` in the browser. Confirm all products, tiers, sidebar, and mobile layout look correct. No visual regressions.

- [ ] **Step 4: Commit**

```bash
git add styles.css index.html
git commit -m "refactor: extract CSS into styles.css"
```

---

## Task 2: Extract JS into `main.js`

**Files:**
- Create: `main.js`
- Modify: `index.html`

- [ ] **Step 1: Create `main.js` and move all script content**

Copy the entire contents of the `<script>...</script>` block from `index.html` into `main.js`. This includes:
- `productDetails` object
- `selections` state object
- `originalPrices` object
- `trainingPrices` object
- All functions: `toggleMobileQuote`, `toggleProduct`, `showInfo`, `closeLightbox`, `changeTierQty`, `changeProductionQty`, `updateCampaigns`, `toggleOurselvesCampaign`, `toggleTestimonialsCampaign`, `updateSports`, `updateArts`, `toggleArtsPackage`, `toggleSportsPackage`, `togglePhotography`, `updatePhotography`, `togglePosters`, `updatePosters`, `toggleTraining`, `updateTraining`, `toggleMusicVideo`, `updateMusicVideo`, `countBonusEvents`, `updateSummary`, `applyDiscount`, `updateAllPricesWithDiscount`, `updateBudgetDisplay`, `removeTier`, `removeProduction`, `removeProduct`
- The `document.addEventListener('click', ...)` for closing the panel

- [ ] **Step 2: Remove `<script>` block from `index.html` and add script tag**

Replace the `<script>...</script>` block with:

```html
<script src="main.js"></script>
```

Place it just before `</body>`.

- [ ] **Step 3: Verify all interactions work**

Open in browser. Test:
- Expand/collapse product cards
- Add items to quote (tier buttons, campaigns, sports, training, etc.)
- Volume discount applies at 3+ items
- Mobile quote button opens/closes sidebar
- Lightbox info popup works
- Remove items from quote

- [ ] **Step 4: Commit**

```bash
git add main.js index.html
git commit -m "refactor: extract JS into main.js"
```

---

## Task 3: Restructure HTML — Hero Section

**Files:**
- Modify: `index.html`

- [ ] **Step 1: Replace the current header/title area with hero section**

Replace the current logo + h1 + subtitle at the top of the page with:

```html
<section class="hero" id="hero" aria-label="Tempero Creations showreel">
    <div class="hero__video-wrap">
        <!-- Placeholder: Joel will provide YouTube ID or MP4 -->
        <video class="hero__video" autoplay muted loop playsinline>
            <source src="Assets/showreel.mp4" type="video/mp4">
        </video>
    </div>
    <div class="hero__content">
        <h1 class="hero__title" aria-label="Media in Education">
            <span class="hero__title-text">Media in Education</span>
        </h1>
        <p class="hero__subtitle">Capturing your school's story through cinematic video & photography</p>
    </div>
</section>
```

- [ ] **Step 2: Add hero styles to `styles.css`**

```css
/* === HERO === */
.hero {
    position: relative;
    height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
}

.hero__video-wrap {
    position: absolute;
    inset: 0;
    z-index: 0;
}

.hero__video {
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0.6;
}

.hero__content {
    position: relative;
    z-index: 1;
    text-align: center;
    padding: 0 20px;
}

.hero__title {
    font-size: clamp(3rem, 8vw, 6rem);
    font-weight: 400;
    letter-spacing: 0.02em;
    margin-bottom: 16px;
}

.hero__title-text {
    background: linear-gradient(135deg, var(--accent-yellow), var(--accent-gold));
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
}

.hero__subtitle {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
    font-size: clamp(1rem, 2vw, 1.25rem);
    color: var(--text-muted);
    max-width: 600px;
    margin: 0 auto;
}
```

- [ ] **Step 3: Verify hero renders full-viewport with gradient text fallback**

Open in browser. The hero should fill the viewport. Without the video file, the background will be dark — that's fine for now. The title should show gold gradient text.

- [ ] **Step 4: Commit**

```bash
git add index.html styles.css
git commit -m "feat: add hero section with video background structure"
```

---

## Task 4: Restructure HTML — Product Card Grid

**Files:**
- Modify: `index.html`
- Modify: `styles.css`

- [ ] **Step 1: Create the page layout wrapper**

Wrap all content below the hero in a new structure. Replace the current `.calculator-grid` with:

```html
<div class="page-layout">
    <main class="main-content">
        <section class="product-section" id="media-section" aria-labelledby="media-heading">
            <h2 class="section-heading" id="media-heading">Media Production</h2>
            <div class="card-grid" id="media-grid">
                <!-- 10 product cards go here -->
            </div>
        </section>

        <div class="section-divider" aria-hidden="true"></div>

        <section class="product-section" id="web-section" aria-labelledby="web-heading">
            <h2 class="section-heading" id="web-heading">Websites & Apps</h2>
            <p class="section-subtitle">Custom-built digital products with annual subscription</p>
            <div class="card-grid" id="web-grid">
                <!-- 4 product cards go here -->
            </div>
        </section>

        <footer class="site-footer">
            <h2 class="footer__cta-text">Ready to capture your school's story?</h2>
            <a href="mailto:joel@tempero.nz" class="footer__cta-btn">Get in touch</a>
            <img src="Assets/Images/TC_2025_Logo.png" alt="Tempero Creations" class="footer__logo">
        </footer>
    </main>

    <aside class="quote-sidebar" id="summary-panel" aria-label="Your quote" aria-live="polite">
        <!-- Quote sidebar content (preserved from current) -->
    </aside>
</div>
```

- [ ] **Step 2: Convert each product from the current accordion to a card**

Each product card follows this pattern. Here's the first one (End of Year Highlights) as the template — all 14 follow the same structure:

```html
<article class="product-card" data-product="eoy-highlights" tabindex="0" role="button" aria-expanded="false">
    <div class="card__face">
        <div class="card__thumbnail">
            <img src="Assets/Images/placeholder-eoy.jpg" alt="" loading="lazy">
            <span class="card__media-indicator" aria-hidden="true">▶</span>
        </div>
        <h3 class="card__title">End of Year Highlights</h3>
        <p class="card__hook">A school year of moments, one cinematic film</p>
    </div>
    <div class="card__expanded" aria-hidden="true">
        <div class="card__video-embed">
            <lite-youtube videoid="YOUTUBE_ID_HERE" playlabel="Watch End of Year Highlights example"></lite-youtube>
        </div>
        <p class="card__description">A school year is full of moments that deserve to be remembered! A highlights film brings those memories together into one tight showcase, giving students, families, and staff a chance to look back, celebrate growth, and feel connected. These end of year recaps become part of the school's legacy, and immortalise its story.</p>
        <div class="card__tiers">
            <button class="tier-btn" data-product="eoy-highlights" data-tier="Entry" style="--tier-color: var(--entry-purple)">
                <span class="tier-name">Entry</span>
                <span class="tier-price">$850</span>
                <span class="tier-info-btn" onclick="event.stopPropagation(); showInfo('eoy-highlights', 'Entry')" aria-label="Details about Entry tier">i</span>
                <div class="tier-qty">
                    <button class="qty-btn" onclick="event.stopPropagation(); changeTierQty('eoy-highlights', 'Entry', 850, -1)" aria-label="Decrease quantity">−</button>
                    <span id="qty-eoy-highlights-Entry">0</span>
                    <button class="qty-btn" onclick="event.stopPropagation(); changeTierQty('eoy-highlights', 'Entry', 850, 1)" aria-label="Increase quantity">+</button>
                </div>
            </button>
            <button class="tier-btn" data-product="eoy-highlights" data-tier="Basic" style="--tier-color: var(--basic-pink)">
                <span class="tier-name">Basic</span>
                <span class="tier-price">$1,750</span>
                <span class="tier-info-btn" onclick="event.stopPropagation(); showInfo('eoy-highlights', 'Basic')" aria-label="Details about Basic tier">i</span>
                <div class="tier-qty">
                    <button class="qty-btn" onclick="event.stopPropagation(); changeTierQty('eoy-highlights', 'Basic', 1750, -1)" aria-label="Decrease quantity">−</button>
                    <span id="qty-eoy-highlights-Basic">0</span>
                    <button class="qty-btn" onclick="event.stopPropagation(); changeTierQty('eoy-highlights', 'Basic', 1750, 1)" aria-label="Increase quantity">+</button>
                </div>
            </button>
            <button class="tier-btn" data-product="eoy-highlights" data-tier="Standard" style="--tier-color: var(--standard-coral)">
                <span class="tier-name">Standard</span>
                <span class="tier-price">$3,000</span>
                <span class="tier-info-btn" onclick="event.stopPropagation(); showInfo('eoy-highlights', 'Standard')" aria-label="Details about Standard tier">i</span>
                <div class="tier-qty">
                    <button class="qty-btn" onclick="event.stopPropagation(); changeTierQty('eoy-highlights', 'Standard', 3000, -1)" aria-label="Decrease quantity">−</button>
                    <span id="qty-eoy-highlights-Standard">0</span>
                    <button class="qty-btn" onclick="event.stopPropagation(); changeTierQty('eoy-highlights', 'Standard', 3000, 1)" aria-label="Increase quantity">+</button>
                </div>
            </button>
            <button class="tier-btn" data-product="eoy-highlights" data-tier="Premium" style="--tier-color: var(--premium-gold)">
                <span class="tier-name">Premium</span>
                <span class="tier-price">$4,500</span>
                <span class="tier-info-btn" onclick="event.stopPropagation(); showInfo('eoy-highlights', 'Premium')" aria-label="Details about Premium tier">i</span>
                <div class="tier-qty">
                    <button class="qty-btn" onclick="event.stopPropagation(); changeTierQty('eoy-highlights', 'Premium', 4500, -1)" aria-label="Decrease quantity">−</button>
                    <span id="qty-eoy-highlights-Premium">0</span>
                    <button class="qty-btn" onclick="event.stopPropagation(); changeTierQty('eoy-highlights', 'Premium', 4500, 1)" aria-label="Increase quantity">+</button>
                </div>
            </button>
        </div>
    </div>
</article>
```

Repeat this pattern for all 14 products. Products with custom controls (Sports, Arts, Photography, Posters, Training, Music Video, Campaigns) keep their existing slider/checkbox UI inside `card__expanded` instead of the tier buttons — wrap the existing control HTML in `<div class="card__custom-controls">...</div>`.

- [ ] **Step 3: Add card grid and card styles to `styles.css`**

```css
/* === PAGE LAYOUT === */
.page-layout {
    display: grid;
    grid-template-columns: 1fr 380px;
    gap: 40px;
    max-width: 1400px;
    margin: 0 auto;
    padding: 60px 20px;
}

@media (max-width: 1024px) {
    .page-layout {
        grid-template-columns: 1fr;
    }
}

/* === SECTION === */
.product-section {
    margin-bottom: 80px;
}

.section-heading {
    font-size: clamp(2rem, 4vw, 3rem);
    font-weight: 400;
    margin-bottom: 8px;
    color: var(--text-light);
}

.section-subtitle {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
    color: var(--text-muted);
    font-size: 1rem;
    margin-bottom: 40px;
}

/* === CARD GRID === */
.card-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
}

@media (max-width: 900px) {
    .card-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 560px) {
    .card-grid {
        grid-template-columns: 1fr;
    }
}

/* === PRODUCT CARD === */
.product-card {
    background: var(--bg-surface);
    border: 1px solid var(--border-subtle);
    border-radius: var(--radius-card);
    overflow: hidden;
    cursor: pointer;
    transition: transform var(--transition-hover), box-shadow var(--transition-hover), border-color var(--transition-hover);
}

.product-card:hover {
    transform: translateY(-2px);
    box-shadow: var(--shadow-bloom);
    border-color: var(--border-hover);
}

.product-card[aria-expanded="true"] {
    grid-column: 1 / -1;
    cursor: default;
}

.card__face {
    position: relative;
}

.card__thumbnail {
    position: relative;
    aspect-ratio: 16/9;
    overflow: hidden;
    border-radius: var(--radius-card) var(--radius-card) 0 0;
}

.card__thumbnail img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform var(--transition-hover);
}

.product-card:hover .card__thumbnail img {
    transform: scale(1.03);
}

.card__media-indicator {
    position: absolute;
    bottom: 12px;
    right: 12px;
    background: rgba(0,0,0,0.6);
    color: white;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.75rem;
}

.card__title {
    font-size: 1.1rem;
    font-weight: 400;
    padding: 16px 16px 4px;
}

.card__hook {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
    font-size: 0.85rem;
    color: var(--text-muted);
    padding: 0 16px 16px;
}

/* === EXPANDED CARD === */
.card__expanded {
    display: none;
    padding: 24px;
    border-top: 1px solid var(--border-subtle);
}

.product-card[aria-expanded="true"] .card__expanded {
    display: block;
}

.card__video-embed {
    margin-bottom: 20px;
    border-radius: 8px;
    overflow: hidden;
}

.card__description {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
    color: var(--text-muted);
    font-size: 0.9rem;
    line-height: 1.6;
    margin-bottom: 24px;
}

.card__tiers {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
    gap: 12px;
}
```

- [ ] **Step 4: Add subscription tag for web dev cards**

```css
.card__subscription-tag {
    display: inline-block;
    background: rgba(232, 184, 48, 0.15);
    color: var(--accent-gold);
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
    font-size: 0.7rem;
    padding: 2px 8px;
    border-radius: 4px;
    margin: 0 16px 12px;
}
```

In the HTML for web dev cards, add after `card__hook`:
```html
<span class="card__subscription-tag">Annual subscription</span>
```

- [ ] **Step 5: Verify the grid layout renders correctly**

Open in browser. Cards should display in a 3-column grid on desktop, 2 on tablet, 1 on mobile. Clicking a card does nothing yet (expand logic comes in Task 5).

- [ ] **Step 6: Commit**

```bash
git add index.html styles.css
git commit -m "feat: restructure HTML into card grid layout with media/web sections"
```

---

## Task 5: Card Expand/Collapse Logic

**Files:**
- Modify: `main.js`

- [ ] **Step 1: Add card expand/collapse handler**

Add to the top of `main.js`, replacing the old `toggleProduct` function:

```javascript
// Card expand/collapse
function toggleCard(card) {
    const isExpanded = card.getAttribute('aria-expanded') === 'true';
    
    // Collapse any other expanded card in the same grid
    const grid = card.closest('.card-grid');
    const expandedCard = grid.querySelector('[aria-expanded="true"]');
    if (expandedCard && expandedCard !== card) {
        expandedCard.setAttribute('aria-expanded', 'false');
        expandedCard.querySelector('.card__expanded').setAttribute('aria-hidden', 'true');
    }
    
    // Toggle this card
    card.setAttribute('aria-expanded', String(!isExpanded));
    card.querySelector('.card__expanded').setAttribute('aria-hidden', String(isExpanded));
    
    // Focus management for keyboard users
    if (!isExpanded) {
        const expanded = card.querySelector('.card__expanded');
        expanded.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

// Attach click/keyboard listeners to all product cards
document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', (e) => {
        // Don't toggle if clicking interactive elements inside expanded area
        if (e.target.closest('.card__expanded') && !e.target.closest('.card__face')) return;
        if (e.target.closest('.tier-btn, .qty-btn, .tier-info-btn, input, select, label')) return;
        toggleCard(card);
    });
    
    card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            if (!e.target.closest('.card__expanded')) {
                e.preventDefault();
                toggleCard(card);
            }
        }
    });
});
```

- [ ] **Step 2: Remove old `toggleProduct` function and `onclick` handlers from HTML**

Remove the old `onclick="toggleProduct(this)"` from product headers in `index.html`. The new event listeners handle it.

- [ ] **Step 3: Test expand/collapse**

Open browser. Click a card — it should expand to full-width, showing the tier controls. Click another card — the first collapses. Press Enter/Space on a focused card — same behaviour.

- [ ] **Step 4: Commit**

```bash
git add main.js index.html
git commit -m "feat: add card expand/collapse with keyboard support"
```

---

## Task 6: Quote Sidebar Restructure

**Files:**
- Modify: `index.html`
- Modify: `styles.css`

- [ ] **Step 1: Update sidebar HTML structure**

The sidebar keeps its current content but gets a new wrapper for the collapsible behaviour:

```html
<aside class="quote-sidebar" id="summary-panel" aria-label="Your quote">
    <div class="quote-sidebar__header">
        <h2 class="quote-sidebar__title">Your Quote</h2>
        <button class="quote-sidebar__collapse" aria-label="Close quote panel" onclick="toggleMobileQuote()">×</button>
    </div>
    <div class="quote-sidebar__items" id="summary-items" aria-live="polite">
        <div class="summary-empty">Select products to build your quote</div>
    </div>
    <div class="quote-sidebar__totals">
        <div class="summary-line">
            <span>Subtotal</span>
            <span id="subtotal-amount">$0</span>
        </div>
        <div class="summary-line" id="discount-line" style="display:none;">
            <span id="discount-label">Discount</span>
            <span id="discount-amount">$0</span>
        </div>
        <div class="summary-line" id="discounted-subtotal-line" style="display:none;">
            <span>After discount</span>
            <span id="discounted-subtotal-amount">$0</span>
        </div>
        <div class="summary-line">
            <span>GST (15%)</span>
            <span id="gst-amount">$0</span>
        </div>
        <div class="summary-line summary-total">
            <span>Total</span>
            <span id="total-amount">$0</span>
        </div>
    </div>
    <a class="quote-sidebar__cta" id="quote-cta" href="mailto:joel@tempero.nz">Get in touch</a>
    <p class="quote-sidebar__gst-note">All prices are GST exclusive</p>
</aside>

<button class="mobile-quote-btn" id="mobile-quote-btn" onclick="toggleMobileQuote()" aria-label="Open quote panel">
    <span>Your Quote</span>
    <span id="mobile-quote-total">$0</span>
</button>
```

- [ ] **Step 2: Add sidebar styles**

```css
/* === QUOTE SIDEBAR === */
.quote-sidebar {
    position: sticky;
    top: 20px;
    height: fit-content;
    max-height: calc(100vh - 40px);
    overflow-y: auto;
    background: var(--bg-surface);
    border: 1px solid var(--border-subtle);
    border-radius: var(--radius-card);
    padding: 24px;
}

.quote-sidebar__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
}

.quote-sidebar__title {
    font-size: 1.3rem;
    font-weight: 400;
}

.quote-sidebar__collapse {
    display: none;
    background: none;
    border: none;
    color: var(--text-muted);
    font-size: 1.5rem;
    cursor: pointer;
}

.quote-sidebar__totals {
    border-top: 1px solid var(--border-subtle);
    padding-top: 16px;
    margin-top: 16px;
}

.summary-line {
    display: flex;
    justify-content: space-between;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
    font-size: 0.9rem;
    color: var(--text-muted);
    margin-bottom: 8px;
}

.summary-total {
    font-size: 1.1rem;
    color: var(--text-light);
    font-weight: 700;
    margin-top: 12px;
    padding-top: 12px;
    border-top: 1px solid var(--border-subtle);
}

.quote-sidebar__cta {
    display: block;
    text-align: center;
    background: var(--accent-yellow);
    color: var(--bg-dark);
    padding: 14px;
    border-radius: var(--radius-btn);
    text-decoration: none;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
    font-weight: 600;
    margin-top: 20px;
    transition: transform var(--transition-hover);
}

.quote-sidebar__cta:hover {
    transform: scale(1.02);
}

.quote-sidebar__gst-note {
    text-align: center;
    font-size: 0.75rem;
    color: var(--text-muted);
    margin-top: 12px;
}

/* Mobile sidebar */
@media (max-width: 1024px) {
    .quote-sidebar {
        position: fixed;
        top: 0;
        right: -400px;
        width: min(380px, 90vw);
        height: 100vh;
        max-height: 100vh;
        border-radius: var(--radius-card) 0 0 var(--radius-card);
        z-index: 1000;
        transition: right 0.3s ease;
    }

    .quote-sidebar.open {
        right: 0;
    }

    .quote-sidebar__collapse {
        display: block;
    }
}

.mobile-quote-btn {
    display: none;
    position: fixed;
    bottom: 20px;
    right: 20px;
    background: var(--accent-yellow);
    color: var(--bg-dark);
    border: none;
    border-radius: 50px;
    padding: 12px 20px;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
    font-weight: 600;
    cursor: pointer;
    z-index: 999;
    box-shadow: 0 4px 20px rgba(0,0,0,0.3);
}

@media (max-width: 1024px) {
    .mobile-quote-btn {
        display: flex;
        gap: 8px;
        align-items: center;
    }
}
```

- [ ] **Step 3: Update the mailto CTA to include quote summary**

Add to `main.js` within `updateSummary()`, after the totals are calculated:

```javascript
// Update mailto with quote summary
const ctaLink = document.getElementById('quote-cta');
if (ctaLink && hasItems) {
    const itemLines = [];
    // Build plain-text summary from current selections
    document.querySelectorAll('#summary-items .summary-item').forEach(item => {
        const name = item.querySelector('.summary-item-name')?.textContent || '';
        const tier = item.querySelector('.summary-item-tier')?.textContent || '';
        const price = item.querySelector('.summary-item-price')?.textContent || '';
        itemLines.push(`${name} - ${tier}: ${price}`);
    });
    const body = encodeURIComponent(
        `Hi Joel,\n\nI'd like to discuss the following services:\n\n${itemLines.join('\n')}\n\nSubtotal: ${subtotalEl.textContent}\nTotal (incl GST): ${totalEl.textContent}\n\nThanks!`
    );
    ctaLink.href = `mailto:joel@tempero.nz?subject=${encodeURIComponent('Media in Education - Quote Request')}&body=${body}`;
}
```

- [ ] **Step 4: Verify sidebar displays, mobile toggle works, mailto populates**

Test on desktop (sidebar visible) and narrow viewport (sidebar hidden, floating button visible, slides in on tap).

- [ ] **Step 5: Commit**

```bash
git add index.html styles.css main.js
git commit -m "feat: restructure quote sidebar with mobile slide-in and mailto CTA"
```

---

## Task 7: Section Divider & Footer

**Files:**
- Modify: `styles.css`

- [ ] **Step 1: Add section divider styles**

```css
/* === SECTION DIVIDER === */
.section-divider {
    height: 120px;
    position: relative;
    margin: 40px 0;
    background: linear-gradient(180deg, var(--bg-dark) 0%, #1e1e22 50%, var(--bg-dark) 100%);
    overflow: hidden;
}

.section-divider::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, var(--accent-yellow), transparent);
    opacity: 0.3;
}
```

- [ ] **Step 2: Add footer styles**

```css
/* === FOOTER === */
.site-footer {
    text-align: center;
    padding: 80px 20px;
    margin-top: 80px;
    border-top: 1px solid var(--border-subtle);
}

.footer__cta-text {
    font-size: clamp(1.5rem, 3vw, 2.5rem);
    font-weight: 400;
    margin-bottom: 24px;
}

.footer__cta-btn {
    display: inline-block;
    background: var(--accent-yellow);
    color: var(--bg-dark);
    padding: 16px 40px;
    border-radius: var(--radius-btn);
    text-decoration: none;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
    font-weight: 600;
    font-size: 1.1rem;
    margin-bottom: 40px;
    transition: transform var(--transition-hover);
}

.footer__cta-btn:hover {
    transform: scale(1.03);
}

.footer__logo {
    display: block;
    margin: 0 auto;
    max-height: 60px;
    opacity: 0.7;
}
```

- [ ] **Step 3: Verify divider and footer render**

Check the golden line divider appears between sections, and the footer CTA + logo are centred at the bottom.

- [ ] **Step 4: Commit**

```bash
git add styles.css
git commit -m "feat: add section divider and footer styles"
```

---

## Task 8: Creative Enhancement — Background Texture

**Files:**
- Modify: `styles.css`

- [ ] **Step 1: Add film grain noise overlay to body**

```css
body::before {
    content: '';
    position: fixed;
    inset: 0;
    z-index: 9999;
    pointer-events: none;
    opacity: 0.015;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
}

@media (prefers-reduced-motion: reduce) {
    body::before {
        display: none;
    }
}
```

- [ ] **Step 2: Verify — barely visible grain over the dark background**

Open browser. You should see a very subtle noise texture. It should NOT interfere with readability.

- [ ] **Step 3: Commit**

```bash
git add styles.css
git commit -m "feat: add subtle film grain background texture"
```

---

## Task 9: Creative Enhancement — Card Hover (Film Grain + Breathe)

**Files:**
- Modify: `styles.css`

- [ ] **Step 1: Add film grain overlay on card hover**

```css
.card__thumbnail::after {
    content: '';
    position: absolute;
    inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 128 128' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.2' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    opacity: 0;
    transition: opacity var(--transition-hover);
    mix-blend-mode: overlay;
    pointer-events: none;
}

.product-card:hover .card__thumbnail::after {
    opacity: 0.15;
}

@media (prefers-reduced-motion: reduce) {
    .product-card:hover {
        transform: none;
    }
    .product-card:hover .card__thumbnail img {
        transform: none;
    }
    .card__thumbnail::after {
        display: none;
    }
}
```

- [ ] **Step 2: Verify hover effect**

Hover over a card — thumbnail should scale slightly (1.03x from Task 4 styles), film grain overlay fades in, card lifts with shadow.

- [ ] **Step 3: Commit**

```bash
git add styles.css
git commit -m "feat: add film grain overlay and breathe effect on card hover"
```

---

## Task 10: Creative Enhancement — Scroll Reveal (Staggered Card Entrance)

**Files:**
- Modify: `main.js`
- Modify: `styles.css`

- [ ] **Step 1: Add reveal CSS classes**

```css
/* === SCROLL REVEAL === */
.reveal {
    opacity: 0;
    transform: translateY(24px);
    transition: opacity 0.5s ease, transform 0.5s ease;
}

.reveal.revealed {
    opacity: 1;
    transform: translateY(0);
}

@media (prefers-reduced-motion: reduce) {
    .reveal {
        opacity: 1;
        transform: none;
        transition: none;
    }
}
```

- [ ] **Step 2: Add IntersectionObserver for staggered entrance**

Add to `main.js`:

```javascript
// Staggered scroll reveal
function initScrollReveal() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const cards = document.querySelectorAll('.product-card');
    cards.forEach(card => card.classList.add('reveal'));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            
            const card = entry.target;
            const grid = card.closest('.card-grid');
            const siblings = Array.from(grid.querySelectorAll('.reveal:not(.revealed)'));
            const visibleBatch = siblings.filter(sibling => {
                const rect = sibling.getBoundingClientRect();
                return rect.top < window.innerHeight;
            });

            visibleBatch.forEach((sibling, i) => {
                const delay = Math.min(i * 100, 300);
                sibling.style.transitionDelay = `${delay}ms`;
                sibling.classList.add('revealed');
            });

            observer.unobserve(card);
        });
    }, { threshold: 0.1 });

    cards.forEach(card => observer.observe(card));
}

document.addEventListener('DOMContentLoaded', initScrollReveal);
```

- [ ] **Step 3: Verify cards fade in as you scroll**

Scroll down to the grid. Cards should appear in staggered groups (3-4 at a time, 100ms offsets between each).

- [ ] **Step 4: Commit**

```bash
git add main.js styles.css
git commit -m "feat: add staggered scroll reveal for product cards"
```

---

## Task 11: Creative Enhancement — Expand Cascade

**Files:**
- Modify: `main.js`
- Modify: `styles.css`

- [ ] **Step 1: Add cascade animation classes**

```css
/* === EXPAND CASCADE === */
.card__expanded .card__video-embed,
.card__expanded .card__description,
.card__expanded .card__tiers,
.card__expanded .card__custom-controls {
    opacity: 0;
    transform: translateY(12px);
    transition: opacity 0.3s ease, transform 0.3s ease;
}

.product-card[aria-expanded="true"] .card__video-embed {
    opacity: 1;
    transform: translateY(0);
    transition-delay: 0ms;
}

.product-card[aria-expanded="true"] .card__description {
    opacity: 1;
    transform: translateY(0);
    transition-delay: 150ms;
}

.product-card[aria-expanded="true"] .card__tiers,
.product-card[aria-expanded="true"] .card__custom-controls {
    opacity: 1;
    transform: translateY(0);
    transition-delay: 300ms;
}

@media (prefers-reduced-motion: reduce) {
    .card__expanded .card__video-embed,
    .card__expanded .card__description,
    .card__expanded .card__tiers,
    .card__expanded .card__custom-controls {
        opacity: 1;
        transform: none;
        transition: none;
    }
}
```

- [ ] **Step 2: Verify cascade on expand**

Click a card — video embed appears first, then description fades up, then tier buttons cascade in. Total animation ~450ms.

- [ ] **Step 3: Commit**

```bash
git add styles.css
git commit -m "feat: add content cascade animation on card expand"
```

---

## Task 12: Creative Enhancement — Hero Cinematic Zoom Pull

**Files:**
- Modify: `main.js`
- Modify: `styles.css`

- [ ] **Step 1: Add zoom pull styles**

```css
/* === HERO ZOOM PULL === */
.hero {
    position: relative;
    height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    will-change: transform;
}

.hero--scrolling .hero__video-wrap {
    transition: transform 0.1s linear;
}

@media (prefers-reduced-motion: reduce) {
    .hero__video-wrap {
        transform: none !important;
    }
}
```

- [ ] **Step 2: Add scroll-driven zoom JS**

Add to `main.js`:

```javascript
// Hero cinematic zoom pull
function initHeroZoom() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const hero = document.getElementById('hero');
    if (!hero) return;
    const videoWrap = hero.querySelector('.hero__video-wrap');
    const heroContent = hero.querySelector('.hero__content');

    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                const scrollY = window.scrollY;
                const heroHeight = hero.offsetHeight;

                if (scrollY < heroHeight) {
                    const progress = scrollY / heroHeight;
                    const scale = 1 - (progress * 0.15); // scale from 1 to 0.85
                    const opacity = 1 - (progress * 0.8);
                    
                    videoWrap.style.transform = `scale(${scale})`;
                    heroContent.style.opacity = opacity;
                    heroContent.style.transform = `translateY(${scrollY * 0.3}px)`;
                }
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });
}

document.addEventListener('DOMContentLoaded', initHeroZoom);
```

- [ ] **Step 3: Verify scroll pulls back from hero**

Scroll down from the top — the hero video should scale down slightly and the text fades out, as if you're pulling back from a cinema screen.

- [ ] **Step 4: Commit**

```bash
git add main.js styles.css
git commit -m "feat: add cinematic zoom pull effect on hero scroll"
```

---

## Task 13: Creative Enhancement — Video Clip Mask Title

**Files:**
- Modify: `styles.css`
- Modify: `index.html`

- [ ] **Step 1: Update hero title HTML for clip mask**

Update the hero title in `index.html`:

```html
<h1 class="hero__title" aria-label="Media in Education">
    <span class="hero__title-text">Media in<br>Education</span>
</h1>
```

- [ ] **Step 2: Add clip-mask CSS**

```css
/* === VIDEO CLIP MASK TITLE === */
.hero__title-text {
    position: relative;
    background: linear-gradient(135deg, var(--accent-yellow), var(--accent-gold));
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    line-height: 1.1;
}

@supports (-webkit-background-clip: text) {
    @media (prefers-reduced-motion: no-preference) {
        .hero__title-text {
            background: none;
            -webkit-background-clip: unset;
            background-clip: unset;
            color: transparent;
            -webkit-text-stroke: 0;
        }
        
        .hero__title {
            position: relative;
            overflow: hidden;
        }

        .hero__title::before {
            content: '';
            position: absolute;
            inset: 0;
            background: inherit;
            z-index: -1;
        }

        .hero__title-text {
            background: url('') center/cover no-repeat;
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
        }
    }
}
```

Note: The actual video-as-text-fill requires a `<video>` element positioned behind with `mix-blend-mode`. Since we're keeping this performant and the video is already in the hero, we use the gold gradient as the primary treatment and enhance with the video showing through the text when the video loads:

```css
@media (prefers-reduced-motion: no-preference) {
    .hero__title {
        position: relative;
        mix-blend-mode: screen;
    }
    
    .hero__title-text {
        background: var(--bg-dark);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        -webkit-text-stroke: 0.5px rgba(232, 184, 48, 0.3);
    }
}
```

Actually, the cleanest approach for video-in-text with vanilla CSS:

```css
@media (prefers-reduced-motion: no-preference) {
    .hero {
        --clip-fallback: linear-gradient(135deg, var(--accent-yellow), var(--accent-gold));
    }

    .hero__title-text {
        background: var(--clip-fallback);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
    }
    
    .hero.video-loaded .hero__title-text {
        mix-blend-mode: difference;
        background: white;
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
    }
}
```

- [ ] **Step 3: Add JS to detect video load and apply class**

Add to `main.js`:

```javascript
// Video clip mask - add class when video is playing
function initVideoClipMask() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const hero = document.getElementById('hero');
    const video = hero?.querySelector('.hero__video');
    if (!video) return;

    video.addEventListener('playing', () => {
        hero.classList.add('video-loaded');
    });
}

document.addEventListener('DOMContentLoaded', initVideoClipMask);
```

- [ ] **Step 4: Verify — gold gradient shows by default, video shows through text when video plays**

Without a video file, the title shows gold gradient (the fallback). This is correct for now.

- [ ] **Step 5: Commit**

```bash
git add index.html styles.css main.js
git commit -m "feat: add video clip-mask title with gold gradient fallback"
```

---

## Task 14: Creative Enhancement — Magnetic Buttons

**Files:**
- Modify: `main.js`

- [ ] **Step 1: Add magnetic button effect**

```javascript
// Magnetic CTA buttons
function initMagneticButtons() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if ('ontouchstart' in window) return; // skip on touch devices

    const buttons = document.querySelectorAll('.quote-sidebar__cta, .footer__cta-btn, .tier-btn');

    buttons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            btn.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = '';
        });
    });
}

document.addEventListener('DOMContentLoaded', initMagneticButtons);
```

- [ ] **Step 2: Verify magnetic effect on CTA buttons**

Hover near a CTA button — it should lean slightly toward the cursor. Moving away resets it.

- [ ] **Step 3: Commit**

```bash
git add main.js
git commit -m "feat: add magnetic pull effect on CTA buttons"
```

---

## Task 15: Creative Enhancement — Parallax Section Headings

**Files:**
- Modify: `main.js`

- [ ] **Step 1: Add parallax for section headings**

```javascript
// Parallax section headings
function initParallaxHeadings() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const headings = document.querySelectorAll('.section-heading');
    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                headings.forEach(heading => {
                    const rect = heading.getBoundingClientRect();
                    if (rect.top < window.innerHeight && rect.bottom > 0) {
                        const progress = (window.innerHeight - rect.top) / (window.innerHeight + heading.offsetHeight);
                        heading.style.transform = `translateY(${(progress - 0.5) * -20}px)`;
                    }
                });
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });
}

document.addEventListener('DOMContentLoaded', initParallaxHeadings);
```

- [ ] **Step 2: Verify headings have subtle offset**

Scroll through the page — "Media Production" and "Websites & Apps" headings should scroll slightly slower than the surrounding content (offset of ~20px range).

- [ ] **Step 3: Commit**

```bash
git add main.js
git commit -m "feat: add parallax depth effect on section headings"
```

---

## Task 16: Creative Enhancement — Quote Add Animation

**Files:**
- Modify: `main.js`
- Modify: `styles.css`

- [ ] **Step 1: Add pulse animation CSS**

```css
/* === QUOTE ADD ANIMATION === */
@keyframes sidebar-pulse {
    0% { box-shadow: 0 0 0 0 rgba(232, 184, 48, 0.4); }
    70% { box-shadow: 0 0 0 8px rgba(232, 184, 48, 0); }
    100% { box-shadow: 0 0 0 0 rgba(232, 184, 48, 0); }
}

.quote-sidebar.pulse {
    animation: sidebar-pulse 0.6s ease;
}

@keyframes total-bump {
    0% { transform: scale(1); }
    50% { transform: scale(1.15); }
    100% { transform: scale(1); }
}

.summary-total .bump {
    animation: total-bump 0.3s ease;
}

@media (prefers-reduced-motion: reduce) {
    .quote-sidebar.pulse,
    .summary-total .bump {
        animation: none;
    }
}
```

- [ ] **Step 2: Trigger pulse in updateSummary()**

In `main.js`, at the end of `updateSummary()`, add:

```javascript
// Pulse sidebar when items change
const sidebar = document.getElementById('summary-panel');
if (hasItems) {
    sidebar.classList.remove('pulse');
    void sidebar.offsetWidth; // force reflow to restart animation
    sidebar.classList.add('pulse');
    
    // Bump the total number
    const totalSpan = totalEl;
    totalSpan.classList.remove('bump');
    void totalSpan.offsetWidth;
    totalSpan.classList.add('bump');
}
```

- [ ] **Step 3: Verify — adding an item pulses the sidebar and bumps the total**

Add an item to quote. The sidebar should flash with a gold glow and the total should briefly scale up.

- [ ] **Step 4: Commit**

```bash
git add main.js styles.css
git commit -m "feat: add pulse animation when adding items to quote"
```

---

## Task 17: Add lite-youtube-embed

**Files:**
- Modify: `index.html`

- [ ] **Step 1: Add lite-youtube-embed from CDN**

Add to `<head>` in `index.html`:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/lite-youtube-embed@0.3.3/src/lite-yt-embed.min.css">
<script src="https://cdn.jsdelivr.net/npm/lite-youtube-embed@0.3.3/src/lite-yt-embed.min.js" defer></script>
```

- [ ] **Step 2: Verify lite-youtube component works**

Add a test embed in one card's expanded area:

```html
<lite-youtube videoid="dQw4w9WgXcQ" playlabel="Test video"></lite-youtube>
```

Open browser, expand the card, confirm the YouTube thumbnail shows and clicking it loads the iframe.

- [ ] **Step 3: Remove test embed, commit**

Remove the test videoid and leave the placeholder `YOUTUBE_ID_HERE` values for Joel to fill in.

```bash
git add index.html
git commit -m "feat: add lite-youtube-embed for lazy video loading"
```

---

## Task 18: Lightbox Preservation

**Files:**
- Modify: `index.html`
- Modify: `styles.css`

- [ ] **Step 1: Keep lightbox HTML and restyle**

The existing lightbox stays in the HTML (it's used for tier detail popups). Ensure the lightbox markup is present at the end of `<body>`:

```html
<div class="lightbox" id="lightbox" onclick="closeLightbox(event)" role="dialog" aria-modal="true" aria-labelledby="lightbox-title">
    <div class="lightbox__content">
        <h3 id="lightbox-title" class="lightbox__title"></h3>
        <p id="lightbox-price" class="lightbox__price"></p>
        <ul id="lightbox-details" class="lightbox__details"></ul>
        <button class="lightbox__close" onclick="closeLightbox()" aria-label="Close">×</button>
    </div>
</div>
```

- [ ] **Step 2: Add/update lightbox styles**

```css
/* === LIGHTBOX === */
.lightbox {
    display: none;
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.8);
    backdrop-filter: blur(4px);
    z-index: 2000;
    align-items: center;
    justify-content: center;
}

.lightbox.active {
    display: flex;
}

.lightbox__content {
    background: #222;
    border: 1px solid var(--border-subtle);
    border-radius: var(--radius-card);
    padding: 32px;
    max-width: 500px;
    width: 90%;
    position: relative;
}

.lightbox__title {
    font-size: 1.3rem;
    margin-bottom: 8px;
}

.lightbox__title span {
    color: var(--accent-gold);
}

.lightbox__price {
    font-size: 1.5rem;
    color: var(--accent-yellow);
    margin-bottom: 20px;
}

.lightbox__details {
    list-style: none;
    padding: 0;
}

.lightbox__details li {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
    color: var(--text-muted);
    padding: 8px 0;
    border-bottom: 1px solid var(--border-subtle);
    font-size: 0.9rem;
}

.lightbox__details li:last-child {
    border-bottom: none;
}

.lightbox__close {
    position: absolute;
    top: 16px;
    right: 16px;
    background: none;
    border: none;
    color: var(--text-muted);
    font-size: 1.5rem;
    cursor: pointer;
}
```

- [ ] **Step 3: Verify lightbox opens for tier info**

Click an "i" button on a tier — lightbox should open with details. Click backdrop or × to close.

- [ ] **Step 4: Commit**

```bash
git add index.html styles.css
git commit -m "feat: restyle lightbox for new design system"
```

---

## Task 19: Responsive Polish & Final QA

**Files:**
- Modify: `styles.css`
- Modify: `index.html`

- [ ] **Step 1: Add responsive breakpoints for hero**

```css
@media (max-width: 768px) {
    .hero__title {
        font-size: clamp(2.5rem, 10vw, 4rem);
    }
    
    .hero {
        height: 80vh;
    }
}
```

- [ ] **Step 2: Ensure expanded cards work on mobile (full-width single column)**

```css
@media (max-width: 560px) {
    .product-card[aria-expanded="true"] {
        grid-column: 1;
    }
    
    .card__tiers {
        grid-template-columns: 1fr 1fr;
    }
}
```

- [ ] **Step 3: Add body sans-serif for non-heading text**

Add Inter from Google Fonts in `<head>`:

```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
```

Update the sans-serif fallback in CSS:

```css
:root {
    --font-body: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
}
```

Replace all `font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif` occurrences with `font-family: var(--font-body)`.

- [ ] **Step 4: Full QA test**

Test the following on desktop (>1024px) and mobile (<560px):
- [ ] Hero renders with video placeholder, gold text, scroll zoom works
- [ ] Cards display in correct grid (3/2/1 columns)
- [ ] Cards expand/collapse with cascade animation
- [ ] All 14 products have correct tiers/controls and add to quote
- [ ] Volume discount still calculates correctly at 3/6/12/20/30 items
- [ ] Sidebar updates with items, total, discount
- [ ] Mobile: floating button shows, sidebar slides in
- [ ] Lightbox opens/closes for tier info
- [ ] Mailto CTA populates with quote summary
- [ ] Film grain overlay visible but subtle
- [ ] Staggered reveal on scroll
- [ ] Reduced motion: all animations disabled, content visible immediately
- [ ] Keyboard: cards expand with Enter/Space, focus moves correctly

- [ ] **Step 5: Commit**

```bash
git add index.html styles.css
git commit -m "feat: responsive polish and Inter font for body text"
```

---

## Task 20: Clean Up & Final Commit

**Files:**
- Modify: `index.html`
- Modify: `styles.css`
- Modify: `main.js`

- [ ] **Step 1: Remove any remaining dead CSS from old design**

Check `styles.css` for any orphaned selectors from the old design that no longer match HTML elements (e.g., `.calculator-grid`, old `.product-header`, `.expand-icon`). Remove them.

- [ ] **Step 2: Add `.gitignore` entry for `.superpowers/`**

```bash
echo ".superpowers/" >> .gitignore
```

- [ ] **Step 3: Ensure `index.html` is clean**

Verify:
- No `<style>` tags remain (all in styles.css)
- No `<script>` inline (all in main.js except the lite-youtube CDN)
- Proper `<meta>` tags, `<html lang="en">`, semantic structure

- [ ] **Step 4: Final commit**

```bash
git add -A
git commit -m "chore: clean up old styles and add gitignore"
```

---

## Content Placeholders (for Joel to fill)

After implementation, Joel needs to provide:
1. `Assets/showreel.mp4` — or a YouTube ID for the hero
2. `Assets/Images/` — thumbnail for each of the 14 products (name them: `thumb-eoy.jpg`, `thumb-day.jpg`, `thumb-formal.jpg`, etc.)
3. YouTube video IDs for each product's `<lite-youtube videoid="...">` embed
4. One-line hooks for each card face (currently using placeholders)

The plan uses placeholder images/videos throughout. Once Joel provides content, it's a simple find-and-replace of `YOUTUBE_ID_HERE` and placeholder image paths.
