<div align="center">

# 🌐 Himanshu Sharma — Portfolio Website

**Himanshu Sharma’s Python backend portfolio with four technical case studies, seven additional projects and automated Playwright and axe-core checks.**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Node.js](https://img.shields.io/badge/Node.js-20+-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Live Site](https://img.shields.io/badge/Live_Site-GitHub_Pages-8B5CF6?style=for-the-badge&logo=githubpages&logoColor=white)](https://himanshush31.github.io/My_Portfolio/)

[Visit Live Portfolio](https://himanshush31.github.io/My_Portfolio/) · [Report Bug](https://github.com/HimanshuSh31/My_Portfolio/issues)

</div>

---

## Overview

A static personal engineering portfolio designed for zero-runtime-bloat performance, progressive enhancement, and clean typography. Every page ships complete pre-rendered HTML, local CSS, vector diagrams, and responsive portrait sizes—remaining completely readable even with JavaScript disabled, while layers like menu navigation, project archive expansion, theme switching, email copy, and Formspree submission feedback enhance the interactive experience.

---

## Featured Case Studies & Archive

### Technical Case Studies

| Case Study | Engineering Focus | Page |
| :--- | :--- | :--- |
| **AegisPact.AI** | Contract parsing, hybrid keyword + vector retrieval, citations, and evaluation | [`projects/aegis.html`](projects/aegis.html) |
| **Clinipharm IQ** | SQL transactions, inventory updates and rollback tests with pytest | [`projects/clinipharm.html`](projects/clinipharm.html) |
| **OnBoard NOVA** | Employee onboarding workflows, document selection, and conversational assistant architecture | [`projects/nova.html`](projects/nova.html) |
| **Movie Recommendation** | Content-based recommendation engine with TF-IDF vectorization and cosine similarity | [`projects/movie.html`](projects/movie.html) |

### Additional Engineering Archive & Profile Sections

- **Seven more projects** include *Customer is King*, *Personal Wealth Manager*, *Bike Showroom Management* (VB.NET & MS Access), *Face Detection*, *Music Recommendation*, *Tic-Tac-Toe* and *Stone Paper Scissors*.
- **Background & Credentials:** Experience across IPCS Global, Soul AI, and Outlier; education, conference presentations, technical toolkit, five certificates, and three Credly digital badges.
- **Contact Form:** Integrated Formspree POST form with progressive client-side validation and clipboard email copy.

---

## Architecture & Content Pipeline

Pages are generated via a zero-dependency Node.js 20+ standard-library build pipeline:

- `_build/content.mjs` — Structured portfolio data: case studies, archive items, work history, credentials, links, and form endpoint.
- `_build/home.mjs`, `_build/layout.mjs`, `_build/build.mjs` — Semantic HTML templates and build verification (`--check`).
- `style.css` & `script.js` — Responsive styles, light/dark themes, and progressive enhancements.
- `assets/` — Responsive portraits (`portrait-80/160/400.jpg`), custom SVGs, project captures, and Open Graph `1200×630` social share cards (`share-*.jpg`).

---

## Local Preview & Rebuilding

1. **Clone the repository**
   ```bash
   git clone https://github.com/HimanshuSh31/My_Portfolio.git
   cd My_Portfolio
   ```

2. **Preview locally**
   Open `index.html` directly or serve over HTTP:
   ```sh
   python -m http.server 8000 --bind 127.0.0.1
   ```
   Visit `http://127.0.0.1:8000/`.

3. **Rebuild static pages after edits (Node.js 20+)**
   ```sh
   node _build/build.mjs
   node _build/build.mjs --check
   ```
   Run `node _tests/seo.mjs` to check canonical URLs, structured data and social cards. Commit the generated `index.html`, `projects/*.html`, `sitemap.xml` and assets together. Keep the Google verification file at the publishing root for Search Console.

---

## Browser & Accessibility Testing (`_tests/`)

Automated cross-browser and WCAG accessibility verification lives in `_tests/` using **Playwright** and **axe-core** with mocked form endpoints (no live Formspree submissions during test runs):

```sh
npm ci --prefix _tests --ignore-scripts
node _tests/browser.mjs chrome
```

Other supported engines:

```sh
node _tests/browser.mjs msedge

# Or install Firefox / WebKit Playwright browsers:
node _tests/node_modules/playwright-core/cli.js install firefox webkit
node _tests/browser.mjs firefox
node _tests/browser.mjs webkit
```

- Tests verify **8 viewport widths (320px–1920px)**, section anchors, mobile menu, archive toggle, theme switching, project pages, blocked storage fallback, script-disabled behavior, form failure states, and duplicate-submit guards.
- Chrome runs **axe-core** audits across all four pages at two widths in both light and dark modes.
- Regenerate `1200×630` social share cards after updating titles or covers with:
  ```sh
  node _tests/shares.mjs
  ```

---

## Project Structure

```text
My_Portfolio/
├── _build/
│   ├── build.mjs       # Static site generator & --check validator
│   ├── content.mjs     # Projects, bio, experience, links & form config
│   ├── home.mjs        # Homepage template
│   └── layout.mjs      # Shared HTML head, nav, footer & OG metadata
├── _tests/
│   ├── browser.mjs     # Multi-viewport Playwright + axe-core test suite
│   ├── shares.mjs      # 1200×630 social card generator
│   └── package.json    # Isolated test/dev dependencies
├── assets/             # SVG marks, UI screenshots, portraits & share images
├── projects/           # Generated case study pages (aegis.html, nova.html, movie.html)
├── index.html          # Generated landing page
├── profile.jpg         # Original source portrait
├── script.js           # Progressive UI enhancements
├── style.css           # Layout, responsive rules, light/dark themes
└── README.md           # Project documentation
```

---

## Author

**Himanshu Sharma**

[![Portfolio](https://img.shields.io/badge/Portfolio-Live-8B5CF6?style=for-the-badge&logo=google-chrome&logoColor=white)](https://himanshush31.github.io/My_Portfolio/)
[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/HimanshuSh31)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/himanshush31/)
