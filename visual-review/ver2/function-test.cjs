/* eslint-disable @typescript-eslint/no-require-imports -- Standalone browser QA runner. */
const { createRequire } = require('node:module');
const fs = require('node:fs/promises');
const path = require('node:path');
const bundled = createRequire('C:/Users/교육문화/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/package.json');
const { chromium } = bundled('playwright');
const base = process.env.QA_BASE_URL || 'http://localhost:3002';
const routes = ['/', '/about', '/programs', '/archive', '/spaces', '/apply/program', '/apply/space', '/contact'];
(async () => {
  const browser = await chromium.launch({ headless: true, executablePath: 'C:/Users/교육문화/AppData/Local/ms-playwright/chromium_headless_shell-1234/chrome-headless-shell-win64/chrome-headless-shell.exe' });
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  const page = await context.newPage();
  const errors = [], pages = [], forms = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  const links = new Set();
  for (const route of routes) {
    const response = await page.goto(base + route);
    await page.waitForLoadState('networkidle');
    const info = await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all([...document.fonts].map(font => font.load()));
      await Promise.all([...document.images].map(image => image.decode().catch(() => {})));
      return { images: [...document.images].map(image => ({ src: image.getAttribute('src'), loaded: image.naturalWidth > 0 })),
        fonts: [...document.fonts].filter(font => !font.family.includes('Fallback')).map(font => ({ family: font.family, loaded: font.status === 'loaded' })),
        links: [...document.querySelectorAll('a')].map(link => link.getAttribute('href')).filter(Boolean),
        unlabeled: [...document.querySelectorAll('input,select,textarea')].filter(input => !input.labels?.length).map(input => input.name) };
    });
    info.links.forEach(href => links.add(href));
    pages.push({ route, status: response.status(), ...info });
  }
  const linkStatus = [];
  for (const href of links) if (href.startsWith('/')) linkStatus.push({ href, status: (await context.request.get(base + href)).status() });
  const navigation = [];
  await page.goto(base);
  for (const href of ['/about', '/programs', '/archive', '/spaces', '/apply/program']) {
    await page.locator(`.site-header nav a[href="${href}"]`).click();
    await page.waitForURL('**' + href);
    navigation.push({ href, ok: true });
  }
  for (const href of ['/apply/space', '/contact', '/apply/program']) {
    await page.locator(`.application-nav:visible a[href="${href}"]`).click();
    await page.waitForURL('**' + href);
    navigation.push({ href, selected: await page.locator(`.application-nav:visible a[href="${href}"]`).getAttribute('aria-current') });
  }
  for (const [route, kind] of [['/apply/program', 'program'], ['/apply/space', 'space'], ['/contact', 'contact']]) {
    await page.goto(base + route);
    await page.waitForLoadState('networkidle');
    const form = page.locator('form');
    const submit = form.getByRole('button', { name: '제출하기' });
    const result = { route, checks: {} };
    await submit.click();
    result.checks.requiredRejected = await form.evaluate(element => !element.checkValidity());
    for (const [name, value] of [['applicant', '테스트 신청자'], ['name', '테스트 이름'], ['purpose', '테스트 행사'], ['phone', '123'], ['email', 'bad']]) {
      const field = form.locator(`[name="${name}"]`);
      if (await field.count()) await field.fill(value);
    }
    result.checks.invalidPhoneRejected = await form.locator('[name=phone]').evaluate(input => !input.validity.valid);
    result.checks.invalidEmailRejected = await form.locator('[name=email]').evaluate(input => !input.validity.valid);
    await submit.click();
    result.checks.phoneMessage = (await form.innerText()).includes('010-0000-0000');
    await form.locator('[name=phone]').fill('010-1234-5678');
    await submit.click();
    result.checks.emailMessage = (await form.innerText()).includes('올바른 이메일');
    await form.locator('[name=email]').fill('qa@example.com');
    if (kind === 'program') {
      await form.locator('select').selectOption({ index: 1 });
      await form.locator('[name=time]').fill('2026-12-01T10:00');
      await form.locator('[name=count]').fill('2');
    }
    if (kind === 'space') {
      await form.locator('[name=startTime]').fill('2026-12-01T12:00');
      await form.locator('[name=endTime]').fill('2026-12-01T11:00');
      await form.locator('[name=count]').fill('2');
      await form.locator('[name=attendees]').setInputFiles({ name: 'synthetic-qa.txt', mimeType: 'text/plain', buffer: Buffer.from('synthetic fixture') });
      result.checks.fileNameVisible = (await form.locator('.space-file-name').innerText()).includes('synthetic-qa.txt');
    }
    for (const name of ['message', 'request', 'notes']) {
      const field = form.locator(`[name="${name}"]`);
      if (await field.count()) await field.fill('합성 입력\n두 번째 줄');
    }
    result.checks.consentRequired = await form.locator('[name=privacyConsent]').evaluate(input => !input.validity.valid);
    await form.locator('[name=privacyConsent]').focus();
    await page.keyboard.press('Space');
    result.checks.keyboardConsent = await form.locator('[name=privacyConsent]').isChecked();
    if (kind === 'space') {
      await submit.click();
      result.checks.timeOrderRejected = (await form.innerText()).includes('끝나는 시간은 시작 시간보다 늦어야 합니다.');
      await form.locator('[name=endTime]').fill('2026-12-01T13:00');
    }
    await page.evaluate(() => {
      window.__ver2StorageWrites = 0;
      const original = Storage.prototype.setItem;
      Storage.prototype.setItem = function (...args) { window.__ver2StorageWrites++; return original.apply(this, args); };
    });
    const requests = [], logs = [];
    const requestListener = request => requests.push({ method: request.method(), url: request.url() });
    const consoleListener = message => logs.push(message.type());
    page.on('request', requestListener);
    page.on('console', consoleListener);
    await submit.focus();
    await page.keyboard.press('Enter');
    await page.waitForTimeout(150);
    result.checks.notice = await form.locator('[role=status]').allTextContents();
    result.checks.requests = requests;
    result.checks.consoleOutputCount = logs.length;
    result.checks.storage = await page.evaluate(() => ({ local: localStorage.length, session: sessionStorage.length, writes: window.__ver2StorageWrites }));
    page.off('request', requestListener);
    page.off('console', consoleListener);
    forms.push(result);
  }
  const report = { pages, linkStatus, navigation, forms, errors };
  await fs.writeFile(path.join(__dirname, 'function-results.json'), JSON.stringify(report, null, 2));
  console.log(JSON.stringify({ pageStatus: pages.map(p => [p.route, p.status]), brokenImages: pages.flatMap(p => p.images.filter(i => !i.loaded)), linkStatus, navigation, forms, errors }, null, 2));
  await browser.close();
})().catch(error => { console.error(error); process.exitCode = 1; });
