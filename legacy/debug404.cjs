const { createRequire } = require('module');
const req = createRequire('/Users/zc/Documents/ai-space/backlinkLabs/package.json');
const { chromium } = req('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  page.on('response', r => { if (r.status() === 404) console.log('404:', r.url()); });
  await page.goto('http://127.0.0.1:5188/', { waitUntil: 'networkidle' });
  await page.click('.nav-item.has-menu:nth-of-type(2) .nav-link');
  await page.waitForTimeout(200);
  await page.click('.nav-menu a[href="/image-editor/"]');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1000);
  await browser.close();
})();
