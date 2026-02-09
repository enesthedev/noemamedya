# 🏗️ Project Architecture

## Overview

A static single-page website built with **Bootstrap 5.3.8** and vanilla HTML/CSS/JS. No build tools, no package managers, no frameworks.

## 🛠️ Technology Stack

| Category | Technology | Version |
|----------|------------|---------|
| Framework | Bootstrap | 5.3.8 |
| Markup | HTML5 | - |
| Styling | CSS3 | - |
| Scripting | Vanilla JavaScript | ES6+ |
| Fonts | Google Fonts | Montserrat, Playfair Display |
| Icons | Bootstrap Icons (optional) | 1.11.x |

## 📁 Project Structure

```
noema-medya/
├── index.html                      # Main entry point
│
├── styles/
│   ├── bootstrap.5.3.8.min.css     # Bootstrap framework
│   └── noema.css                   # Custom styles
│
├── scripts/
│   ├── bootstrap.5.3.8.bundle.min.js  # Bootstrap JS (with Popper)
│   └── noema.js                    # Custom interactions
│
├── media/
│   ├── noema-logo.png              # Main brand logo
│   ├── bccmag-logo.png             # BCCmag brand
│   ├── creative-logo.png           # Creative brand
│   │
│   ├── hero/                       # Hero section images
│   │   └── hero-bg.webp
│   │
│   ├── pillars/                    # Business pillars images
│   │   ├── business.webp
│   │   ├── corporate.webp
│   │   └── communication.webp
│   │
│   ├── services/                   # Service icons/images
│   │   ├── magazine.svg
│   │   ├── reports.svg
│   │   └── production.svg
│   │
│   └── partners/                   # Partner logos
│       └── [partner-name].png
│
├── fonts/                          # Local fonts (if needed)
│
├── AGENT.md                        # Project configuration
├── DESIGN.pdf                      # Design reference
│
└── .agent/                         # Agent context
    ├── spec/
    │   ├── requirement.md
    │   ├── design.md
    │   └── tasks.md
    ├── wiki/
    │   └── architecture.md
    ├── plans/
    ├── links/
    └── workflows/
```

## 🏛️ Semantic HTML Structure

```html
<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Noema Medya</title>
  <!-- Fonts -->
  <!-- Bootstrap CSS -->
  <!-- Custom CSS -->
</head>
<body>

  <header id="header">
    <nav class="navbar">...</nav>
  </header>

  <main>
    <section id="hero" aria-label="Hero">...</section>
    <section id="pillars" aria-label="Business Pillars">...</section>
    <section id="bcc-ecosystem" aria-label="BCC Ecosystem">...</section>
    <section id="bcc-network" aria-label="BCC Network">...</section>
    <section id="publishing" aria-label="Publishing">...</section>
    <section id="services" aria-label="Services">...</section>
    <section id="partners" aria-label="Partners">...</section>
  </main>

  <footer id="contact">
    <address>...</address>
  </footer>

  <!-- Bootstrap JS -->
  <!-- Custom JS -->
</body>
</html>
```

## 🔗 File Loading Order

### CSS (in `<head>`)

1. Google Fonts (external)
2. `bootstrap.5.3.8.min.css`
3. `noema.css`

### JavaScript (before `</body>`)

1. `bootstrap.5.3.8.bundle.min.js`
2. `noema.js`

## 📦 Bootstrap Components Used

| Component | Usage |
|-----------|-------|
| Grid System | Section layouts |
| Container | Content width control |
| Utilities | Spacing, colors, text |
| Navbar | Navigation (if needed) |
| Cards | Service/pillar cards |
| Buttons | CTAs (if needed) |

## 🎨 Custom CSS Architecture

### Layers

1. **Configuration** - Font definitions and CSS variables (Colors, Typography, Spacing, Layout, Z-Index)
2. **Base & Reset** - Global resets and root element settings
3. **Typography** - Global heading and text styles
4. **Utilities** - Helper classes and background patterns
5. **Components** - Component-specific styles (Navbar, Hero, Pillars, etc.) with co-located media queries

### Naming Convention

- Section classes: `noema-[section-name]`
- Component classes: `noema-[component]`
- State classes: `is-[state]`
- Modifier classes: `noema-[component]--[modifier]`

## 🌐 Deployment

Static hosting compatible:

- GitHub Pages
- Netlify
- Vercel
- Any static file server
- Direct FTP upload

No build step required - just upload files.
