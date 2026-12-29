import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { profile, studies } from '../_build/content.mjs';

const urls = ['index.html', ...studies.map(s => `projects/${s.slug}.html`)];
const expected = urls.map(path => new URL(path === 'index.html' ? '' : path, profile.base).href);
const sitemap = readFileSync('sitemap.xml', 'utf8');
assert.deepEqual([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]), expected);
const titles = new Set();
const descriptions = new Set();
for (const [i, path] of urls.entries()) {
  const doc = readFileSync(path, 'utf8');
  assert.equal(doc.match(/<h1>/g)?.length, 1);
  assert.equal(doc.match(/<link rel="canonical" href="([^"]+)"/)?.[1], expected[i]);
  assert.equal(doc.match(/property="og:url" content="([^"]+)"/)?.[1], expected[i]);
  assert.doesNotMatch(doc, /noindex/i);
  const card = doc.match(/property="og:image" content="([^"]+)"/)?.[1];
  assert(card.startsWith(profile.base) && existsSync(card.slice(profile.base.length)));
  const data = JSON.parse(doc.match(/<script type="application\/ld\+json">(.+?)<\/script>/)?.[1]);
  assert.equal(data.url, expected[i]);
  assert.equal(data['@type'], i ? 'TechArticle' : 'ProfilePage');
  assert.equal((data.author || data.mainEntity).name, profile.name);
  const title = doc.match(/<title>([^<]+)<\/title>/)?.[1];
  const description = doc.match(/name="description" content="([^"]+)"/)?.[1];
  assert(title && description);
  titles.add(title);
  descriptions.add(description);
}
assert.equal(titles.size, urls.length);
assert.equal(descriptions.size, urls.length);
console.log('PASS', urls.length, 'unique pages, sitemap, canonicals, JSON-LD and sharing images');
