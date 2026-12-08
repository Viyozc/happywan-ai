const { chromium } = require("/Users/zc/Documents/ai-space/backlinkLabs/node_modules/playwright");
const BASE = "http://127.0.0.1:5188";
const png = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==");
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  for (const slug of ["text-to-video","reference-to-video"]) {
    const page = await ctx.newPage();
    await page.goto(`${BASE}/${slug}/`, { waitUntil: "networkidle" });
    if (slug==="reference-to-video") {
      const inp = await page.$("#fileInput");
      await inp.setInputFiles([{name:"r.png",mimeType:"image/png",buffer:png},{name:"r.mp3",mimeType:"audio/mpeg",buffer:Buffer.from("ID3")}]);
      await page.fill("#promptInput","coastal road to city street");
    } else {
      await page.fill("#promptInput","a dragon flying over mountains");
    }
    await page.screenshot({ path: `shots/tool-${slug}.png`, fullPage: false });
    console.log("shot", slug);
    await page.close();
  }
  await browser.close();
})();
