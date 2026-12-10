<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="media/noema-medya.webp">
    <img src=".github/assets/noema-medya-dark.png" alt="Noema Medya logo" width="280">
  </picture>
</p>

<h1 align="center">Noema Medya</h1>

<p align="center">
  Single-page corporate website for Noema Medya, the media group behind BCCmag and Noema Creative &amp; Content.
</p>

<p align="center">
  <a href="#sections">Sections</a> ·
  <a href="#tech-stack">Tech stack</a> ·
  <a href="#getting-started">Getting started</a> ·
  <a href="#project-structure">Project structure</a> ·
  <a href="#deployment">Deployment</a>
</p>

This is the landing page for [noemamedya.com](https://www.noemamedya.com/). It is a static site in Turkish: one HTML file, Bootstrap 5.3.8 and a small amount of custom CSS and JavaScript. There is no build step and no package manager.

## Sections

The page is a single scroll, top to bottom:

- **Navbar** with the Noema Medya logo, a link to BCCmag and a jump to the Creative section.
- **Hero** with separate desktop and mobile images.
- **Business pillars** of the company.
- **BCC focus areas** and the **BCC ecosystem** (BCCmag magazine, BCC Network, BCC Social), with a magazine animation that plays when the section scrolls into view.
- **Noema Creative &amp; Content**: corporate publishing, design, photography and integrated communication, with an animated image collage.
- **Partners** since 2014, shown as a scrolling logo marquee.
- **Awards** for corporate publishing (IDA PRIDA 2020, Istanbul Marketing Awards 2020, TUHID Altın Pusula 2021).
- **Contact** footer.

In-page links scroll smoothly.

## Tech stack

| Part | Choice |
|---|---|
| Markup | Semantic HTML5, `lang="tr"`, Open Graph and Twitter card meta |
| Styling | Bootstrap 5.3.8 (vendored) and `styles/noema.css` |
| Scripts | Bootstrap bundle (vendored) and `scripts/noema.js` (vanilla JS, `IntersectionObserver`) |
| Fonts | Self-hosted Freight Big Pro, Gotham, FF Clan Pro and Agressive; Abril Fatface, Anton, DM Serif Display, Exo 2 and Montserrat from Google Fonts |
| Images | WebP, plus PNG/ICO/SVG favicons and a web app manifest |

## Getting started

Open `index.html` in a browser, or serve the folder so paths resolve the same way they do in production:

    python3 -m http.server 8000

Then visit `http://localhost:8000`.

## Project structure

```
index.html        The whole page
styles/           Bootstrap and noema.css
scripts/          Bootstrap bundle and noema.js
fonts/            Self-hosted font files
media/            Images, partner logos, award badges, icons and favicons
AGENT.md          Notes for AI coding agents
.agent/           Specs, design notes, architecture wiki and agent workflows
```

## Deployment

Upload the repository contents to any static file host. No build or server-side code is needed.
