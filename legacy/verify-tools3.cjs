const { chromium } = require("/Users/zc/Documents/ai-space/backlinkLabs/node_modules/playwright");
const BASE = "http://127.0.0.1:5188";
const fs = require("fs");
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  for (const slug of ["image-to-video","text-to-image","video-editor"]) {
    const page = await ctx.newPage();
    const errs=[]; page.on("pageerror",e=>errs.push(e.message));
    await page.goto(`${BASE}/${slug}/`, { waitUntil: "networkidle" });
    // default resolution now populated
    const resDef = await page.evaluate(()=>window.__toolState.settings.resolution);
    // open model menu (non-fixed pages)
    let modelOpts = null;
    if (slug !== "video-editor") {
      await page.click("#modelBtn");
      modelOpts = await page.$$eval("#modelMenu .model-option", els => els.length);
      await page.click("body");
    }
    // generate flow
    const input = await page.$("#fileInput");
    if (input) {
      const buf = slug==="video-editor" ? Buffer.from("00000") : Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==");
      await input.setInputFiles({ name: slug==="video-editor"?"v.mp4":"s.png", mimeType: slug==="video-editor"?"video/mp4":"image/png", buffer: buf });
    }
    await page.fill("#promptInput", "test prompt");
    await page.click("#generateBtn");
    await page.waitForSelector("#resultState:not([hidden])", { timeout: 4000 });
    const cap = await page.$eval("#resultCanvas", e => e.textContent.trim());
    await page.screenshot({ path: `shots/tool-${slug}.png`, fullPage: false });
    console.log(slug, { resDef, modelOpts, cap, errs });
    await page.close();
  }
  // homepage nav sanity: 3 tool links resolve
  const home = await ctx.newPage();
  await home.goto(`${BASE}/`, { waitUntil: "networkidle" });
  const navCount = await home.$$eval('a[href="/image-to-video/"], a[href="/text-to-image/"], a[href="/video-editor/"]', a=>a.length);
  console.log("homepage tool nav links:", navCount);
  await browser.close();
})();
