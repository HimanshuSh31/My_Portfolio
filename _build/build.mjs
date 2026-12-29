// No runtime templating or third-party dependencies. Check in the generated HTML.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { profile, studies } from './content.mjs';
import { icon, count, external, page, pageUrl, esc } from './layout.mjs';
import { homepage } from './home.mjs';

function caseStudy(s, index) {
  const next = studies[(index + 1) % studies.length];
  const repo = profile.github + '/' + s.repo;
  const example = s.example;
  const illustration = `../assets/${s.slug}-ui.${s.capture.extension || 'png'}`;
  return `    <article class="study ${s.slug}">
      <header class="case-hero">
        <div>
          <a href="../index.html#projects" class="return">${icon('arrow')} Selected work</a>
          <p class="eyebrow">Project ${count(index + 1)} · ${s.topic}</p>
          <h1>${s.name}</h1>
          <p class="lead">${s.subtitle}</p>
          <div class="actions">
            ${external(repo, 'View on GitHub', 'primary')}
            <a class="text-link" href="#example">See example ${icon('arrow')}</a>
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
        <p class="extract">${example.before}<mark>${example.highlight}</mark>${example.after}</p>
        <p>${example.note}</p>
        <figure>
          <a href="${illustration}" target="_blank" rel="noopener">
            <img src="${illustration}" width="1320" height="${s.capture.height}" loading="lazy" alt="${esc(s.capture.alt)}">
            <span>View full size ${icon('out')}</span>
          </a>
          <figcaption>${esc(s.capture.caption)}</figcaption>
        </figure>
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
            ${[[s.sourceLabel, 'blob/main/' + s.sourcePath], ...(s.checks || [])].map(([label, path]) => external(repo + '/' + path, label)).join('\n            ')}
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
