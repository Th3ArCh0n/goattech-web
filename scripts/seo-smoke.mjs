import assert from 'node:assert/strict';
import http from 'node:http';

const base = new URL(process.env.SEO_SMOKE_URL ?? 'http://localhost:3327');
const apex = 'https://goattechllc.com';
const skipHost = process.env.SEO_SMOKE_SKIP_HOST === '1';

function get(path, host) {
  const url = new URL(path, base);
  if (!host) return fetch(url, { redirect: 'manual' })
    .then(async (res) => ({ status: res.status, header: res.headers.get('location'), body: await res.text() }));
  assert.equal(url.protocol, 'http:', 'Use a local HTTP origin for Host-header assertions');
  return new Promise((resolve, reject) => {
    http.get(url, { headers: { Host: host } }, (res) => {
      let body = '';
      res.setEncoding('utf8').on('data', (chunk) => { body += chunk; });
      res.on('end', () => resolve({ status: res.statusCode, header: res.headers.location, body }));
    }).on('error', reject);
  });
}

const expected = ['/', '/business-it', '/contact', '/flags', '/phones', '/surveillance', '/verticals'];
const notIndexed = ['/details-matter', '/newcomp', '/training'];
const titles = new Set();
for (const route of [...expected, ...notIndexed]) {
  const { status, body } = await get(route);
  assert.equal(status, 200, route);
  const canonical = new URL(route, apex).href;
  assert.equal(new URL(body.match(/rel="canonical" href="([^"]+)"/)?.[1]).href, canonical, route);
  assert.equal(new URL(body.match(/property="og:url" content="([^"]+)"/)?.[1]).href, canonical, route);
  const title = body.match(/<title>([^<]+)<\/title>/)?.[1];
  assert.ok(title, route);
  assert.ok(!titles.has(title), title);
  titles.add(title);
  assert.equal(body.includes('content="noindex, follow"'), notIndexed.includes(route), route);
  assert.match(body, /<h1\b/, route);
}

const robots = await get('/robots.txt');
assert.equal(robots.status, 200);
assert.match(robots.body, /User-Agent: \*/);
assert.ok(robots.body.includes(`Sitemap: ${apex}/sitemap.xml`));

const sitemap = await get('/sitemap.xml');
assert.equal(sitemap.status, 200);
assert.deepEqual([...sitemap.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).sort(),
  expected.map((path) => new URL(path, apex).href).sort());

assert.equal((await get('/404')).status, 404);
assert.equal((await get('/__seo-probe-missing')).status, 404);
assert.equal((await get('/elevator')).status, 308);
assert.equal((await get('/elevator')).header, '/phones');
assert.equal((await get('/home')).status, 308);
assert.equal((await get('/portal')).header, 'https://goatportal.com');

const home = await get('/');
assert.match(home.body, /application\/ld\+json/);
assert.match(home.body, /"@type":"Organization"/);
assert.match(home.body, /href="\/phones"/);
const phone = await get('/phones?utm_source=seo-smoke');
assert.match(phone.body, /Business VoIP Phone Systems in Grand Rapids/);
assert.ok(phone.body.includes('rel="canonical" href="https://goattechllc.com/phones"'));
assert.match(phone.body, /Request a phone quote/);
assert.match(phone.body, /\/images\/phones-480\.webp 480w/);
assert.equal((await get('/images/phones-480.webp')).status, 200);
const contact = await get('/contact?service=business-phones');
assert.match(contact.body, /Request topic:.*Business phone systems/);
assert.match(contact.body, /Phone \(optional\)/);
assert.ok(contact.body.includes('rel="canonical" href="https://goattechllc.com/contact"'));

if (!skipHost) {
  const www = 'www.goattechllc.com';
  for (const [path, location] of [
    ['/', `${apex}/`],
    ['/phones?utm_source=seo-smoke', `${apex}/phones?utm_source=seo-smoke`],
    ['/elevator?source=old', `${apex}/phones?source=old`],
    ['/home', `${apex}/`],
  ]) {
    const response = await get(path, www);
    assert.equal(response.status, 308, path);
    assert.equal(new URL(response.header).href, new URL(location).href, path);
  }
  assert.equal((await get('/api/health', 'goattechllc.com')).status, 200);
}
console.log('SEO smoke checks passed');
