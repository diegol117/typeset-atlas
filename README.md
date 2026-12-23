# Typeset Atlas

> **Editorial microtypography guide for LaTeX, Typst, and CSS Paged Media books and academic theses.**

[Live Demo](https://diegol117.github.io/typeset-atlas/) · [Leer en Español](./README.es.md)

**Typeset Atlas** is a zero-dependency interactive reference and installable Progressive Web App (PWA) designed to help authors, researchers, and book designers detect and fix the most common pagination and microtypography defects before exporting a final PDF for print or submission.

---

## The Problem It Solves

Academic theses and long-form books often suffer from subtle layout defects—widows, orphans, runts, white-space rivers, stacked hyphens, detached headings, and uncompensated spine gutters—that hurt readability and editorial quality. Typeset Atlas brings together visual specimens, side-by-side thesis spreads, and direct LaTeX, Typst, and CSS Paged Media rules in one fast, offline-ready workspace.

## Key Features

- **12 Core Editorial Criteria:** Categorized across *Breaks & cuts*, *Rhythm & color*, *Structure*, *Automation*, and *Print & close*, each with visual specimens, impact notes, and concrete fixes.
- **Interactive Before / After Thesis Spreads:** Two simulated facing-page spreads demonstrating real-world fixes for widows, orphans, runts, non-breaking spaces (`NBSP`), rivers, stacked hyphens, detached headings, dashes, and indentation—with *Side by side*, *Before only*, *After only*, and *Highlight issues* toggles.
- **LaTeX, Typst & CSS Paged Media Matrix:** Quick-reference equivalence table plus copy-to-clipboard LaTeX starter rules (`microtype`, `\widowpenalty`, `\clubpenalty`, `\doublehyphendemerits`).
- **Persistent Pre-PDF Sign-Off Checklist:** Track final review steps across sessions using `localStorage`.
- **Live Filtering & Search:** Filter criteria by category or search by symptom, keyword, or command.
- **Bilingual (EN / ES) & Dual Themes:** Instant English/Spanish switching and *Dark Mode* / *Editorial Paper* themes with automatic system preference detection.
- **Installable PWA & Offline Support:** Works as a standalone desktop or mobile browser app with Service Worker caching.
- **Print-Friendly Stylesheet:** Clean `@media print` layout for exporting the reference itself.

## Project Structure

```text
typeset-atlas/
├── index.html              # Semantic markup, SEO metadata, JSON-LD & PWA hooks
├── manifest.webmanifest    # Web App Manifest for browser installation
├── sw.js                   # Service Worker for offline caching on GitHub Pages
├── robots.txt              # Search engine crawling rules
├── sitemap.xml             # XML sitemap for indexing
├── assets/
│   ├── favicon.svg         # Scalable vector pilcrow favicon
│   ├── icon-192.png        # PWA icon (192x192)
│   ├── icon-512.png        # PWA icon (512x512)
│   └── og-preview.png      # Social sharing preview (1200x630)
├── css/
│   └── styles.css          # Responsive layout, theme tokens & print styles
├── js/
│   └── app.js              # i18n, filtering, theme/checklist persistence & SW registration
├── README.md               # English documentation
├── README.es.md            # Spanish documentation
└── LICENSE                 # MIT License
```

## Local Development

No build step or package manager is required. Serve the project with any static HTTP server (needed to test the Service Worker and PWA installation):

```bash
git clone https://github.com/diegol117/typeset-atlas.git
cd typeset-atlas
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

## Deploying to GitHub Pages

1. Push the repository to GitHub as `typeset-atlas`.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then click **Save**.
4. Your site will be live at `https://diegol117.github.io/typeset-atlas/`.

## Installing as a Browser App (PWA)

- **Desktop (Chrome / Edge / Brave):** Open the live site and click the **Install** icon in the address bar.
- **Mobile (Android / iOS):** Open the site in Chrome or Safari and select **Add to Home Screen**.

## Author

**Diego Linares** — [Website](https://diegol117.github.io/) · [GitHub](https://github.com/diegol117) · [LinkedIn](https://www.linkedin.com/in/diegolinares117/)

## License

MIT License. See [LICENSE](./LICENSE) for details.
