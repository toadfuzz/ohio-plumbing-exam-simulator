const fs = require('node:fs');
const crypto = require('node:crypto');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const path = require('node:path');
const read = file => fs.readFileSync(path.join('src', file));
let worker = read('sw.js').toString();
const events = {};
const scope = 'https://example.org/study/';
vm.runInNewContext(worker, { self: { registration: {scope}, addEventListener: (name, fn) => events[name] = fn } });
const assets = JSON.parse(worker.match(/const PRECACHE_ASSETS = (\[[^;]+\]);/)[1]);
const hash = crypto.createHash('sha256').update(worker);
const out = fs.mkdtempSync('pwa-stage-');
for (const asset of assets) {
  assert(/^\.\/[\w./-]+$/.test(asset) && !asset.includes('..'));
  const data = read(asset);
  if (asset.endsWith('.js')) new vm.Script(data.toString(), {filename:asset});
  hash.update(asset).update(data);
  const dest = path.join(out, asset);
  fs.mkdirSync(path.dirname(dest), {recursive:true});
  fs.writeFileSync(dest, data);
}
const manifest = JSON.parse(read('manifest.webmanifest'));
for (const icon of manifest.icons) {
  const data = read(icon.src);
  assert.equal(data.readUInt32BE(16)+'x'+data.readUInt32BE(20), icon.sizes);
  assert(assets.includes(icon.src));
}
assert(assets.includes(manifest.start_url));
for (const [,ref] of read('index.html').toString().matchAll(/(?:src|href)="([^"]+)"/g)) assert(assets.includes('./'+ref), ref);
assert(/PREFIX \+ "[^"]+"/.test(worker), 'Missing cache name');
worker = worker.replace(/PREFIX \+ "[^"]+"/, 'PREFIX + "' + hash.digest('hex').slice(0,24) + '"');
fs.writeFileSync(path.join(out,'sw.js'),worker);
// The download page is online-only. Keep native installers out of the offline cache.
fs.mkdirSync(path.join(out,'downloads'), {recursive:true});
fs.copyFileSync('src/downloads/index.html', path.join(out,'downloads/index.html'));
fs.copyFileSync('docs/cover.svg', path.join(out,'downloads/cover.svg'));
fs.renameSync(out,'pwa');
console.log('Validated and staged ' + assets.length + ' offline assets in pwa/');
