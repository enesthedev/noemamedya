# Partners Marquee Implementation Plan

## Objective
Implement a "Magic UI" style infinite scrolling marquee for the **Business Partners** (İş Ortakları) section, located below the Creative Content section.

## 1. Assets
**Source:** `media/brands/`
**Files:** 35 WebP images (e.g., `1_TVQ.webp`, `10_DFDS.webp`, etc.)

## 2. Implementation Strategy (No-React / Vanilla JS)

### A. HTML Structure
We will modify the `#partners` section in `index.html`:
```html
<section id="partners" class="noema-partners">
  <div class="marquee-container">
    <div class="marquee-track">
      <!-- Images inserted here -->
    </div>
  </div>
</section>
```

### B. JavaScript Logic (`scripts/noema.js`)
To ensure a seamless infinite loop without manually duplicating 35 lines of HTML:
1.  Define an array of brand filenames.
2.  Dynamically generate `<img>` tags for the branding.
3.  **Duplication:** Clone the entire set of images and append them to the track. This creates two identical sets side-by-side.
    *   Set 1: [A, B, C, ...]
    *   Set 2: [A, B, C, ...]
    *   Total Track: [A, B, C, ... A, B, C, ...]

### C. CSS Styling (`styles/noema.css`)
1.  **Track Layout:** `display: flex`, `width: max-content`.
2.  **Animation:**
    *   Keyframes: `0% { transform: translateX(0); }` -> `100% { transform: translateX(-50%); }`
    *   Duration: ~60s (slow, smooth scroll).
    *   Timing: `linear`, `infinite`.
3.  **Visuals:**
    *   **Images:** Fixed height (e.g., 60px), `width: auto`, `object-fit: contain`.
    *   **Grayscale:** Start grayscale, colorful on hover (or all colorful, depending on preference. Magic UI usually does clean/monochrome).
    *   **Gradient Masks:** Use `mask-image` to fade the left and right edges for that premium "Magic UI" look.
4.  **Interaction:**
    *   Pause animation on `:hover`.

## 3. Tasks
1.  [ ] **Update index.html**: Add the marquee wrapper structure.
2.  [ ] **Update noema.css**: Add marquee animations, layout, and mask effects.
3.  [ ] **Update noema.js**: Add `initPartnersMarquee()` function to load images and clone them.
