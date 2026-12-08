const { createRequire } = require('module');
const req = createRequire('/Users/zc/Documents/ai-space/backlinkLabs/package.json');
const { chromium } = req('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  page.on('pageerror', e => console.log('PAGEERROR:', e.message));
  page.on('console', m => { if (m.type() === 'error') console.log('CONSOLE:', m.text()); });
  await page.goto('http://127.0.0.1:5188/', { waitUntil: 'networkidle' });
  await page.click('#modelBtn');
  const info = await page.evaluate(() => {
    const ms = document.getElementById('modelSelect');
    const menu = document.getElementById('modelMenu');
    const cs = getComputedStyle(menu);
    return { open: ms.className, menuClass: cs.opacity + '/' + cs.visibility + '/' + cs.display, rect: menu.getBoundingClientRect().height };
  });
  console.log(JSON.stringify(info, null, 1));
  await browser.close();
})();
