/* Genera las imágenes de marca: public/og.png (ES), public/og-en.png (EN) y public/apple-touch-icon.png.
   Se renderizan con Playwright desde HTML, con las mismas fuentes e iconos del sitio.
   Uso: node scripts/brand-assets.mjs */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import * as simple from 'simple-icons';

const root = fileURLToPath(new URL('..', import.meta.url));
const nm = (p) => `data:font/woff2;base64,${readFileSync(join(root, 'node_modules', p)).toString('base64')}`;
const sans = nm('@fontsource-variable/instrument-sans/files/instrument-sans-latin-wght-normal.woff2');
const mono = nm('@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff2');
const aws = (f) => readFileSync(join(root, 'node_modules/aws-icons/icons/architecture-service', `${f}.svg`), 'utf8').replace(/<title>[\s\S]*?<\/title>/, '').replace('<svg', '<svg width="56" height="56"');
const si = (k) => { const i = simple[`si${k}`]; return `<span class="si"><svg viewBox="0 0 24 24" width="30" height="30" fill="#${i.hex}"><path d="${i.path}"/></svg></span>`; };
const icons = [si('Nextdotjs'), aws('AmazonAPIGateway'), aws('AWSLambda'), aws('AmazonSimpleQueueService'), aws('AmazonAurora')];

const copy = {
  es: { role: 'Ingeniero de software full-stack', line: 'React y Next.js, Node y Python, serverless en AWS.', foot: 'Abierto a empleo y freelance' },
  en: { role: 'Full-stack software engineer', line: 'React and Next.js, Node and Python, serverless on AWS.', foot: 'Open to roles and freelance' },
};

const css = `
@font-face { font-family: S; src: url(${sans}) format('woff2'); font-weight: 100 900; }
@font-face { font-family: M; src: url(${mono}) format('woff2'); }
* { box-sizing: border-box; margin: 0; }
body { width: 1200px; height: 630px; background: #F6F4EF; color: #15151A; font-family: S; position: relative; overflow: hidden; }
.dots { position: absolute; inset: 0; background-image: radial-gradient(circle, rgba(21,21,26,.16) 1.2px, transparent 1.8px); background-size: 24px 24px; -webkit-mask-image: radial-gradient(ellipse 60% 80% at 85% 20%, #000 10%, transparent 70%); }
.in { position: absolute; inset: 72px 80px; display: flex; flex-direction: column; }
.top { display: flex; align-items: center; gap: 16px; width: 100%; font-size: 26px; font-weight: 600; letter-spacing: -.01em; }
.mark { width: 52px; height: 52px; border-radius: 12px; background: #15151A; color: #F6F4EF; display: grid; place-items: center; font: 700 20px M; letter-spacing: -.02em; }
h1 { margin-top: 64px; font-size: 76px; white-space: nowrap; font-weight: 650; letter-spacing: -.045em; line-height: 1; }
.line { margin-top: 22px; font-size: 27px; white-space: nowrap; color: #5A5761; letter-spacing: -.01em; }
.chain { margin-top: auto; display: flex; align-items: center; gap: 0; }
.chain > * { flex: none; }
.chain i { width: 44px; height: 2px; background: repeating-linear-gradient(90deg, #CCC7BC 0 6px, transparent 6px 12px); }
.chain i.hot { background: linear-gradient(90deg, transparent, #E0202F); }
.si { width: 56px; height: 56px; border-radius: 12px; background: #fff; border: 1px solid #E1DDD4; display: grid; place-items: center; }
.foot { margin-left: auto; font-size: 21px; font-weight: 500; color: #3B3A41; display: flex; align-items: center; gap: 12px; }
.dot { width: 12px; height: 12px; border-radius: 50%; background: #19C2BE; box-shadow: 0 0 0 5px rgba(25,194,190,.2); }
.bar { position: absolute; left: 0; right: 0; bottom: 0; height: 10px; background: #E0202F; }
`;
const og = (c) => `<!doctype html><html><head><style>${css}</style></head><body><div class="dots"></div><div class="in">
  <div class="top"><span class="mark">JD</span>Juan Diego Valdés M.<p class="foot"><span class="dot"></span>${c.foot}</p></div>
  <h1>${c.role}</h1>
  <p class="line">${c.line}</p>
  <div class="chain">${icons.map((x, i) => (i ? `<i class="${i === 2 ? 'hot' : ''}"></i>` : '') + x).join('')}</div>
</div><div class="bar"></div></body></html>`;

const touch = `<!doctype html><html><head><style>@font-face { font-family: M; src: url(${mono}) format('woff2'); } * { margin: 0; } body { width: 180px; height: 180px; background: #15151A; color: #F6F4EF; display: grid; place-items: center; font: 700 72px M; letter-spacing: -.04em; }</style></head><body>JD</body></html>`;

const browser = await chromium.launch();
const page = await (await browser.newContext({ deviceScaleFactor: 1 })).newPage();
for (const [lang, file] of [['es', 'og.png'], ['en', 'og-en.png']]) {
  await page.setViewportSize({ width: 1200, height: 630 });
  await page.setContent(og(copy[lang]), { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: join(root, 'public', file) });
}
await page.setViewportSize({ width: 180, height: 180 });
await page.setContent(touch, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: join(root, 'public', 'apple-touch-icon.png') });
await browser.close();
console.log('og.png, og-en.png y apple-touch-icon.png generados en public/');
