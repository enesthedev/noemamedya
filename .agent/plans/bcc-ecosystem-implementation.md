# BCC Ecosystem Implementation Plan

## 🎯 Objective
Implement the **BCC Ecosystem** section, consolidating the `BCC Network` and `BCC Social` concepts into a unified, vertically stacked layout as per the user's request.

## 🎨 Design Analysis

### 1. Layout Structure
- **Container**: Standard bootstrap container, centered.
- **Orientation**: Vertical stacking ("alt alta").
  - **Top**: BCC NETWORK (Primary functional area)
  - **Bottom**: BCC SOCIAL (Community & Digital presence)
- **Alignment**: Center-aligned text and grids.

### 2. Typography & Branding
- **"BCC" Branding**:
  - Must match the established `noema-pillars` style.
  - **Font**: `FreightBigPro` (Bold/Black).
  - **Color**: `var(--noema-accent)` (Orange).
  - **Effect**: Strong `-webkit-text-stroke` to ensure boldness (referencing `bccmag--pillars` style).
- **Subtitles (NETWORK / SOCIAL)**:
  - **Font**: `Gotham` (Bold/Black).
  - **Color**: `var(--noema-black)`.
  - **Style**: Uppercase, tracking (letter-spacing) adjusted to match the width of "BCC" or visual balance.

### 3. Section 1: BCC NETWORK
- **Title**: `BCC NETWORK`
- **Grid Layout**:
  - **Desktop**: 4 columns x 2 rows (8 items).
  - **Mobile**: 2 columns x 4 rows.
- **Items**:
  - Each item consists of an **Icon** (top) and **Label** (bottom).
  - **Icons**: Sourced from `media/icons/`.
  - **Labels** (mapped to filenames):
    1.  `odultoreni.png` -> **Ödül Törenleri**
    2.  `toplanti.png` -> **Kapalı Toplantılar**
    3.  `sektorbulusma.png` -> **Sektör Buluşmaları**
    4.  `webinar.png` -> **Webinar ve Seminerler**
    5.  `markaisbirlik.png` -> **Marka İşbirlikleri**
    6.  `tematik.png` -> **Tematik Eventler**
    7.  `ozelarastirma.png` -> **Özel Araştırma ve Raporlar**
    8.  `basin.png` -> **Basın Sponsorlukları**

### 4. Section 2: BCC SOCIAL
- **Title**: `BCC SOCIAL`
- **Content**:
  - **Website Link**: `www.bccmag.com` (with globe icon).
  - **Social Icons**: LinkedIn, YouTube, Instagram, X (Twitter), Spotify.
    - *Note: Since specific social icons are not in `media/icons`, we will use Bootstrap Icons (SVG) or standard SVG paths.*
  - **Brand Text**: "b c c m a g" spaced out below icons (as seen in reference).

## 🛠 Technical Implementation

### HTML Structure
```html
<section id="bcc-ecosystem" class="noema-bcc-ecosystem">
  <div class="container">
    
    <!-- BCC NETWORK -->
    <div class="bcc-network-section mb-5">
      <div class="bcc-brand-header">
        <span class="bcc-text">BCC</span>
        <span class="bcc-sub">NETWORK</span>
      </div>
      <div class="row">
        <!-- Loop for 8 items -->
        <div class="col-6 col-md-3 icon-box">
          <img src="media/icons/[icon-name].png">
          <p>Label</p>
        </div>
      </div>
    </div>

    <!-- Divider or Spacing -->
    
    <!-- BCC SOCIAL -->
    <div class="bcc-social-section">
       <div class="bcc-brand-header">
        <span class="bcc-text">BCC</span>
        <span class="bcc-sub">SOCIAL</span>
      </div>
      <div class="social-links">
        <a href="...">www.bccmag.com</a>
        <div class="social-icons">
           <!-- SVGs -->
        </div>
        <p class="brand-spaced">b c c m a g</p>
      </div>
    </div>

  </div>
</section>
```

### CSS Requirements (`styles/noema.css`)

- **`.bcc-brand-header`**:
  - Flex column centered.
  - `.bcc-text`: Reuse `font-family: var(--font-freight-big-pro)`, `color: var(--noema-accent)`, `text-stroke`.
  - `.bcc-sub`: `font-family: var(--font-gotham)`, `font-weight: 900`, `letter-spacing: 0.2em`.

- **`.icon-box`**:
  - `text-align: center`.
  - `img`: Height approx `60px - 80px`, `margin-bottom: var(--spacing-sm)`.
  - `p`: `font-family: var(--font-gotham)`, `font-weight: 500`, `font-size: 0.9rem`.

- **`.bcc-social-section`**:
  - Similar header styling.
  - Icons: `font-size: 1.5rem` or SVG size `24px`.
  - Spacing between icons.
  - **SVG Icons**: Ensure `fill` or `color` is set to `currentColor`. On hover, change color to `var(--noema-accent)`.

## 📋 Task List

1.  **Preparation**:
    - Confirm icon mapping.
    - Select SVG sources for social media icons.
2.  **HTML Implementation**:
    - Update `index.html` inside `#bcc-ecosystem`.
    - (Optionally remove `#bcc-network` if merging).
3.  **CSS Implementation**:
    - Create `.noema-bcc-ecosystem` styles.
    - Implement the "Big BCC" typography mixin/class.
    - Style the icon grid.
4.  **Review**:
    - Check responsiveness (stacking on mobile).
    - Verify icon quality and alignment.
