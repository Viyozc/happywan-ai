const { createRequire } = require('module');
const req = createRequire('/Users/zc/Documents/ai-space/backlinkLabs/package.json');
const { chromium } = req('playwright');
let pass = 0, fail = 0;
const ok = (c, name) => { if (c) { pass++; console.log('[ok]', name); } else { fail++; console.log('[FAIL]', name); } };
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  page.on('requestfailed', (r) => errors.push('reqfail: ' + r.url()));
  await page.goto('http://127.0.0.1:5188/image-editor/', { waitUntil: 'networkidle' });

  // 1 initial state
  ok(await page.locator('.promo-banner').isVisible(), 'promo banner visible');
  ok((await page.textContent('#cdH')) === '29', 'countdown hours start 29');
  ok(await page.locator('#generateBtn').isDisabled(), 'generate disabled initially');
  ok((await page.textContent('#modelName')).includes('Nano Banana Pro'), 'default model');

  // 2 countdown ticks
  const before = await page.textContent('#cdS');
  await page.waitForTimeout(1500);
  ok((await page.textContent('#cdS')) !== before, 'countdown ticking');

  // 3 banner close
  await page.click('#promoClose');
  ok((await page.locator('.promo-banner').count()) === 0, 'banner close removes it');

  // 4 theme toggle
  await page.click('#themeToggle');
  ok((await page.getAttribute('html', 'data-theme')) === 'light', 'theme switches to light');
  await page.waitForTimeout(400);
  const bodyBg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  ok(bodyBg === 'rgb(255, 255, 255)', 'light theme bg white');
  await page.click('#themeToggle');
  ok((await page.getAttribute('html', 'data-theme')) === 'dark', 'theme back to dark');

  // 5 model dropdown
  await page.click('#modelBtn');
  await page.waitForTimeout(300);
  ok(await page.locator('.model-option').first().isVisible(), 'model menu opens');
  const optCount = await page.locator('.model-option').count();
  ok(optCount === 5, `model menu shows 5 options (got ${optCount})`);
  await page.click('#modelMore');
  ok((await page.locator('.model-option').count()) === 8, 'expand reveals 8 models');
  await page.locator('.model-option', { hasText: 'GPT Image 2.5' }).click();
  ok((await page.textContent('#modelName')) === 'GPT Image 2.5', 'model selection updates');
  ok((await page.textContent('#creditHint')).includes('2 credits'), 'credit hint updates');

  // 6 chips
  await page.locator('#resRow .chip', { hasText: '4K' }).click();
  ok((await page.getAttribute('#resRow .chip:nth-child(3)', 'class')).includes('active'), 'resolution chip select');
  await page.locator('#arGrid .ar-card', { hasText: '16:9' }).click();
  ok((await page.getAttribute('#arGrid .ar-card[data-id="16:9"]', 'class')).includes('active'), 'aspect chip select');
  await page.locator('#fmtRow .chip', { hasText: 'JPG' }).click();
  ok((await page.textContent('#dlFmt')) === 'JPG', 'format chip updates download label');

  // 7 upload via file input
  await page.setInputFiles('#fileInput', ['recon/full.png']);
  ok((await page.textContent('#imgCount')) === '1/8', 'image count 1/8');
  ok((await page.locator('.thumb').count()) === 1, 'thumbnail rendered');
  // remove
  await page.click('.thumb button');
  ok((await page.textContent('#imgCount')) === '0/8', 'remove restores 0/8');
  // re-add for generate
  await page.setInputFiles('#fileInput', ['recon/full.png']);

  // 8 prompt + generate flow
  await page.fill('#promptInput', 'Make the background a studio scene');
  ok(!(await page.locator('#generateBtn').isDisabled()), 'generate enabled after inputs');
  await page.click('#generateBtn');
  ok(await page.locator('#genState').isVisible(), 'generating state shows');
  await page.waitForSelector('#resultState:not([hidden])', { timeout: 5000 });
  ok(await page.locator('#resultState').isVisible(), 'result state shows');
  const bg = await page.evaluate(() => document.getElementById('resultCanvas').style.backgroundImage);
  ok(bg.includes('blob:'), 'result canvas uses uploaded image');

  // 9 t2i tab
  await page.click('[data-mode="t2i"]');
  ok(!(await page.locator('#imagesField').isVisible()), 'upload hidden in t2i mode');
  ok((await page.getAttribute('#arGrid .ar-card[data-id="auto"]', 'style'))?.includes('none'), 'Auto hidden in t2i mode');
  await page.click('#generateBtn');
  await page.waitForSelector('#resultState:not([hidden])', { timeout: 5000 });
  const txt = await page.textContent('#resultCanvas');
  ok(txt.includes('Placeholder output'), 't2i placeholder result');

  // 10 FAQ accordion
  await page.locator('.faq-item .faq-q').first().click();
  ok(await page.locator('.faq-item.open').first().isVisible(), 'faq opens');

  // 11 use cases rendered
  ok((await page.locator('.uc-card').count()) === 6, '6 use case cards');

  // 12 footer links
  ok((await page.locator('#fl-video a').count()) === 26, 'footer video links 26');

  // 13 clean console
  ok(errors.length === 0, 'no page errors/console failures' + (errors.length ? ' — ' + errors.join(' | ') : ''));

  console.log(`\n${pass} passed, ${fail} failed`);
  // screenshots for review
  await page.goto('http://127.0.0.1:5188/image-editor/', { waitUntil: 'networkidle' });
  await page.screenshot({ path: 'shots/clone-top.png' });
  await page.evaluate(() => document.querySelector('.workspace').scrollIntoView());
  await page.waitForTimeout(400);
  await page.screenshot({ path: 'shots/clone-workspace.png' });
  await page.evaluate(() => window.scrollBy(0, 600));
  await page.waitForTimeout(300);
  await page.screenshot({ path: 'shots/clone-workspace2.png' });
  await browser.close();
  process.exit(fail ? 1 : 0);
})();
