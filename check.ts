// run after `npm run build`: every chapter, nav target and referenced image made it into out/
import assert from 'node:assert';
import { existsSync, readFileSync } from 'node:fs';

const html = readFileSync('out/index.html', 'utf8');
for (const [, id] of html.matchAll(/href="#([\w-]+)"/g)) assert.ok(html.includes(`id="${id}"`), `dead link #${id}`);
for (let n = 1; n <= 7; n++) assert.ok(html.includes(`id="slide-${n}"`), `missing slide ${n}`);
const images = new Set(html.match(/\/img\/\w+\.jpg/g));
assert.equal(images.size, 14);
for (const src of images) assert.ok(existsSync(`out${src}`), `missing ${src}`);
assert.equal(html.match(/class="next[ "]/g)?.length, 10, 'every page after the opening ends with a button');
const og = html.match(/property="og:image" content="([^"]+)"/)?.[1];
assert.ok(og, 'missing og:image');
assert.ok(existsSync(`out${new URL(og).pathname}`), 'og:image file not exported');
assert.match(html, /<form action="https:\/\/formsubmit\.co\/[^"]+" method="post"/, 'share form has somewhere to send');
console.log('ok: 7 slides, 14 images, nav links resolve');
