# Pillars Section Refactor Analysis

## Current State Analysis

### HTML Structure (index.html:L108-L146)
```html
<section id="pillars" class="noema-pillars bg-dots">
  <div class="noema-pillars__image-wrapper">
    <img src="media/blurry-library.png" class="noema-pillars__hero-img" />
    <div class="noema-pillars__content-overlay">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-lg-6 noema-pillars__content">
            <!-- Subtitle, Description, BCCmag logo -->
          </div>
          <div class="col-lg-6 noema-pillars__magazine">
            <!-- Magazine cover image -->
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
```

### Current CSS Characteristics
- Background image with content overlay
- Two-column layout (content left, magazine right)
- Simple BCCmag text styling
- Magazine hover animation (bounce effect)

### Reference Design Analysis (from image)

| Element | Description |
|---------|-------------|
| Background | Full-width blurry library image |
| Layout | Two sections: Main content + Bottom bar |
| Main Content | Left: Title, BCCmag logo, two description columns / Right: Magazine cover |
| BCCmag Logo | Large "BCC" in accent red + "MAG" in white (header style reference) |
| Bottom Bar | Accent red background with centered description text |
| Magazine | Right-aligned with scroll animation |

---

## Phase 1: HTML Structure Update

### Objective
Restructure HTML to match the new design layout.

### New Structure
```html
<section id="pillars" class="noema-pillars bg-dots">
  <div class="noema-pillars__image-wrapper">
    <img src="media/blurry-library.png" class="noema-pillars__hero-img" />
    <div class="noema-pillars__content-overlay">
      <div class="container">
        <div class="row align-items-center">
          <!-- Left Content -->
          <div class="col-lg-7 noema-pillars__content">
            <p class="noema-pillars__subtitle">İŞ DÜNYASINA YENİ BİR BAKIŞ</p>
            <div class="bccmag bccmag--pillars">
              <span class="bccmag__bcc">BCC</span>
              <span class="bccmag__mag">MAG</span>
            </div>
            <div class="row">
              <div class="col-md-6">
                <p class="noema-pillars__description">
                  <strong>Business, Corporate ve Communication</strong> ekseninde
                  konumlanan BCCmag; prestijli bir aylık ekonomi ve iş dünyası
                  dergisi olarak Noema Medya çatısı altında yayın hayatına başlıyor.
                </p>
              </div>
              <div class="col-md-6">
                <p class="noema-pillars__description">
                  Editoryal derinliği ve kürasyon yaklaşımıyla, iş dünyasının
                  güncel dinamiklerini, dönüşen iş modellerini ve lider bakış
                  açılarını nitelikli içeriklerle ele alır.
                </p>
              </div>
            </div>
          </div>
          <!-- Right Magazine -->
          <div class="col-lg-5 noema-pillars__magazine">
            <img src="media/bccmag-dergi-kapak.png" class="noema-pillars__magazine-img" />
          </div>
        </div>
      </div>
    </div>
  </div>
  <!-- Bottom Bar -->
  <div class="noema-pillars__bottom-bar">
    <div class="container">
      <p>
        BCCmag; liderler, değer yaratan kurumlar, girişimciler, genç profesyoneller,
        yaratıcı endüstriler ve akademisyenler için kurgulanmış bağımsız bir iş
        dünyası yayın platformudur. Farklı sektörlerden şirketlere, kârlılığı ve
        rekabet gücünü destekleyen bir iletişim ve düşünce alanı sunar.
      </p>
    </div>
  </div>
</section>
```

### Changes Required
- [ ] Update col-lg-6 to col-lg-7 for content, col-lg-5 for magazine
- [ ] Add two-column description layout within content
- [ ] Add bottom bar section with accent background
- [ ] Update BCCmag text content

---

## Phase 2: BCCmag Logo Styling (Header Reference)

### Objective
Apply header-style BCCmag formatting for the pillars section.

### Reference (Header Style)
```css
.bccmag__bcc {
  font-family: var(--font-freight-big-pro);
  font-weight: 900;
  color: var(--noema-accent);
  text-transform: uppercase;
  -webkit-text-stroke: 1.25px var(--noema-accent);
  paint-order: stroke fill;
}

.bccmag__mag {
  font-family: var(--font-freight-big-pro);
  font-weight: 900;
  color: var(--noema-white);
  text-transform: uppercase;
}
```

### Pillars Specific Styles
```css
.bccmag--pillars .bccmag__bcc {
  font-size: clamp(4rem, 10vw, 8rem);
  -webkit-text-stroke: 2px var(--noema-accent);
}

.bccmag--pillars .bccmag__mag {
  font-size: clamp(1.5rem, 4vw, 3rem);
  align-self: flex-end;
  margin-bottom: 0.5rem;
}
```

### Changes Required
- [ ] Create `.bccmag--pillars` modifier class
- [ ] Apply text-stroke effect like header
- [ ] Use clamp() for responsive sizing
- [ ] Ensure uppercase "MAG" (not lowercase "mag")

---

## Phase 3: Bottom Bar Styling

### Objective
Create the accent-colored bottom bar with centered description.

### CSS Updates
```css
.noema-pillars__bottom-bar {
  background-color: var(--noema-accent);
  padding: var(--spacing-md) 0;
}

.noema-pillars__bottom-bar p {
  font-family: var(--font-body);
  font-size: 0.9rem;
  font-weight: 500;
  line-height: 1.5;
  color: var(--noema-white);
  text-align: center;
  margin: 0;
}
```

### Changes Required
- [ ] Add `.noema-pillars__bottom-bar` styles
- [ ] Center text with proper typography
- [ ] Apply accent background color

---

## Phase 4: Magazine Scroll Animation

### Objective
Implement scroll-triggered animation for magazine cover (scale + rotate on scroll).

### Animation Strategy
Use Intersection Observer API for scroll detection.

### CSS Keyframes
```css
@keyframes magazineReveal {
  0% {
    opacity: 0;
    transform: scale(0.5) rotate(-15deg);
  }
  100% {
    opacity: 1;
    transform: scale(1) rotate(0deg);
  }
}

.noema-pillars__magazine-img {
  opacity: 0;
  transition: all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.noema-pillars__magazine-img.animate-in {
  animation: magazineReveal 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}
```

### JavaScript (Intersection Observer)
```javascript
const magazineImg = document.querySelector('.noema-pillars__magazine-img');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate-in');
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.3,
  rootMargin: '0px 0px -100px 0px'
});

if (magazineImg) {
  observer.observe(magazineImg);
}
```

### Changes Required
- [ ] Add CSS keyframes for reveal animation
- [ ] Add JavaScript for Intersection Observer
- [ ] Keep existing hover bounce animation
- [ ] Ensure animation triggers only once

---

## Phase 5: Two-Column Description Layout

### Objective
Style the two description paragraphs side by side.

### CSS Updates
```css
.noema-pillars__descriptions {
  display: flex;
  gap: var(--spacing-md);
  margin-top: var(--spacing-md);
}

.noema-pillars__description {
  font-family: var(--font-body);
  font-size: 0.9rem;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.9);
  margin: 0;
}

.noema-pillars__description strong {
  color: var(--noema-accent);
  font-weight: 700;
}
```

### Changes Required
- [ ] Update description column styling
- [ ] Add accent color for strong text
- [ ] Ensure proper responsive behavior

---

## Phase 6: Mobile Responsive Adjustments

### Objective
Ensure proper layout on tablet and mobile devices.

### CSS Media Queries
```css
@media (max-width: 991.98px) {
  .noema-pillars__content {
    text-align: center;
    margin-bottom: var(--spacing-lg);
  }

  .bccmag--pillars {
    justify-content: center;
  }

  .noema-pillars__descriptions {
    flex-direction: column;
  }

  .noema-pillars__magazine-img {
    max-width: 300px;
    margin: 0 auto;
  }
}

@media (max-width: 767.98px) {
  .bccmag--pillars .bccmag__bcc {
    font-size: 3rem;
    -webkit-text-stroke: 1.5px var(--noema-accent);
  }

  .bccmag--pillars .bccmag__mag {
    font-size: 1.25rem;
  }

  .noema-pillars__bottom-bar p {
    font-size: 0.8rem;
  }
}
```

### Changes Required
- [ ] Stack descriptions vertically on mobile
- [ ] Center content on tablets
- [ ] Adjust BCCmag sizing for smaller screens
- [ ] Reduce bottom bar text size

---

## Implementation Checklist

### Phase 1: HTML Structure Update
- [ ] Update column ratios (7/5 split)
- [ ] Add two-column description structure
- [ ] Add bottom bar section
- [ ] Update text content from design

### Phase 2: BCCmag Logo Styling
- [ ] Create `.bccmag--pillars` modifier
- [ ] Apply text-stroke effect
- [ ] Implement clamp() sizing
- [ ] Change "mag" to "MAG"

### Phase 3: Bottom Bar Styling
- [ ] Add bottom bar CSS
- [ ] Apply accent background
- [ ] Center text styling

### Phase 4: Magazine Scroll Animation
- [ ] Add CSS keyframes
- [ ] Implement Intersection Observer
- [ ] Add `.animate-in` class toggle
- [ ] Test scroll trigger

### Phase 5: Description Layout
- [ ] Style two-column layout
- [ ] Add accent color for strong text
- [ ] Ensure gap spacing

### Phase 6: Mobile Responsive
- [ ] Add tablet media queries
- [ ] Add mobile media queries
- [ ] Test all breakpoints

---

## File Changes Summary

| File | Changes |
|------|---------|
| `index.html` | Update pillars section HTML structure |
| `styles/noema.css` | Add/update pillars styles |
| `scripts/noema.js` | Add Intersection Observer for scroll animation |

---

## Notes

- Preserve existing `bg-dots` class on section
- Keep current padding structure
- Magazine hover bounce animation remains
- Scroll animation should be smooth and only trigger once
- Test on various screen sizes for responsive behavior
