# 🎨 Design and UI System

## Overview

Design based on **DESIGN.pdf** - A premium corporate landing page for Noema Medya, featuring sophisticated typography, high-quality imagery, and clear brand hierarchy.

## 🎨 Color Palette

### Primary Colors

| Name | Hex | Usage |
|------|-----|-------|
| Black | `#000000` | Primary text, headers, backgrounds |
| White | `#FFFFFF` | Light backgrounds, contrast text |
| Orange/Red | `#E74C3C` or similar | BCCmag accent, CTAs, highlights |

### Neutral Tones

| Name | Hex | Usage |
|------|-----|-------|
| Light Grey | `#F8F9FA` | Section backgrounds |
| Medium Grey | `#6C757D` | Secondary text, borders |
| Dark Grey | `#343A40` | Footer, dark sections |

### CSS Custom Properties

```css
:root {
  --noema-black: #000000;
  --noema-white: #FFFFFF;
  --noema-accent: #E74C3C;
  --noema-grey-light: #F8F9FA;
  --noema-grey-medium: #6C757D;
  --noema-grey-dark: #343A40;
}
```

## 🔤 Typography

### Font Families

| Type | Font | Fallback |
|------|------|----------|
| Headings (Serif) | Playfair Display | Georgia, serif |
| Body (Sans-serif) | Montserrat | system-ui, sans-serif |
| Display | Montserrat Bold | system-ui, sans-serif |

### Google Fonts Import

```html
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap" rel="stylesheet">
```

### Scale

| Element | Size (Desktop) | Weight |
|---------|----------------|--------|
| Hero Headline | 48-64px | 600 |
| Section Title | 32-40px | 600 |
| Subsection | 24px | 500 |
| Body | 16px | 400 |
| Small/Caption | 14px | 400 |

## 🧩 UI Components

### Section Structure

Each section follows semantic HTML pattern:

```html
<section id="section-name" class="noema-section">
  <div class="container">
    <header class="section-header">
      <h2>Section Title</h2>
    </header>
    <div class="section-content">
      <!-- Content -->
    </div>
  </div>
</section>
```

### Layout Patterns

| Section | Layout | Bootstrap Classes |
|---------|--------|-------------------|
| Hero | Full-width | `container-fluid` |
| Pillars | 3-column | `row`, `col-md-4` |
| BCC Banner | Full-width accent | `container-fluid bg-accent` |
| Social/Network | 2-column | `row`, `col-lg-6` |
| Publishing | Content block | `container` |
| Services | Cards/Grid | `row`, `col-md-4` |
| Partners | Logo grid | `row`, responsive cols |
| Footer | Contact info | `container` |

### Iconography

- Thin-line style icons for services
- Consistent stroke width
- Monochrome (black or white depending on background)
- Recommended: Bootstrap Icons or Feather Icons

## 📐 Page Sections

### 1. Hero Section

- Full-width background image
- NOEMA MEDYA logo centered/prominent
- Main headline: Serif font, large scale
- Sub-brands: BCCmag, Creative logos

### 2. Business Pillars

### 2. Business Pillars

- **Layout**: Hero image background with content overlay
- **Desktop/Laptop (≥992px)**: Side-by-side layout (Content Left, Magazine Image Right). Left-aligned text.
- **Tablet/Mobile (<992px)**: Stacked layout (Content Top, Magazine Image Bottom). Left-aligned text, Centered magazine image.
- **Components**: Background image, Text overlay, BCCmag Logo, Magazine cover image.

### 3. BCC Ecosystem Banner

- Full-width orange/red background
- White text
- Transition element between sections

### 4. BCC Social & Network

- Two-column split layout
- Social media links (left)
- Service icons: Webinars, Events, Reports (right)

### 5. Publishing & Distribution

- Publication details
- Distribution channels
- Magazine format/frequency

### 6. Creative & Content Services

- Intro text (established 2014)
- Three services: Magazine Publishing, Sustainability Reports, Production
- Portfolio collage/grid

### 7. Business Partners

- Section title
- Logo grid of corporate partners
- Responsive grid layout

### 8. Footer/Contact

- Heading: "İLETİŞİM"
- Office address (Şişli/İstanbul)
- Contact email
- Copyright/legal

## 🖼️ Image Guidelines

### Hero Images

- High-quality corporate/production photography
- Minimum 1920px width
- Compressed WebP with JPEG fallback

### Pillar Images

- Square or 4:3 ratio
- 600x450px minimum
- Consistent style/treatment

### Partner Logos

- Transparent background (PNG or SVG)
- Consistent height (60-80px)
- Grayscale or original colors