import { profile as me, studies, archive, roles, certificates, badges } from './content.mjs';
import { icon, esc, external, count } from './layout.mjs';

function workSection() {
  return `    <section id="projects" class="work" aria-labelledby="work-title">
      <div class="section-title">
        <h2 id="work-title">Selected work</h2>
        <button type="button" id="show-all" aria-controls="archive" aria-expanded="false" hidden>
          <span>All projects (${studies.length + archive.length})</span> ${icon('plus')}
        </button>
      </div>
      <ul class="featured-list">
${studies.map(s => `        <li>
          <a href="projects/${s.slug}.html" class="project">
            <span class="mark ${s.slug}">${icon(s.slug)}</span>
            <strong>${s.name}</strong>
            <span class="topic">${s.topic}</span>
            <span class="stack">${s.stack}</span>
            ${icon('out')}
          </a>
        </li>`).join('\n')}
      </ul>
      <div id="archive">
        <h3>More projects</h3>
        <ul>
${archive.map(p => `          <li>
            <div>
              ${p.repo ? external(me.github + '/' + p.repo, p.name, 'repo') : `<strong>${p.name}</strong>`}
              <p>${p.summary}</p>
            </div>
            <div class="stack">${p.stack}${p.repo ? '' : '<small>Source unavailable</small>'}</div>
          </li>`).join('\n')}
        </ul>
      </div>
    </section>`;
}

function background() {
  return `    <section class="block split" id="experience" aria-labelledby="experience-title">
      <h2 id="experience-title">Experience</h2>
      <ol class="positions">
${roles.map(([when, who, role, text]) => `        <li>
          <div class="job"><h3>${esc(who)}</h3><span>${when}</span></div>
          <p class="role">${esc(role)}</p>
          <p>${text}</p>
        </li>`).join('\n')}
      </ol>
    </section>

    <section class="block split" id="about" aria-labelledby="about-title">
      <div class="bio">
        <h2 id="about-title">About me</h2>
        <img src="assets/portrait-160.jpg" srcset="assets/portrait-400.jpg 2x" alt="Himanshu Sharma" width="160" height="160" loading="lazy">
      </div>
      <div class="background">
        <p class="lead">I’m a Python backend developer based in Raipur, India. I study computer science at Kalinga University, with a focus on AI and machine learning.</p>
        <p>In <a href="projects/clinipharm.html">Clinipharm IQ</a>, I used SQL transactions and pytest to check that a failed order leaves stock unchanged. In <a href="projects/aegis.html">AegisPact.AI</a>, I combined keyword and vector search so reviewers can trace a contract clause to its original page.</p>
        <h3 id="education">Education</h3>
        <p><strong>BTech in Computer Science, AI &amp; ML</strong><br>Kalinga University · August 2024 – May 2027 (expected)</p>
        <p><strong>Diploma in Computer Science and Engineering</strong><br>Kalinga University · August 2020 – May 2023 · 9.21 CGPA</p>
        <p>I presented two conference papers on medical AI and sentiment analysis and served as vice president of the university’s Infinity Club.</p>
        <h3 id="skills">Tools I use</h3>
        <p>I work with Python, Pandas and scikit-learn for <a href="projects/movie.html">recommendations</a>, OpenCV for <a href="${me.github}/Face-Detection">face detection</a> and FastAPI for <a href="projects/aegis.html">document search</a>. I’ve also built desktop tools with SQL and PyQt6, and browser games with JavaScript.</p>
      </div>
    </section>

    <section class="block split" id="certifications" aria-labelledby="credentials-title">
      <h2 id="credentials-title">Credentials</h2>
      <div class="credentials">
        <h3>Certificates</h3>
        <ul>
${certificates.map(([name, issuer, url]) => `          <li>${url ? external(url, name, 'credential') : `<strong>${name}</strong>`}<span>${issuer}</span></li>`).join('\n')}
        </ul>
        <h3>Digital badges</h3>
        <ul>
${badges.map(([name, id]) => `          <li>${external('https://www.credly.com/badges/' + id + '/public_url', name, 'credential')}<span>Credly</span></li>`).join('\n')}
        </ul>
      </div>
    </section>`;
}

function contact() {
  return `    <section class="block contact" id="contact" aria-labelledby="contact-title">
      <div>
        <h2 id="contact-title">Get in touch</h2>
        <p>I’m looking for a full-time Python backend or software engineering role in India or the UAE. I can work remotely from India now and am open to relocating to the UAE after graduation in 2027.</p>
        <div class="email">
          <a href="mailto:${me.email}">${me.email}</a>
          <button type="button" id="copy-email" aria-label="Copy email address" hidden>${icon('copy')}</button>
        </div>
        <span role="status" id="copy-status"></span>
        <div class="actions">
          ${external(me.github, 'GitHub')}
          ${external(me.linkedin, 'LinkedIn')}
          ${external(me.resume, 'Résumé')}
        </div>
      </div>
      <form id="contact-form" action="${me.form}" method="post" aria-label="Send a message">
        <div class="fields">
          <label for="name">Your name<input id="name" name="name" type="text" autocomplete="name" required></label>
          <label for="email">Email address<input id="email" name="email" type="email" autocomplete="email" required></label>
        </div>
        <label for="message">Message<textarea id="message" rows="5" name="message" required></textarea></label>
        <button class="primary" type="submit"><span>Send message</span>${icon('arrow')}</button>
        <p role="status" id="form-status"></p>
        <p role="alert" id="form-error"></p>
      </form>
    </section>`;
}

export function homepage() {
  const flagship = studies[0];
  return `    <div class="hero">
      <div class="intro">
        <p class="availability">Remote from India now. Open to UAE relocation after graduation.</p>
        <h1>Python backend <em>developer.</em></h1>
        <p class="intro-copy">${me.intro}</p>
        <div class="actions">
          <a class="primary" href="#projects">View work ${icon('arrow')}</a>
          ${external(me.resume, 'Résumé')}
        </div>
      </div>
      <a class="cover" href="projects/${flagship.slug}.html">
        <img src="assets/${flagship.slug}.svg" width="440" height="384" fetchpriority="high" alt="">
        <span class="cover-top"><span>${icon('star')} Featured project</span><span>01 / ${count(studies.length)}</span></span>
        <span class="cover-bottom">
          <span><strong>${flagship.name}</strong><small>${flagship.subtitle}</small></span>
          <span class="jump">${icon('out')}</span>
        </span>
      </a>
    </div>

${workSection()}

${background()}

${contact()}`;
}
