const { chromium } = require("/Users/zc/Documents/ai-space/backlinkLabs/node_modules/playwright");
const BASE = "http://127.0.0.1:5188";
const png = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==");
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 } });

  // text-to-video
  {
    const page = await ctx.newPage();
    const errs=[]; page.on("pageerror",e=>errs.push(e.message));
    await page.goto(`${BASE}/text-to-video/`, { waitUntil: "networkidle" });
    const r = await page.evaluate(()=>({
      title: document.querySelector("#heroTitle").textContent,
      feat: document.querySelectorAll("#featWrap .feature-row").length,
      steps: document.querySelectorAll("#stepWrap .step").length,
      uc: document.querySelectorAll("#ucGrid .uc-card").length,
      faq: document.querySelectorAll("#faqList .faq-item").length,
      hasUpload: !!document.querySelector("#uploadField"),
      motion: !!document.querySelector('[data-key="motion"]'),
      genDisabledBefore: document.querySelector("#generateBtn").disabled,
      activeSide: document.querySelector(".sidebar .side-link.active")?.textContent.trim(),
    }));
    await page.fill("#promptInput","a dragon flying over mountains");
    const disAfter = await page.$eval("#generateBtn", b=>b.disabled);
    await page.click("#generateBtn");
    await page.waitForSelector("#resultState:not([hidden])",{timeout:4000});
    const cap = await page.$eval("#resultCanvas", e=>e.textContent.trim());
    console.log("text-to-video:", { ...r, disAfter, cap, errs });
    await page.close();
  }

  // reference-to-video
  {
    const page = await ctx.newPage();
    const errs=[]; page.on("pageerror",e=>errs.push(e.message));
    await page.goto(`${BASE}/reference-to-video/`, { waitUntil: "networkidle" });
    const accept = await page.$eval("#fileInput", i=>i.getAttribute("accept"));
    const upCount = await page.$eval("#upCount", e=>e.textContent);
    // upload image + audio
    const input = await page.$("#fileInput");
    await input.setInputFiles([
      { name:"ref.png", mimeType:"image/png", buffer: png },
      { name:"ref.mp3", mimeType:"audio/mpeg", buffer: Buffer.from("ID3") },
    ]);
    const thumbs = await page.$$eval("#thumbs .thumb", els=>els.length);
    const kinds = await page.$$eval("#thumbs .thumb", els=>els.map(e=>e.querySelector("img")?"img":e.querySelector("video")?"video":e.querySelector(".thumb-audio")?"audio":"?"));
    const disBeforePrompt = await page.$eval("#generateBtn", b=>b.disabled);
    await page.fill("#promptInput","coastal road to city street");
    const disAfter = await page.$eval("#generateBtn", b=>b.disabled);
    await page.click("#generateBtn");
    await page.waitForSelector("#resultState:not([hidden])",{timeout:4000});
    const cap = await page.$eval("#resultCanvas", e=>e.textContent.trim());
    console.log("reference-to-video:", { accept, upCount, thumbs, kinds, disBeforePrompt, disAfter, cap, errs });
    await page.close();
  }

  // nav/sidebar link resolution across all 5 tool pages
  const slugs = ["image-to-video","text-to-image","video-editor","text-to-video","reference-to-video"];
  for (const slug of slugs) {
    const page = await ctx.newPage();
    await page.goto(`${BASE}/${slug}/`, { waitUntil: "domcontentloaded" });
    const links = await page.$$eval(".sidebar a.side-link", as=>as.map(a=>a.getAttribute("href")));
    const bad = links.filter(h=>h && h.startsWith("/") && h!=="#").filter(h=>{
      return false; // we'll check status separately
    });
    // probe each internal link status
    let statuses = {};
    for (const h of [...new Set(links)]) {
      if (!h || h==="#" || !h.startsWith("/")) continue;
      const code = await page.evaluate(async (u)=>{ try{ const r=await fetch(u,{method:"HEAD"}); return r.status; }catch(e){ return "ERR"; } }, h);
      statuses[h]=code;
    }
    const broken = Object.entries(statuses).filter(([k,v])=>v!==200);
    console.log(slug, "links:", links.length, "broken:", broken.length?broken:"none");
    await page.close();
  }
  await browser.close();
})();
