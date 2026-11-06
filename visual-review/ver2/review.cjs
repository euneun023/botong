/* eslint-disable @typescript-eslint/no-require-imports -- Standalone visual review runner. */
const { createRequire } = require('node:module');
const fs = require('node:fs/promises');
const path = require('node:path');
const bundled = createRequire('C:/Users/교육문화/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/package.json');
const { chromium } = bundled('playwright');
const sharp = bundled('sharp');
const root = path.resolve(__dirname, '../..');
const routes = [
  ['/', 'home', 'Home.png'], ['/about', 'about', '사업 소개.png'],
  ['/programs', 'programs', '세미나・강좌.png'], ['/archive', 'archive', '콘텐츠 아카이브.png'],
  ['/spaces', 'spaces', '공간 대여.png'], ['/apply/program', 'apply-program', '강좌 신청.png'],
  ['/apply/space', 'apply-space', '대관 신청.png'], ['/contact', 'contact', '문의 하기.png'],
];
const stage = process.argv[2] || 'first';
const base = process.env.QA_BASE_URL || 'http://localhost:3001';
async function ready(page) {
  await page.evaluate(async () => {
    for (const image of document.images) image.loading = 'eager';
    await document.fonts.ready;
    await Promise.all([...document.fonts].map(font => font.load()));
    await Promise.all([...document.images].map(image => image.decode().catch(() => {})));
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  });
}
async function measure(source, actual, name) {
  const sourceMeta = await sharp(source).metadata();
  const actualMeta = await sharp(actual).metadata();
  const height = Math.max(sourceMeta.height, actualMeta.height);
  const padded = async file => {
    const meta = await sharp(file).metadata();
    return sharp(file).flatten({ background: 'white' })
      .extend({ bottom: height - meta.height, background: 'white' }).removeAlpha().raw().toBuffer();
  };
  const a = await padded(source);
  const b = await padded(actual);
  const diff = Buffer.alloc(a.length);
  const overlay = Buffer.alloc(a.length);
  let sum = 0;
  for (let i = 0; i < a.length; i++) {
    const delta = a[i] - b[i];
    sum += delta * delta;
    diff[i] = Math.abs(delta);
    overlay[i] = Math.round((a[i] + b[i]) / 2);
  }
  const raw = { width: 1440, height, channels: 3 };
  const dir = path.join(__dirname, stage);
  await sharp({ create: { width: 2880, height, channels: 3, background: 'white' } })
    .composite([{ input: await sharp(a, { raw }).png().toBuffer(), left: 0, top: 0 },
      { input: await sharp(b, { raw }).png().toBuffer(), left: 1440, top: 0 }])
    .png().toFile(path.join(dir, `${name}-side-by-side.png`));
  await sharp(diff, { raw }).png().toFile(path.join(dir, `${name}-diff.png`));
  await sharp(overlay, { raw }).png().toFile(path.join(dir, `${name}-overlay.png`));
  return { sourceHeight: sourceMeta.height, actualHeight: actualMeta.height, normalizedRMSE: Math.sqrt(sum / a.length) / 255 };
}
(async () => {
  const dir = path.join(__dirname, stage);
  await fs.mkdir(dir, { recursive: true });
  const browser = await chromium.launch({ headless: true, executablePath: 'C:/Users/교육문화/AppData/Local/ms-playwright/chromium_headless_shell-1234/chrome-headless-shell-win64/chrome-headless-shell.exe' });
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  const results = [];
  for (const [route, name, image] of routes) {
    const response = await page.goto(base + route);
    await page.waitForLoadState('networkidle');
    await ready(page);
    const screenshot = path.join(dir, `${name}-1440.png`);
    await page.screenshot({ path: screenshot, fullPage: true });
    const metric = await measure(path.join(root, '이미지 소스', '전체이미지_ver2', image), screenshot, name);
    const widths = [];
    for (const width of [375, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 1000 });
      await ready(page);
      if (stage === 'after' && width !== 1440) await page.screenshot({ path: path.join(dir, `${name}-${width}.png`), fullPage: true });
      widths.push(await page.evaluate(() => ({ width: innerWidth, scrollWidth: document.documentElement.scrollWidth })));
    }
    results.push({ route, name, status: response.status(), ...metric, widths });
    await page.setViewportSize({ width: 1440, height: 1000 });
  }
  await browser.close();
  await fs.writeFile(path.join(dir, 'results.json'), JSON.stringify({ stage, base, results, errors }, null, 2));
  console.log(JSON.stringify({ results, errors }, null, 2));
})().catch(error => { console.error(error); process.exitCode = 1; });
