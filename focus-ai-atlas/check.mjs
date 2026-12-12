import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';

const root = new URL('./', import.meta.url);
const read = (file) => readFile(new URL(file, root), 'utf8');
const data = JSON.parse(await read('research.json'));
assert.equal(data.projects.length, 5);
assert.equal(data.globalSources.length, 8);
assert.equal(data.benchmark.repositories.length, 20);
assert.equal(data.checkedAt, '2026-12-13');
assert.equal(data.benchmark.user_date, data.checkedAt);
assert.equal(data.benchmark.incomplete_results, false);
const ids = data.projects.map((project) => project.id);
assert.equal(new Set(ids).size, 5);
for (const project of data.projects) {
  assert.equal(project.checkedAt, data.checkedAt);
  assert.ok(['MIT', 'Apache-2.0'].includes(project.license));
  assert.ok(project.advantages.length >= 3 && project.limitations.length >= 2);
  assert.ok(project.sources.length >= 3);
  for (const key of ['dashboard', 'delegation', 'automation', 'recovery', 'createAgent']) {
    assert.ok(['provided', 'configure', 'build'].includes(project.capabilities[key]));
  }
}
const repositories = data.benchmark.repositories;
assert.equal(new Set(repositories.map((repo) => repo.full_name)).size, 20);
assert.deepEqual(repositories.map((repo) => repo.rank), Array.from({length:20}, (_, index) => index + 1));
assert.deepEqual(repositories.map((repo) => repo.stars), repositories.map((repo) => repo.stars).sort((a, b) => b - a));
assert.ok(repositories.every((repo) => repo.applicability && repo.url));
for (const source of data.globalSources) {
  assert.equal(source.checkedAt, data.checkedAt);
  assert.ok(source.summary && source.takeaway && source.limitation);
  assert.ok(!source.publishedAt || source.publishedAt <= data.checkedAt);
}
const urls = [
  ...data.projects.flatMap((project) => [project.url, ...project.sources.map((source) => source.url)]),
  ...data.globalSources.map((source) => source.url),
  ...repositories.map((repo) => repo.url),
  data.benchmark.search_url,
];
assert.ok(urls.every((value) => new URL(value).protocol === 'https:'));
const serialized = JSON.stringify(data);
assert.ok(!serialized.includes('/Users/') && !serialized.includes('state/control.db'));
assert.ok(!/gh[pousr]_[A-Za-z0-9]{20,}|sk-[A-Za-z0-9]{20,}/.test(serialized));
const html = await read('index.html');
for (const id of ['project-grid','comparison-table','world-grid','starter-result','repo-list','project-dialog','demo-panel']) {
  assert.ok(html.includes(`id="${id}"`), `Missing rendered section: ${id}`);
}
for (const file of ['style.css','app.js','data.js','favicon.svg','.nojekyll']) await access(new URL(file, root));
assert.ok((await read('style.css')).includes('prefers-reduced-motion'));
assert.ok(html.includes('交互示意') && html.includes('未连接真实 AI'));
assert.equal((await read('data.js')).slice('window.FOCUS_DATA = '.length).trim().replace(/;$/, ''), (await read('research.json')).trim());
console.log(JSON.stringify({status:'passed',projects:5,globalSources:8,repositories:20,httpsSourceLinks:urls.length,checks:'content, dates, source protocols, capability boundary, privacy, static assets; browser interactions checked separately'}));
