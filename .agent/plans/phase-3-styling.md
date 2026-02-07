# Phase 3: Styling & Polish

> **Status:** ⏳ Pending  
> **Priority:** High  
> **Estimated Time:** 4-6 hours  
> **Dependencies:** Phase 2 Complete

## Objective

Apply the design system to all sections, implement responsive styles, add transitions, and ensure visual consistency with DESIGN.pdf.

## Tasks

### 3.1 Typography System

- [ ] Apply Playfair Display to headings
- [ ] Apply Montserrat to body text
- [ ] Implement type scale
- [ ] Set line heights and letter spacing

**CSS:**
```css
h1, h2, h3 {
  font-family: var(--font-heading);
  font-weight: 600;
}

body {
  font-family: var(--font-body);
  font-size: 16px;
  line-height: 1.6;
}

.noema-hero__headline {
  font-size: clamp(2rem, 5vw, 4rem);
}
```

### 3.2 Color Application

- [ ] Apply primary colors (black/white)
- [ ] Apply accent color (orange/red)
- [ ] Apply grey tones for backgrounds
- [ ] Ensure proper contrast ratios (4.5:1 minimum)

### 3.3 Hero Section Styling

- [ ] Background image with overlay
- [ ] Logo sizing and positioning
- [ ] Headline styling (serif, large)
- [ ] Sub-brand logo arrangement
- [ ] Responsive adjustments

### 3.4 Pillars Section Styling

- [ ] Image aspect ratio (4:3 or square)
- [ ] Card-like appearance
- [ ] Hover effects
- [ ] Column spacing

### 3.5 BCC Ecosystem Banner

- [ ] Orange/red background color
- [ ] White text contrast
- [ ] Padding/spacing
- [ ] Full-bleed effect

### 3.6 Social & Network Section

- [ ] Two-column balance
- [ ] Icon styling (thin-line)
- [ ] Link hover states
- [ ] Service item layout

### 3.7 Publishing Section

- [ ] Content layout
- [ ] Text hierarchy
- [ ] Decorative elements (if any)

### 3.8 Creative Services Section

- [ ] Service card design
- [ ] Icon integration
- [ ] Grid layout
- [ ] Portfolio image grid

### 3.9 Partners Section

- [ ] Logo grid layout
- [ ] Logo sizing consistency
- [ ] Grayscale filter (optional)
- [ ] Hover effects

### 3.10 Footer Styling

- [ ] Dark background option
- [ ] Contact info layout
- [ ] Link styling
- [ ] Copyright placement

### 3.11 Responsive Design

- [ ] Mobile breakpoint (< 576px)
  - [ ] Stack columns vertically
  - [ ] Adjust font sizes
  - [ ] Touch-friendly targets
  
- [ ] Tablet breakpoint (576px - 992px)
  - [ ] 2-column where appropriate
  - [ ] Adjust spacing
  
- [ ] Desktop (> 992px)
  - [ ] Full layouts as designed

### 3.12 Transitions & Micro-interactions

- [ ] Button hover effects
- [ ] Link underline animations
- [ ] Image hover zoom (subtle)
- [ ] Smooth color transitions

**CSS:**
```css
.noema-pillar img {
  transition: transform 0.3s ease;
}

.noema-pillar:hover img {
  transform: scale(1.02);
}

a {
  transition: color 0.2s ease;
}
```

## Acceptance Criteria

- [ ] Typography matches design
- [ ] Colors match design palette
- [ ] All sections styled consistently
- [ ] Responsive on mobile/tablet/desktop
- [ ] Hover effects implemented
- [ ] No visual regressions from design

## Deliverables

1. Complete `noema.css` with all styles
2. Responsive breakpoint styles
3. Transition/animation effects
4. Visual parity with DESIGN.pdf

## Next Phase

→ [Phase 4: Assets & Media](phase-4-assets.md)
