// Run from the repository root. All requests are intercepted, including form posts.
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { chromium, firefox, webkit } from 'playwright-core';
import axe from 'axe-core';
import { archive, studies } from '../_build/content.mjs';

const origin = 'https://portfolio.test/My_Portfolio/';
const viewports = [[320,640],[360,800],[390,844],[768,1024],[844,390],[1024,768],[1366,768],[1920,1080]];
const files = ['index.html', 'style.css', 'script.js', ...studies.map(s => `projects/${s.slug}.html`)];

async function open(browser, width, height, options = {}) {
  const page = await browser.newPage({
    viewport: { width, height }, serviceWorkers: 'block', colorScheme: 'light', ...options
  });
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route('**/*', route => {
    const req = route.request();
    const file = req.url().split(/[?#]/)[0].slice(origin.length) || 'index.html';
    if (req.method() === 'GET' && req.url().startsWith(origin) &&
        (files.includes(file) || /^assets\/[\w-]+\.(jpg|svg|png)$/.test(file))) {
      return route.fulfill({ path: resolve(file) });
    }
    errors.push('Unexpected network request: ' + req.method() + ' ' + new URL(req.url()).hostname);
    return route.abort();
  });
  return { page, errors };
}

async function geometry(page) {
  const problems = await page.evaluate(() => {
    const bad = [];
    if (document.documentElement.scrollWidth > innerWidth) bad.push('page overflow');
    const ids = [...document.querySelectorAll('[id]')].map(el => el.id);
    if (new Set(ids).size !== ids.length) bad.push('duplicate IDs');
    for (const a of document.querySelectorAll('a[href^="#"]')) {
      if (!document.getElementById(a.hash.slice(1))) bad.push('missing ' + a.hash);
    }
    for (const img of document.images) {
      if (img.loading !== 'lazy' && !img.naturalWidth) bad.push('image ' + img.src);
    }
    for (const target of document.querySelectorAll('h1,h2,h3,a,button,section,li,form')) {
      const rect = target.getBoundingClientRect();
      if (rect.width && (rect.left < -1 || rect.right > innerWidth + 1)) bad.push(target.textContent.slice(0,40));
    }
    return bad;
  });
  assert.deepEqual(problems, []);
}

async function belowHeader(page, selector) {
  await page.waitForFunction(sel => {
    const r = document.querySelector(sel).getBoundingClientRect();
    const top = document.querySelector('.mast').getBoundingClientRect().bottom;
    return r.top >= top - 1 && r.top < innerHeight;
  }, selector);
}

async function navigate(page, id) {
  const button = page.locator('#mobile-menu-btn');
  if (await button.isVisible()) {
    await button.click();
    const box = await page.locator('nav').boundingBox();
    assert(box && box.y >= 0 && box.y < page.viewportSize().height);
  }
  await page.locator(`nav a[href="#${id}"]`).click();
  await belowHeader(page, '#' + id + ' h2');
  assert.equal(await button.getAttribute('aria-expanded'), 'false');
}

async function scan(page, label) {
  await page.addScriptTag({ content: axe.source });
  const failures = await page.evaluate(async () => {
    const result = await axe.run();
    return result.violations.map(v => ({ rule:v.id, count:v.nodes.length, first:v.nodes[0].target, reason:v.nodes[0].failureSummary }));
  });
  assert.deepEqual(failures, [], label + ' ' + JSON.stringify(failures));
}

async function viewport(browser, width, height, deep) {
  const { page, errors } = await open(browser, width, height);
  try {
    await page.goto(origin);
    await geometry(page);
    await page.locator('#show-all').click();
    assert.equal(await page.locator('#archive li:visible').count(), archive.length);
    await geometry(page);
    await page.locator('#show-all').click();
    assert.equal(await page.locator('#archive li:visible').count(), 0);
    await navigate(page, 'projects');
    await navigate(page, 'contact');
    if (height >= 640) await belowHeader(page, '#name');
    await navigate(page, 'experience');
    await navigate(page, 'about');
    if (await page.locator('#mobile-menu-btn').isVisible()) {
      await page.locator('#mobile-menu-btn').click();
      await page.keyboard.press('Escape');
      assert(!await page.locator('nav').isVisible());
      assert(await page.locator('#mobile-menu-btn:focus').count());
      await page.keyboard.press('Tab');
      assert.equal(await page.locator('nav :focus').count(), 0);
    }
    await page.locator('#toggle-dark').click();
    await page.reload();
    assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
    for (const path of files.filter(f => f.endsWith('.html'))) {
      await page.goto(origin + path);
      if (path.startsWith('projects/')) {
        await page.click('.case-hero a[href="#example"]');
        await belowHeader(page, '#example h2');
        if (path === 'projects/aegis.html') {
          const rows = page.locator('#example tbody tr');
          assert.equal(await rows.count(), 2);
          assert.equal(await rows.first().locator('th').innerText(), await page.locator('#example h2').innerText());
          const first = (await rows.first().locator('td').allTextContents()).map(Number);
          assert(first[0] > first[1]);
          const second = await rows.last().locator('td').allTextContents();
          assert.equal(second[0], second[1]);
        } else {
          await page.locator('figure img').evaluate(img => img.decode());
        }
        if (path === 'projects/clinipharm.html') {
          assert(await page.locator('#example a[href$="/actions/workflows/ci.yml"]').isVisible());
          assert(await page.locator('.demo small').isVisible());
        }
        if (path === 'projects/nova.html') {
          assert.deepEqual(await page.locator('.routes a').allInnerTexts().then(a => a.map(s => s.trim())),
            ['payroll_faq.txt', 'allatone.txt']);
        }
        if (path === 'projects/movie.html') {
          assert.deepEqual(await page.locator('.picks li').allTextContents(),
            ['Monsters vs Aliens', 'Hellboy II: The Golden Army', 'Hellboy']);
        }
      }
      await geometry(page);
      const image = await page.locator('meta[property="og:image"]').getAttribute('content');
      assert(existsSync(resolve('assets', image.split('/').pop())));
      if (deep) {
        if (path === 'index.html') await page.locator('#show-all').click();
        for (const theme of ['light','dark']) {
          if (theme !== await page.locator('html').getAttribute('data-theme')) await page.locator('#toggle-dark').click();
          await page.waitForTimeout(200);
          await scan(page, path + ' ' + theme);
        }
      }
    }
    assert.deepEqual(errors, []);
  } finally { await page.close(); }
}

async function testFallback(browser, javaScriptEnabled) {
  const { page, errors } = await open(browser, 390, 844, { javaScriptEnabled });
  if (javaScriptEnabled) {
    await page.addInitScript(() => Object.defineProperty(window, 'localStorage', {
      get() { throw new DOMException('Access denied','SecurityError'); }
    }));
  }
  await page.goto(origin + '#skills');
  for (const id of ['projects','experience','about','education','skills','certifications','contact']) {
    const el = page.locator('#'+id);
    assert(await el.isVisible());
    assert.equal(await el.evaluate(e=>getComputedStyle(e).opacity), '1');
  }
  if (javaScriptEnabled) {
    await page.locator('#toggle-dark').click();
    assert.equal(await page.locator('#toggle-dark').getAttribute('aria-pressed'), 'true');
  } else {
    assert(await page.locator('nav').isVisible());
    assert.equal(await page.locator('#archive li:visible').count(),archive.length);
    await page.route('https://formspree.io/**', r => r.fulfill({contentType:'text/plain',body:'Mock'}));
    await fill(page);
    const request = page.waitForRequest('https://formspree.io/**');
    await page.click('button[type=submit]');
    const sent = await request;
    assert.equal(sent.method(),'POST');
    assert.equal(new URL(sent.url()).search,'');
  }
  assert.deepEqual(errors, []);
  await page.close();
}

async function fill(page) {
  await page.fill('#name','Portfolio test');
  await page.fill('#email','audit@example.invalid');
  await page.fill('#message','Synthetic draft');
}

async function form(browser) {
  const {page, errors} = await open(browser, 390, 844, {reducedMotion:'reduce'});
  let outcome = 'slow';
  let release;
  const hold = new Promise(resolve => {release = resolve;});
  const posts = [];
  await page.route('https://formspree.io/**', async r => {
    posts.push(r.request().method());
    if (outcome === 'slow') await hold;
    if (outcome === 'offline') return r.abort();
    if (outcome === 'timeout') await new Promise(resolve => setTimeout(resolve, 250));
    return r.fulfill({status:outcome === 'invalid' ? 422 : 200, json:{}, headers:{'access-control-allow-origin':'*'}});
  });
  await page.goto(origin + '#contact');
  await belowHeader(page, '#name');
  const button = page.locator('button[type=submit]');
  await button.click();
  assert.equal(posts.length,0);
  await fill(page);
  await page.dblclick('button[type=submit]');
  await page.waitForSelector('button[type=submit]:disabled');
  await page.evaluate(() => document.forms[0].requestSubmit());
  await page.fill('#message','Another draft');
  release();
  await page.waitForSelector('button[type=submit]:enabled');
  assert.deepEqual(posts,['POST']);
  assert.equal(await page.inputValue('#message'),'Another draft');
  // Keep the 15-second timeout path deterministic without slowing down the suite.
  await page.evaluate(() => {
    const timeout = window.setTimeout.bind(window);
    window.setTimeout = (fn, ms, ...args) => timeout(fn, ms === 15000 ? 100 : ms, ...args);
  });
  for (outcome of ['offline','invalid','timeout','ok']) {
    await button.click();
    await page.waitForSelector('button[type=submit]:enabled');
    assert.equal(await page.inputValue('#message'), outcome === 'ok' ? '' : 'Another draft');
    assert(await page.locator(outcome === 'ok' ? '#form-status' : '#form-error').isVisible());
  }
  assert.deepEqual(posts,Array(5).fill('POST'));
  assert.deepEqual(errors, []);
  await page.close();
}

const engines = { chrome: chromium, msedge: chromium, firefox, webkit, chromium };
const name = process.argv[2] || 'chrome';
const browser = await engines[name].launch(['chrome','msedge'].includes(name) ? {channel:name} : {});
try {
  console.log(name, browser.version());
  for (const [width,height] of viewports) {
    try {
      await viewport(browser,width,height, ['chrome','chromium'].includes(name) && [390,1366].includes(width));
      console.log('PASS',width,height);
    } catch (error) { console.error('FAIL',width,height,error.message); process.exitCode = 1; }
  }
  await testFallback(browser, true);
  await testFallback(browser, false);
  await form(browser);
  console.log('PASS storage, script-free navigation, native POST and enhanced form');
} finally { await browser.close(); }
