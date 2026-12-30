// No runtime templating or third-party dependencies. Check in the generated HTML.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { profile, studies } from './content.mjs';
import { icon, count, external, page, pageUrl, esc } from './layout.mjs';
import { homepage } from './home.mjs';

function result(example, repo) {
  if (example.routes) {
    return `<dl class="routes">
${example.routes.map(([query, file, reason]) => `          <div>
            <dt>${esc(query)}</dt>
            <dd>${external(repo + '/blob/main/data/' + file, file)}<p>${esc(reason)}</p></dd>
          </div>`).join('\n')}
        </dl>`;
  }
  if (example.ranking) {
    const picks = example.ranking.filter(([id]) => id !== example.inputId).slice(0, 3);
    return `<p class="filter-note">Excluding Pacific Rim (movie ID ${example.inputId})</p>
        <ol class="picks">
${picks.map(([, title]) => `          <li>${esc(title)}</li>`).join('\n')}
        </ol>`;
  }
  return `<p class="extract">${esc(example.before)}<mark>${esc(example.highlight)}</mark>${esc(example.after)}</p>`;
}

function evidence({ example, capture, slug }) {
  if (example.comparison) {
    const { rephrased, scores, caption } = example.comparison;
    return `<figure class="rankings">
          <table>
            <caption>Reciprocal rank fusion scores</caption>
            <thead><tr><th scope="col">Query</th><th scope="col">Page 1</th><th scope="col">Page 2</th></tr></thead>
            <tbody>
${[example.question, rephrased].map((query, i) => `              <tr><th scope="row">${esc(query)}</th><td>${scores[i][0]}</td><td>${scores[i][1]}</td></tr>`).join('\n')}
            </tbody>
          </table>
          <figcaption>${esc(caption)}</figcaption>
        </figure>`;
  }
  const illustration = `../assets/${slug}-ui.${capture.extension || 'png'}`;
  return `<figure>
          <a href="${illustration}" target="_blank" rel="noopener">
            <img src="${illustration}" width="1320" height="${capture.height}" loading="lazy" alt="${esc(capture.alt)}">
            <span>View full size ${icon('out')}</span>
          </a>
          <figcaption>${esc(capture.caption)}</figcaption>
        </figure>`;
}

function caseStudy(s, index) {
  const next = studies[(index + 1) % studies.length];
  const repo = profile.github + '/' + s.repo;
  const example = s.example;
  const sources = [[s.sourceLabel, 'blob/main/' + s.sourcePath], ...(s.checks || [])];
  return `    <article class="study ${s.slug}">
      <header class="case-hero">
        <div>
          <a href="../index.html#projects" class="return">${icon('arrow')} Selected work</a>
          <p class="eyebrow">Project ${count(index + 1)} · ${s.topic}</p>
          <h1>${s.name}</h1>
          <p class="lead">${s.subtitle}</p>
          <div class="actions">
            <a class="primary" href="#example">${esc(example.action)} ${icon('arrow')}</a>
            ${s.demo ? `<div class="demo">${external(s.demo, 'Streamlit demo')}<small>May need to wake up.</small></div>` : external(repo, 'View on GitHub')}
          </div>
        </div>
        <img width="440" height="384" src="../assets/${s.slug}.svg" alt="">
      </header>

      <section class="block split">
        <h2>The problem</h2>
        <div class="copy">
          <p class="lead">${s.problem}</p>
          <p>${s.built}</p>
          <p class="stack">${s.tools.join(' · ')}</p>
        </div>
      </section>
      <section class="example" id="example">
        <p class="eyebrow">${example.label}</p>
        <h2>${example.question}</h2>
        ${result(example, repo)}
        <p>${esc(example.note)}</p>
        ${evidence(s)}
        <div class="actions sources">
          ${sources.map(([label, path]) => external(repo + '/' + path, label)).join('\n          ')}
        </div>
      </section>
      <section class="block flow">
        <h2>How it works</h2>
        <ol>
${s.steps.map(([label, detail], step) => `          <li>
            <span class="eyebrow" aria-hidden="true">${count(step + 1)}</span>
            <h3>${label}</h3>
            <p>${detail}</p>
          </li>`).join('\n')}
        </ol>
      </section>
      <section class="block split">
        <h2>${s.decision}</h2>
        <div class="copy">
          <p>${s.reason}</p>
          <h3>${s.limitsTitle}</h3>
          <p>${s.limits}</p>
          <p>${s.check}</p>
          <div class="actions">
            ${external(repo, 'Repository')}
          </div>
        </div>
      </section>
      <div class="case-end">
        <a href="${next.slug}.html" class="next"><span class="eyebrow">Next project</span><strong>${next.name} ${icon('arrow')}</strong></a>
        <a href="../index.html#contact" class="primary">Get in touch ${icon('out')}</a>
      </div>
    </article>`;
}

const check = process.argv.includes('--check');
function output(file, html) {
  const path = new URL('../' + file, import.meta.url);
  if (check) {
    if (readFileSync(path, 'utf8').replaceAll('\r\n', '\n') !== html) {
      throw new Error(`${file} is stale. Run node _build/build.mjs`);
    }
  } else {
    writeFileSync(path, html);
  }
}

if (!check) mkdirSync(new URL('../projects/', import.meta.url), { recursive: true });
output('index.html', page(homepage()));
studies.forEach((s, i) => output(`projects/${s.slug}.html`, page(caseStudy(s, i), s)));
output('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[null, ...studies].map(study => `  <url><loc>${esc(pageUrl(study))}</loc></url>`).join('\n')}
</urlset>
`);
