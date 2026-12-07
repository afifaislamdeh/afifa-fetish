// run after `npm run build`: every chapter, nav target and referenced image made it into out/
import assert from 'node:assert';
import { existsSync, readFileSync } from 'node:fs';

const html = readFileSync('out/index.html', 'utf8');
for (const [, id] of html.matchAll(/href="#([\w-]+)"/g)) assert.ok(html.includes(`id="${id}"`), `dead link #${id}`);
for (let n = 1; n <= 7; n++) assert.ok(html.includes(`id="slide-${n}"`), `missing slide ${n}`);
const images = new Set(html.match(/\/img\/\w+\.jpg/g));
assert.equal(images.size, 14);
for (const src of images) assert.ok(existsSync(`out${src}`), `missing ${src}`);
console.log('ok: 7 slides, 14 images, nav links resolve');
