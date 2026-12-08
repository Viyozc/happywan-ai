const { chromium } = require("/Users/zc/Documents/ai-space/backlinkLabs/node_modules/playwright");
const BASE = "http://127.0.0.1:5188";

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext();

  // image-to-video: upload + generate (video result)
  {
    const page = await ctx.newPage();
    const errs=[]; page.on("pageerror",e=>errs.push(e.message));
    await page.goto(`${BASE}/image-to-video/`, { waitUntil: "networkidle" });
    // inject a fake image file
    const input = await page.$("#fileInput");
    await input.setInputFiles({ name: "src.png", mimeType: "image/png", buffer: Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==") });
    await page.fill("#promptInput", "a cat blinking");
    const disabledBefore = await page.$eval("#generateBtn", b => b.disabled);
    // click generate
    await page.click("#generateBtn");
    const genLabel = await page.$eval("#genLabel", e => e.textContent);
    await page.waitForSelector("#resultState:not([hidden])", { timeout: 4000 });
    const canvasCls = await page.$eval("#resultCanvas", e => e.className);
    const cap = await page.$eval("#resultCanvas", e => e.textContent.trim().slice(0,40));
    console.log("image-to-video:", { disabledBefore, genLabel, canvasCls, cap, errs });
    await page.close();
  }

  // text-to-image: no upload needed, prompt enables generate -> image result
  {
    const page = await ctx.newPage();
    const errs=[]; page.on("pageerror",e=>errs.push(e.message));
    await page.goto(`${BASE}/text-to-image/`, { waitUntil: "networkidle" });
    const disabledBefore = await page.$eval("#generateBtn", b => b.disabled);
    await page.fill("#promptInput", "a red balloon");
    const disabledAfter = await page.$eval("#generateBtn", b => b.disabled);
    await page.click("#generateBtn");
    await page.waitForSelector("#resultState:not([hidden])", { timeout: 4000 });
    const cap = await page.$eval("#resultCanvas", e => e.textContent.trim().slice(0,40));
    console.log("text-to-image:", { disabledBefore, disabledAfter, cap, errs });
    await page.close();
  }

  // video-editor: fixed model + video upload needed
  {
    const page = await ctx.newPage();
    const errs=[]; page.on("pageerror",e=>errs.push(e.message));
    await page.goto(`${BASE}/video-editor/`, { waitUntil: "networkidle" });
    const modelName = await page.$eval("#modelName", e => e.textContent);
    const modelLocked = await page.$("#modelMenu") === null;
    const input = await page.$("#fileInput");
    await input.setInputFiles({ name: "v.mp4", mimeType: "video/mp4", buffer: Buffer.from("00000") });
    await page.fill("#promptInput", "make it sunset");
    const disabledBefore = await page.$eval("#generateBtn", b => b.disabled);
    await page.click("#generateBtn");
    await page.waitForSelector("#resultState:not([hidden])", { timeout: 4000 });
    const cap = await page.$eval("#resultCanvas", e => e.textContent.trim().slice(0,40));
    console.log("video-editor:", { modelName, modelLocked, disabledBefore, cap, errs });
    await page.close();
  }

  // image-editor (existing) still works after nav edits
  {
    const page = await ctx.newPage();
    const errs=[]; page.on("pageerror",e=>errs.push(e.message));
    await page.goto(`${BASE}/image-editor/`, { waitUntil: "networkidle" });
    const title = await page.$eval("h1", e => e.textContent);
    const iaeLinks = await page.$$eval('.sidebar a[href="/image-to-video/"]', a=>a.length);
    console.log("image-editor:", { title, iaeLinks, errs });
    await page.close();
  }

  await browser.close();
})();
