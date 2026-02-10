# Noema Agent Configuration

> **Last Updated:** 2026-02-07
> **Version:** 1.1.0
> **Location:** `AGENT.md` (Root)

## 🎯 Project Summary

**Noema Medya** is a single-page corporate landing website for a media and publishing company established in 2014. The project showcases business pillars, BCCmag ecosystem, creative services, and corporate partnerships. Built with **Bootstrap 5.3.8** and **semantic HTML** without any build mechanism.

### Key Features

- Single-page responsive landing page
- Bootstrap 5.3.8 framework
- Semantic HTML5 structure
- No build tools or package managers required
- Static deployment ready

## 📂 Context Structure (.agent/)

| Directory/File | Description |
|----------------|-------------|
| `spec/requirement.md` | Project requirements, user stories, and goals |
| `spec/design.md` | UI/UX guidelines, color palette, component hierarchy |
| `spec/tasks.md` | Pending tasks (TODO), current work plan |
| `wiki/architecture.md` | Technology stack, folder structure, semantic patterns |
| `plans/` | Development phases and implementation notes |
| `links/resources.md` | Bootstrap documentation and design references |

## 📁 Folder Structure

```
noema-medya/
├── index.html              # Main single-page HTML
├── styles/
│   ├── bootstrap.5.3.8.min.css
│   └── noema.css           # Custom styles (overrides & extensions)
├── scripts/
│   ├── bootstrap.5.3.8.bundle.min.js
│   └── noema.js            # Custom interactions
├── media/
│   ├── noema-logo.png
│   ├── bccmag-logo.png
│   ├── creative-logo.png
│   ├── hero/               # Hero section images
│   ├── pillars/            # Business/Corporate/Communication images
│   ├── services/           # Service icons and images
│   └── partners/           # Partner logos
├── fonts/                  # Custom fonts (if needed)
├── AGENT.md
├── DESIGN.pdf
└── .agent/
    ├── spec/
    ├── wiki/
    ├── plans/
    ├── links/
    └── workflows/
```

## 📌 Coding Standards

### HTML

- Use semantic HTML5 elements (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`)
- Each section must have a unique `id` for navigation anchors
- All images must have descriptive `alt` attributes
- Use `aria-*` attributes for accessibility
- Indent with 2 spaces

### CSS

- Mobile-first responsive approach
- Follow Bootstrap's existing naming conventions
- Custom classes in `noema.css` prefixed with `noema-` or section-specific names
- Use CSS custom properties for colors and spacing
- Keep specificity low, leverage Bootstrap utilities when possible

### JavaScript

- Vanilla JS only (no jQuery)
- Use `const` and `let`, avoid `var`
- Event delegation where appropriate
- Progressive enhancement approach

### General

- No comments in code (unless critical for complex logic)
- English-only in documentation files
- File names in lowercase with hyphens

## 🔄 Update History

| Date | Change |
|------|--------|
| 2026-02-10 | Fixed OG image URL (absolute path), optimized title length (59 chars), and shortened description (154 chars) |
| 2026-02-10 | Updated SEO content description and keywords in index.html |
| 2026-02-10 | Implemented responsive hero image (picture tag) with mobile-specific asset and 300px height constraint |
| 2026-02-10 | Replaced SVG globe icon with `media/icons/social/www.webp` and updated link to `https://www.bccmag.com/` |
| 2026-02-09 | Replaced "BCCmag" text with `media/bccmag.png` logo across Navbar, Pillars, Text Content, and Footer with responsive styling |
| 2026-02-09 | Implemented new Pillars Grid section with 3-column layout and custom typography |
| 2026-02-09 | Optimized styles/noema.css: Standardized variable usage, grouped components, and improved maintainability |
| 2026-02-09 | Updated magazine animation to re-trigger on every scroll intersection |
| 2026-02-09 | Converted Pillars bottom bar from link to div to enable text selection |
| 2026-02-09 | Added black overlay to Pillars background on tablet for better text readability |
| 2026-02-09 | Refined Tablet/Mobile layout: Increased magazine image size (320px/240px) and text spacing |
| 2026-02-09 | Enhanced Tablet layout: increased magazine size (260px) and vertical spacing |
| 2026-02-09 | Optimized typography sizing for 'MAG' and 'Business View' subtitle across Laptop/Tablet/Mobile |
| 2026-02-09 | Centered magazine image in Pillars section for tablet/mobile column layouts |
| 2026-02-09 | Refactored Pillars section for improved Laptop/Tablet responsiveness (alignment fixes) |
| 2026-02-07 | Phase 1 complete: folder structure, Bootstrap 5.3.8 local, base HTML/CSS/JS |
| 2026-02-07 | Initial project configuration based on DESIGN.pdf analysis |