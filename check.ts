// run after `npm run build`: every chapter, nav target and referenced image is there
import assert from 'node:assert';
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { shareStory } from './app/actions.ts';
import { MAX_AGE, newToken, passwordOk, tokenOk } from './app/admin/session.ts';

// the page reads published stories per request, so ask a running server for it
const server = spawn('node_modules/.bin/next', ['start', '-p', '3999'], { stdio: 'ignore' });
process.on('exit', () => server.kill());
let html = '';
for (let i = 0; !html && i < 50; i++) {
  await new Promise((done) => setTimeout(done, 200));
  html = await fetch('http://localhost:3999/').then((r) => r.text()).catch(() => '');
}
server.kill();
for (const [, id] of html.matchAll(/href="#([\w-]+)"/g)) assert.ok(html.includes(`id="${id}"`), `dead link #${id}`);
for (let n = 1; n <= 7; n++) assert.ok(html.includes(`id="slide-${n}"`), `missing slide ${n}`);
const images = new Set(html.match(/\/img\/\w+\.jpg/g));
assert.equal(images.size, 14);
for (const src of images) assert.ok(existsSync(`public${src}`), `missing ${src}`);
assert.equal(html.match(/class="next[ "]/g)?.length, 10, 'every page after the opening ends with a button');
const og = html.match(/property="og:image" content="([^"]+)"/)?.[1];
assert.ok(og, 'missing og:image');
assert.ok(existsSync('app/opengraph-image.jpg'), 'og:image file missing');
// the story action, up to the point where it would reach the database
const send = (fields: Record<string, string>) => {
  const form = new FormData();
  for (const [k, v] of Object.entries(fields)) form.set(k, v);
  return shareStory({ ok: false, message: '' }, form);
};
assert.match((await send({ story: '  ' })).message, /write something/);
assert.match((await send({ story: 'spam', website: 'x' })).message, /Thank you/);
delete process.env.MONGODB_URI;
console.error = () => {};
assert.match((await send({ story: 'hello', mode: 'named', name: ' ' })).message, /add your name/);
assert.deepEqual((await send({ story: 'hello' })).ok, false, 'a missing database must not report success');
// admin login: no password set means nobody gets in
delete process.env.ADMIN_PASSWORD;
assert.ok(!passwordOk('') && !tokenOk('9999999999999.x'));
process.env.ADMIN_PASSWORD = 'test-only';
assert.ok(passwordOk('test-only') && !passwordOk('wrong'));
assert.ok(tokenOk(newToken()));
assert.ok(!tokenOk(newToken(Date.now() - MAX_AGE * 1000 - 1)), 'expired');
assert.ok(!tokenOk(newToken().replace(/.$/, (c) => (c === '0' ? '1' : '0'))), 'tampered');
console.log('ok: 7 slides, 14 images, nav links resolve');
