// Verify the worker leaves submissions/admin alone and provides an honest offline navigation fallback.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const listeners = {};
const context = { URL, Response, self: { location: { origin: 'https://example.test' }, addEventListener: (name, fn) => { listeners[name] = fn; }, skipWaiting() {}, clients: { claim() {} } }, fetch: async () => { throw new Error('offline'); } };
vm.runInNewContext(fs.readFileSync('public/sw.js', 'utf8'), context);
async function check() {
  let result;
  const send = request => { result = undefined; listeners.fetch({ request, respondWith: promise => { result = promise; } }); return result; };
  assert.equal(send({ method:'POST', mode:'cors', url:'https://example.test/api/leads' }), undefined);
  assert.equal(send({ method:'GET', mode:'navigate', url:'https://example.test/admin' }), undefined);
  assert.equal(send({ method:'GET', mode:'cors', url:'https://example.test/api/leads' }), undefined);
  const response = await send({ method:'GET', mode:'navigate', url:'https://example.test/services' });
  assert.equal(response.status, 503);
  assert.match(await response.text(), /Reconnect to the internet/);
  console.log('Install worker: API and admin bypass; offline navigation fallback passed');
}
check().catch(error => { console.error(error); process.exit(1); });
