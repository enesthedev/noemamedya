# Phase 4: Assets & Media

> **Status:** ⏳ Pending  
> **Priority:** Medium  
> **Estimated Time:** 2-4 hours  
> **Dependencies:** Phase 3 Complete (or parallel)

## Objective

Prepare, optimize, and integrate all visual assets including logos, images, icons, and partner logos.

## Tasks

### 4.1 Brand Logos

- [ ] Noema Medya logo (primary)
  - [ ] PNG with transparency
  - [ ] SVG if available
  - [ ] Multiple sizes (1x, 2x for retina)
  
- [ ] BCCmag logo
  - [ ] PNG/SVG
  
- [ ] Creative logo
  - [ ] PNG/SVG

**File naming:**
```
media/
├── noema-logo.png
├── noema-logo@2x.png
├── bccmag-logo.png
└── creative-logo.png
```

### 4.2 Hero Images

- [ ] Main hero background image
  - [ ] Source high-quality image
  - [ ] Resize to 1920px width
  - [ ] Convert to WebP
  - [ ] Create JPEG fallback
  - [ ] Compress without visible quality loss

**Specifications:**
- Format: WebP (primary), JPEG (fallback)
- Max width: 1920px
- Quality: 80-85%
- File size target: < 200KB

### 4.3 Pillar Images

- [ ] Business pillar image
- [ ] Corporate pillar image
- [ ] Communication pillar image

**Specifications:**
- Aspect ratio: 4:3 or 1:1
- Size: 600x450px or 600x600px
- Format: WebP with JPEG fallback
- File size target: < 80KB each

### 4.4 Service Icons

- [ ] Magazine Publishing icon
- [ ] Sustainability Reports icon
- [ ] Production icon
- [ ] Webinars icon
- [ ] Events icon
- [ ] Reports icon

**Specifications:**
- Format: SVG (preferred) or PNG
- Style: Thin-line, monochrome
- Size: 64x64px base

**Sources:**
- Bootstrap Icons: https://icons.getbootstrap.com/
- Feather Icons: https://feathericons.com/
- Custom design if needed

### 4.5 Partner Logos

- [ ] Collect partner company logos
- [ ] Standardize dimensions
- [ ] Apply consistent height (60-80px)
- [ ] Ensure transparent backgrounds
- [ ] Consider grayscale treatment

### 4.6 Favicon Set

- [ ] favicon.ico (32x32, 16x16)
- [ ] apple-touch-icon.png (180x180)
- [ ] favicon-32x32.png
- [ ] favicon-16x16.png

**HTML:**
```html
<link rel="icon" type="image/x-icon" href="favicon.ico">
<link rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon.png">
```

### 4.7 Image Optimization

For each image:
- [ ] Resize to appropriate dimensions
- [ ] Convert to WebP format
- [ ] Compress with Squoosh or similar
- [ ] Verify visual quality
- [ ] Create fallbacks if needed

### 4.8 Lazy Loading Implementation

- [ ] Add `loading="lazy"` to below-fold images
- [ ] Ensure hero images load immediately

**HTML:**
```html
<img src="media/pillars/business.webp" alt="Business" loading="lazy">
```

### 4.9 Responsive Images (Optional)

- [ ] Create multiple sizes for key images
- [ ] Implement `srcset` for responsive loading

**HTML:**
```html
<img 
  srcset="media/hero/hero-bg-800.webp 800w,
          media/hero/hero-bg-1200.webp 1200w,
          media/hero/hero-bg-1920.webp 1920w"
  sizes="100vw"
  src="media/hero/hero-bg-1920.webp"
  alt="Hero background"
>
```

## Asset Checklist

| Asset | Location | Format | Status |
|-------|----------|--------|--------|
| Noema Logo | media/noema-logo.png | PNG | ⏳ |
| BCCmag Logo | media/bccmag-logo.png | PNG | ⏳ |
| Creative Logo | media/creative-logo.png | PNG | ⏳ |
| Hero BG | media/hero/hero-bg.webp | WebP | ⏳ |
| Business Pillar | media/pillars/business.webp | WebP | ⏳ |
| Corporate Pillar | media/pillars/corporate.webp | WebP | ⏳ |
| Communication Pillar | media/pillars/communication.webp | WebP | ⏳ |
| Magazine Icon | media/services/magazine.svg | SVG | ⏳ |
| Reports Icon | media/services/reports.svg | SVG | ⏳ |
| Production Icon | media/services/production.svg | SVG | ⏳ |

## Acceptance Criteria

- [ ] All logos present in correct formats
- [ ] All section images prepared and optimized
- [ ] All icons available (SVG or PNG)
- [ ] Total media folder size < 1MB
- [ ] No broken image links
- [ ] Lazy loading implemented

## Deliverables

1. Complete `media/` folder with all assets
2. Optimized image files
3. Icon set integrated
4. Partner logos prepared

## Next Phase

→ [Phase 5: Testing & Optimization](phase-5-testing.md)
