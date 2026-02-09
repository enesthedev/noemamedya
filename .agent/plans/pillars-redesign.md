# Pillars Section Redesign Analysis

## 🎯 Objective
Implement the new "Business - Corporate - Communication" grid layout design, replacing or enhancing the existing pillars visualization. This design emphasizes the three core values of Noema Medya with distinct imagery and a clean, editorial layout.

## 🎨 Visual Analysis

### 1. Layout Structure
- **Container**: Standard bootstrap container, centered.
- **Grid**: 3-column layout (`col-md-4`) for the main pillars.
- **Spacing**: Generous whitespace, cleaner look compared to the previous overlay style.
- **Borders**: Distinct **thick orange top and bottom borders** defining the section boundaries.

### 2. Background
- **Pattern**: A subtle dotted grid background.
- **Reference**: Matches the existing `.bg-dots` utility in `noema.css` (likely `bg-dots--sm` or `bg-dots--tight` for density).

### 3. Typography
- **Headings (business. corporate. communication.)**:
  - **Font**: Serif (Freight Big Pro).
  - **Case**: Lowercase.
  - **Style**: Bold / Heavy weight.
  - **Color Styling**:
    - **First Letter**: Orange (`var(--noema-accent)`).
    - **Body**: Black (`var(--noema-black)`).
    - **Trailing Dot**: Orange (`var(--noema-accent)`).
- **Body Text**:
  - **Font**: Sans-serif (Gotham or Montserrat).
  - **Alignment**: Center aligned.
  - **Highlighting**: "BCCmag" text is **bold** and **orange**.

### 4. Imagery
- **Composition**: Three distinct rectangular images (Ratio approx 4:3 or 3:2).
- **Content**: Corporate/Office settings, Magazine shots.
- **Placement**: Located directly below the headings.

## 🛠 Technical Implementation Plan

### 1. HTML Structure
The section will use a standard Bootstrap grid.

```html
<section id="pillars-grid" class="noema-pillars-grid bg-dots">
  <div class="container">
    <div class="row">
      <!-- Item 1: Business -->
      <div class="col-lg-4 col-md-4 pillar-item">
        <h3 class="pillar-title">
          <span>b</span>usiness<span>.</span>
        </h3>
        <div class="pillar-image">
          <img src="..." alt="Business Context">
        </div>
      </div>
      
      <!-- Item 2: Corporate -->
      ...
      
      <!-- Item 3: Communication -->
      ...
    </div>
    
    <!-- Bottom Text -->
    <div class="row mt-5">
      <div class="col-lg-10 mx-auto text-center">
        <p class="pillar-description">
          <span class="highlight">BCCmag</span>, iş dünyasının ...
        </p>
      </div>
    </div>
  </div>
</section>
```

### 2. CSS Requirements (`styles/noema.css`)

New classes needed:

- **`.noema-pillars-grid`**:
  - `border-top`: 5px solid `var(--noema-accent)`
  - `border-bottom`: 5px solid `var(--noema-accent)`
  - `padding`: `var(--spacing-xl) 0`
  
- **`.pillar-title`**:
  - Font-family: `var(--font-freight-big-pro)`
  - font-weight: 900
  - color: `var(--noema-black)`
  - `span`: color `var(--noema-accent)` (for first letter and dot)

- **`.pillar-image`**:
  - `box-shadow`: Soft shadow (optional, based on premium feel)
  - `margin-bottom`: `var(--spacing-md)`

### 3. Assets Needed
We need 3 distinct images to replace the single background image from the previous design.
*   **Image 1**: Corporate meeting / Office context (Business)
*   **Image 2**: Professional individual / Leadership (Corporate)
*   **Image 3**: Magazine / Media consumption (Communication)

*(Note: We can use existing images or generate placeholders)*

## 📋 Task List

1.  **Backup**: Ensure current work is committed.
2.  **HTML**: Draft the new section structure in `index.html` (temporarily comment out old section or replace).
3.  **CSS**: Implement the specific typography styling for the "b.c.c." pattern.
4.  **Responsiveness**: Ensure columns stack correctly on mobile (1 col) and tablet (3 cols or broken grid).
5.  **Refinement**: Adjust padding and border thickness to match the design reference image.
