const { chromium } = require("/Users/zc/Documents/ai-space/backlinkLabs/node_modules/playwright");
const BASE = "http://127.0.0.1:5188";
const PAGES = ["image-to-video", "text-to-image", "video-editor"];

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext();
  const results = [];
  for (const slug of PAGES) {
    const page = await ctx.newPage();
    const errors = [];
    page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
    page.on("pageerror", (e) => errors.push("PAGEERROR: " + e.message));
    await page.goto(`${BASE}/${slug}/`, { waitUntil: "networkidle" });
    await page.waitForTimeout(400);
    const r = await page.evaluate(() => {
      const q = (s) => document.querySelector(s);
      return {
        title: q("#heroTitle")?.textContent || "",
        heroSub: q("#heroSub")?.textContent || "",
        what: q("#whatText")?.textContent?.slice(0, 40) || "",
        featCount: document.querySelectorAll("#featWrap .feature-row").length,
        stepCount: document.querySelectorAll("#stepWrap .step").length,
        ucCount: document.querySelectorAll("#ucGrid .uc-card").length,
        faqCount: document.querySelectorAll("#faqList .faq-item").length,
        ctrlFields: document.querySelectorAll("#wsControls .field").length,
        hasModelBtn: !!q("#modelBtn"),
        hasGenBtn: !!q("#generateBtn"),
        activeSide: q(".sidebar .side-link.active")?.textContent?.trim() || "",
        creditHint: q("#creditHint2")?.textContent || "",
      };
    });
    // toggle theme
    await page.click("#themeToggle").catch(()=>{});
    const theme = await page.evaluate(() => document.documentElement.dataset.theme);
    await page.click("#themeToggle").catch(()=>{});
    // open a faq
    await page.click("#faqList .faq-item .faq-q").catch(()=>{});
    const faqOpen = await page.evaluate(() => !!document.querySelector("#faqList .faq-item.open"));
    results.push({ slug, r, themeAfterToggle: theme, faqOpen, errors });
    await page.close();
  }
  await browser.close();
  for (const res of results) {
    console.log("=== " + res.slug + " ===");
    console.log(JSON.stringify(res.r));
    console.log("themeAfterToggle:", res.themeAfterToggle, "| faqOpens:", res.faqOpen);
    console.log("errors:", res.errors.length ? res.errors : "none");
  }
})();
