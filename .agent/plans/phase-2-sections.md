# Phase 2: Section Implementation

> **Status:** ⏳ Pending  
> **Priority:** High  
> **Estimated Time:** 4-6 hours  
> **Dependencies:** Phase 1 Complete

## Objective

Implement all page sections with proper semantic HTML structure, Bootstrap grid layouts, and placeholder content.

## Tasks

### 2.1 Hero Section

- [ ] Full-width container structure
- [ ] Background image container
- [ ] Noema Medya logo placement
- [ ] Main headline (serif typography)
- [ ] Sub-brand logos (BCCmag, Creative)
- [ ] Responsive scaling

**Structure:**
```html
<section id="hero" class="noema-hero" aria-label="Hero">
  <div class="container-fluid">
    <div class="noema-hero__content">
      <img src="media/noema-logo.png" alt="Noema Medya" class="noema-hero__logo">
      <h1 class="noema-hero__headline">Yayıncılığı değer üreten bir güce dönüştürüyoruz</h1>
      <div class="noema-hero__brands">
        <img src="media/bccmag-logo.png" alt="BCCmag">
        <img src="media/creative-logo.png" alt="Creative">
      </div>
    </div>
  </div>
</section>
```

### 2.2 Business Pillars Section

- [ ] Section header
- [ ] 3-column responsive grid (`col-md-4`)
- [ ] Image + Title + Description per pillar
- [ ] Pillars: Business, Corporate, Communication

**Structure:**
```html
<section id="pillars" class="noema-pillars" aria-label="Business Pillars">
  <div class="container">
    <div class="row">
      <article class="col-md-4 noema-pillar">
        <img src="media/pillars/business.webp" alt="Business">
        <h3>Business</h3>
        <p>Description text...</p>
      </article>
      <!-- Repeat for Corporate, Communication -->
    </div>
  </div>
</section>
```

### 2.3 BCC Ecosystem Banner

- [ ] Full-width orange/red background
- [ ] Centered white text
- [ ] Transition element styling

**Structure:**
```html
<section id="bcc-ecosystem" class="noema-ecosystem" aria-label="BCC Ecosystem">
  <div class="container-fluid">
    <div class="container text-center">
      <p class="noema-ecosystem__text">BCCmag ecosystem description...</p>
    </div>
  </div>
</section>
```

### 2.4 BCC Social & Network Section

- [ ] 2-column layout (`col-lg-6`)
- [ ] Left: Social media links
- [ ] Right: Network services (Webinars, Events, Reports)
- [ ] Service icons integration

**Structure:**
```html
<section id="bcc-network" class="noema-network" aria-label="BCC Network">
  <div class="container">
    <div class="row">
      <div class="col-lg-6 noema-social">
        <h3>BCC Social</h3>
        <!-- Social links -->
      </div>
      <div class="col-lg-6 noema-services-grid">
        <h3>BCC Network</h3>
        <!-- Service icons: Webinars, Events, Reports -->
      </div>
    </div>
  </div>
</section>
```

### 2.5 Publishing & Distribution Section

- [ ] Section header
- [ ] Publication format details
- [ ] Distribution channels
- [ ] Magazine frequency info

**Structure:**
```html
<section id="publishing" class="noema-publishing" aria-label="Publishing Model">
  <div class="container">
    <header class="section-header">
      <h2>Yayın Modeli ve Dağıtım</h2>
    </header>
    <div class="noema-publishing__content">
      <!-- Publishing details -->
    </div>
  </div>
</section>
```

### 2.6 Creative & Content Services Section

- [ ] Intro text (established 2014)
- [ ] 3 service cards
- [ ] Service: Magazine Publishing
- [ ] Service: Sustainability Reports
- [ ] Service: Production
- [ ] Portfolio collage/grid

**Structure:**
```html
<section id="services" class="noema-creative" aria-label="Creative Services">
  <div class="container">
    <header class="section-header">
      <h2>Creative&Content</h2>
      <p class="lead">2014'ten bu yana...</p>
    </header>
    <div class="row">
      <article class="col-md-4 noema-service-card">
        <img src="media/services/magazine.svg" alt="">
        <h3>Magazine Publishing</h3>
        <p>Description...</p>
      </article>
      <!-- Repeat for other services -->
    </div>
  </div>
</section>
```

### 2.7 Business Partners Section

- [ ] Section header
- [ ] Responsive logo grid
- [ ] Partner logo placeholders

**Structure:**
```html
<section id="partners" class="noema-partners" aria-label="Business Partners">
  <div class="container">
    <header class="section-header">
      <h2>2014'ten Bu Yana İş Ortaklarımız</h2>
    </header>
    <div class="row noema-partners__grid">
      <!-- Partner logos -->
    </div>
  </div>
</section>
```

### 2.8 Footer / Contact Section

- [ ] Contact heading
- [ ] Address (Şişli/İstanbul)
- [ ] Contact email
- [ ] Copyright text

**Structure:**
```html
<footer id="contact" class="noema-footer">
  <div class="container">
    <h2>İletişim</h2>
    <address>
      <p>Office Address, Şişli/İstanbul</p>
      <p><a href="mailto:info@noemamedya.com">info@noemamedya.com</a></p>
    </address>
    <p class="noema-footer__copyright">&copy; 2026 Noema Medya</p>
  </div>
</footer>
```

## Acceptance Criteria

- [ ] All 8 sections implemented with semantic HTML
- [ ] Bootstrap grid working correctly
- [ ] All sections have unique IDs for navigation
- [ ] ARIA labels present on all sections
- [ ] Placeholder content in place
- [ ] Page structure matches DESIGN.pdf

## Deliverables

1. Complete HTML structure for all sections
2. Bootstrap grid layouts applied
3. Section-specific class names applied
4. Placeholder content ready for styling

## Next Phase

→ [Phase 3: Styling & Polish](phase-3-styling.md)
