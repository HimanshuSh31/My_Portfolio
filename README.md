# Himanshu Sharma · AI and software engineering

[Portfolio on GitHub Pages](https://himanshush31.github.io/My_Portfolio/)

A static portfolio with three case studies, eight additional projects and a contact form. The generated HTML includes all primary content. The site uses local CSS, SVG illustrations and responsive portraits. No third-party script is needed to read it.

## Selected work

| Case study | Engineering focus |
| --- | --- |
| [AegisPact.AI](projects/aegis.html) | Contract parsing, keyword and vector retrieval, citations and evaluation |
| [OnBoard NOVA](projects/nova.html) | Employee onboarding, document selection and a Streamlit chat interface |
| [Movie Recommendation](projects/movie.html) | Content-based recommendations with TF-IDF and cosine similarity |

The project archive covers Clinipharm IQ, Customer is King, Personal Wealth Manager, Bike Showroom Management (Visual Basic .NET and Microsoft Access), Face Detection, Music Recommendation, Tic-Tac-Toe and Stone Paper Scissors. Entries without a public repository still include a summary. The game links go to their source code.

The experience section covers Risedge Academy, Outlier and Soul AI. Education, conference work, skills, five certificates and three digital badges follow.

## Preview

Open [index.html](index.html) directly or serve the repository with a local server.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Visit [localhost](http://127.0.0.1:8000/). The form uses a real Formspree endpoint. Use the offline tests below for submission checks.

## Edit the portfolio

- Edit project details, professional history, credentials, account links and the form destination in [the content module](_build/content.mjs).
- Edit the [homepage](_build/home.mjs), [shared layout](_build/layout.mjs) and [project template](_build/build.mjs) for markup changes.
- Edit [style.css](style.css) and [script.js](script.js) directly for styling and interactions. The menu, archive, theme switch, email copy button and form feedback are progressive enhancements. With scripts disabled, navigation and all projects are expanded and the form submits via POST.
- Keep the original portrait in `profile.jpg`. Browser-sized copies, illustrations, social previews and project captures live in `assets/`. The AegisPact form uses sample data, the NOVA image shows a selection of its public document card styles, and the movie output comes from the exported notebook.

Rebuild from the repository root with Node.js 20 or newer. The build uses only Node's standard library.

```sh
node _build/build.mjs
node _build/build.mjs --check
```

Include the resulting `index.html`, `projects/*.html` and any changed assets when publishing. GitHub Pages serves the files directly. If the site moves, update `profile.base` for canonical and social URLs. Keep the existing section IDs so inbound links remain useful.

## Browser checks

The development tools are isolated in `_tests/`. The suite serves files from the checkout through Playwright interception, with simulated contact responses and no external submissions. Run from the repository root with Chrome installed.

```sh
npm ci --prefix _tests --ignore-scripts
node _tests/browser.mjs chrome
```

For Edge use `node _tests/browser.mjs msedge`. For the other engines, install their Playwright builds first.

```sh
node _tests/node_modules/playwright-core/cli.js install firefox webkit
node _tests/browser.mjs firefox
node _tests/browser.mjs webkit
```

Each run covers eight viewports from 320 to 1920 pixels, section links, the menu, archive, theme, project pages, blocked storage, script-free use, form failures and duplicate submissions. Chrome also runs axe-core on all four pages at two widths in both color schemes.

Run `node _tests/shares.mjs` after changing cover artwork or project titles to recreate the 1200 × 630 social cards. Inspect the previews, check external links signed out and confirm that availability and the résumé are current before publishing.
