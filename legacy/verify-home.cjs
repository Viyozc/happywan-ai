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
  await page.goto('http://127.0.0.1:5188/', { waitUntil: 'networkidle' });

  // hero
  ok((await page.textContent('h1')).includes('AI Video Generator'), 'h1 present');
  ok(await page.locator('.announce-pill').isVisible(), 'announce pill');
  ok((await page.locator('.hero-model-pills .pill').count()) === 4, '4 model pills');
  ok((await page.textContent('#vModelName')) === 'Seedance 2.5', 'default video model');

  // banner countdown ticking
  const s1 = await page.textContent('#cdS');
  await page.waitForTimeout(1200);
  ok((await page.textContent('#cdS')) !== s1, 'banner countdown ticks');
  const ms1 = await page.textContent('#offMs');
  await page.waitForTimeout(600);
  ok((await page.textContent('#offMs')) !== ms1, 'offer countdown ticks');

  // video tabs
  await page.click('[data-vtab="t2v"]');
  ok(!(await page.locator('#refField').isVisible()), 't2v hides reference upload');
  ok(!(await page.locator('#durField').isVisible()), 't2v hides duration');
  await page.click('[data-vtab="mr"]');
  ok(await page.locator('#refField').isVisible(), 'mr shows reference upload');

  // model dropdown
  await page.click('#vModelBtn');
  await page.waitForTimeout(300);
  ok((await page.locator('#vModelMenu .model-option').count()) === 4, '4 video models');
  await page.locator('#vModelMenu .model-option', { hasText: 'Seedance 2.0 Fast' }).click();
  ok((await page.textContent('#vModelName')) === 'Seedance 2.0 Fast', 'video model switch');

  // toggles + hint
  await page.click('#veToggle');
  ok(!(await page.locator('#modeHint').isHidden()), 'mode hint appears on Video Edit');
  await page.click('#hintClose');
  ok(await page.locator('#modeHint').isHidden(), 'hint close works');

  // upload
  await page.setInputFiles('#vFileInput', ['recon/full.png']);
  ok((await page.textContent('#refCount')) === '1/50', 'ref count 1/50');
  ok((await page.locator('#vThumbs .thumb').count()) === 1, 'ref thumb');

  // resolution + ratio + duration + batch
  await page.locator('#vResRow .chip', { hasText: '1080p' }).click();
  ok((await page.getAttribute('#vResRow .chip:nth-child(3)', 'class')).includes('active'), 'resolution chip');
  await page.locator('#vArGrid .ar-card', { hasText: '16:9' }).first().click();
  ok((await page.getAttribute('#vArGrid .ar-card[data-id="16:9"]', 'class')).includes('active'), 'ratio chip');
  await page.locator('#durSlider').evaluate(el => { el.value = 10; el.dispatchEvent(new Event('input')); });
  ok((await page.textContent('#durLabel')) === '10 s', 'duration slider');
  await page.click('#batchPlus');
  ok((await page.textContent('#batchVal')) === '2', 'batch increment');

  // generate
  await page.click('#vGenerateBtn');
  ok((await page.textContent('#vGenLabel')) === 'Generating…', 'generating label');
  await page.waitForTimeout(2000);
  ok((await page.textContent('#vGenLabel')) === 'Generate', 'generate restores');

  // carousel
  await page.click('#vpNext');
  ok((await page.locator('.vp-card').nth(1).getAttribute('class')).includes('active'), 'carousel next');

  // capability guide tabs
  await page.locator('.cg-tabs .chip', { hasText: 'Seedance 2.0' }).first().click();
  ok((await page.textContent('#capBody')).includes('12 mixed materials'), 'cap guide switches to 2.0');

  // sections rendered
  ok((await page.locator('.gal-item').count()) === 8, '8 gallery items');
  ok((await page.locator('.feat-card').count()) === 6, '6 feature cards');
  ok((await page.locator('.home-uc-card').count()) === 9, '9 use case cards');
  ok((await page.locator('.tst-card').count()) === 12, '12 testimonials');
  ok((await page.locator('.plan-card').count()) === 4, '4 plan cards');
  ok((await page.locator('.home-faq .faq-item').count()) === 14, '14 faq items');
  ok((await page.locator('.pay-badge').count()) === 10, '10 payment badges');

  // pricing toggles
  const p1 = await page.locator('.plan-card').first().innerText();
  ok(p1.includes('178.80') && !p1.includes('89.40'), 'annual pricing shown');
  await page.locator('.seg-toggle button[data-bill="monthly"]').click();
  const p2 = await page.locator('.plan-card').first().innerText();
  ok(!p2.includes('178.80') && p2.includes('14.90'), 'monthly pricing after toggle');
  await page.locator('.seg-toggle button[data-bill="annually"]').click();

  // qty slider on Max plan
  const maxCard = page.locator('.plan-card').nth(3);
  await maxCard.locator('.qty-slider').evaluate(el => { el.value = 3; el.dispatchEvent(new Event('input')); });
  ok((await page.locator('.plan-card').nth(3).innerText()).includes('299.70'), 'max plan qty 3x re-renders');

  // faq accordion
  await page.locator('.home-faq .faq-q').first().click();
  ok((await page.textContent('.home-faq .faq-item.open')).includes('revolutionary multi-modal'), 'faq opens with answer');

  // theme
  await page.click('#themeToggle');
  ok((await page.getAttribute('html', 'data-theme')) === 'light', 'light theme');
  await page.click('#themeToggle');

  // navigation to image-editor
  await page.click('.nav-item.has-menu:nth-of-type(2) .nav-link');
  await page.waitForTimeout(200);
  await page.click('.nav-menu a[href="/image-editor/"]');
  await page.waitForLoadState('networkidle');
  ok(page.url().includes('/image-editor'), 'nav to image-editor page');
  ok((await page.textContent('h1')).trim() === 'Image Editor', 'editor page h1');
  ok(await page.locator('.sidebar').isVisible(), 'editor sidebar visible');

  ok(errors.length === 0, 'no page errors — ' + (errors.length ? errors.join(' | ').slice(0, 300) : 'clean'));

  console.log(`\n${pass} passed, ${fail} failed`);
  // screenshots
  await page.goto('http://127.0.0.1:5188/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  await page.screenshot({ path: 'shots/home-hero.png' });
  await page.evaluate(() => window.scrollTo(0, 850)); await page.waitForTimeout(300);
  await page.screenshot({ path: 'shots/home-hero2.png' });
  for (const [sel, name] of [['#inspired', 'home-gallery'], ['#features', 'home-features'], ['#usecases', 'home-usecases'], ['#pricing', 'home-pricing'], ['#pricing .offer-banner', 'home-offer']]) {
    await page.evaluate((s) => document.querySelector(s)?.scrollIntoView(), sel);
    await page.waitForTimeout(300);
    await page.screenshot({ path: `shots/${name}.png` });
  }
  await browser.close();
  process.exit(fail ? 1 : 0);
})();
