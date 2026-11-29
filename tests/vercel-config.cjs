// Guard the header shape Vercel expects (header entries are key/value pairs, not routes).
const assert = require('node:assert/strict');
const fs = require('node:fs');
const config = JSON.parse(fs.readFileSync('vercel.json', 'utf8'));
assert.ok(Array.isArray(config.headers));
for (const route of config.headers) {
  assert.equal(typeof route.source, 'string');
  assert.ok(Array.isArray(route.headers) && route.headers.length > 0);
  for (const header of route.headers) {
    assert.deepEqual(Object.keys(header).sort(), ['key', 'value']);
    assert.equal(typeof header.key, 'string');
    assert.equal(typeof header.value, 'string');
  }
}
assert.ok(config.headers.some(route => route.source === '/sw.js' && route.headers.some(header => header.key === 'Cache-Control' && header.value.includes('no-store'))));
assert.ok(config.rewrites.at(-1).source.includes('sw\\.js'), 'Service worker must be excluded from SPA rewrite');
console.log('Vercel header structure and service-worker routing verified');
