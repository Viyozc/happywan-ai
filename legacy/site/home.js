/* ══════════ Homepage interactions ══════════ */
"use strict";

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* ── toast / auth ─────────────────────────────────── */
let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2400);
}
function fakeAuth() { toast("Sign-in is a placeholder in this clone — no backend connected."); }
function scrollToHero() { $("#siteHeader").scrollIntoView ? window.scrollTo({ top: 0, behavior: "smooth" }) : null; }
function scrollToPricing() { $("#pricing").scrollIntoView({ behavior: "smooth" }); }

/* ── promo banner ─────────────────────────────────── */
$("#promoClose").addEventListener("click", () => $("#promoBanner").remove());

/* banner countdown: 29h 46m 563ms */
(function bannerCountdown() {
  let total = ((29 * 60 + 46) * 60) * 1000 + 563;
  const h = $("#cdH"), m = $("#cdM"), s = $("#cdS");
  const tick = () => {
    h.textContent = String(Math.floor(total / 3600000)).padStart(2, "0");
    m.textContent = String(Math.floor((total % 3600000) / 60000)).padStart(2, "0");
    s.textContent = String(Math.floor((total % 60000) / 1000)).padStart(3, "0");
    total = total > 0 ? total - 137 : 0;
  };
  tick(); setInterval(tick, 137);
})();

/* offer countdown: 29min 41s 457ms */
(function offerCountdown() {
  let total = (29 * 60 + 41) * 1000 + 457;
  const m = $("#offM"), s = $("#offS"), ms = $("#offMs");
  const tick = () => {
    m.textContent = String(Math.floor(total / 60000)).padStart(2, "0");
    s.textContent = String(Math.floor((total % 60000) / 1000)).padStart(2, "0");
    ms.textContent = String(Math.floor((total % 1000))).padStart(3, "0");
    total = total > 0 ? total - 137 : 0;
  };
  tick(); setInterval(tick, 137);
})();

/* ── theme ────────────────────────────────────────── */
$("#themeToggle").addEventListener("click", () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
});

/* ── nav dropdowns ────────────────────────────────── */
$$(".nav-item.has-menu > .nav-link").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    const item = btn.parentElement;
    const wasOpen = item.classList.contains("open");
    $$(".nav-item.open").forEach((i) => i.classList.remove("open"));
    if (!wasOpen) item.classList.add("open");
  });
});
document.addEventListener("click", () => $$(".nav-item.open").forEach((i) => i.classList.remove("open")));

/* ── hero model pills ─────────────────────────────── */
$$(".hero-model-pills .pill").forEach((p) => p.addEventListener("click", () => {
  $$(".hero-model-pills .pill").forEach((x) => x.classList.toggle("active", x === p));
}));

/* ── video tabs ───────────────────────────────────── */
const vstate = { tab: "mr", model: VIDEOS[0], refs: [], maxRefs: 50, res: "480p", ratio: "auto", dur: 5, batch: 1 };
$$(".vw-tab").forEach((tab) => tab.addEventListener("click", () => {
  vstate.tab = tab.dataset.vtab;
  $$(".vw-tab").forEach((t) => t.classList.toggle("active", t === tab));
  const mr = vstate.tab === "mr";
  $("#refField").style.display = mr ? "" : "none";
  $("#rlfField").style.display = mr ? "" : "none";
  $("#toggleCards").style.display = mr ? "" : "none";
  $("#durField").style.display = vstate.tab === "t2v" ? "none" : "";
}));

/* ── model dropdown ───────────────────────────────── */
const vSelect = $("#vModelSelect");
$("#vModelBtn").addEventListener("click", (e) => { e.stopPropagation(); vSelect.classList.toggle("open"); });
document.addEventListener("click", (e) => { if (!vSelect.contains(e.target)) vSelect.classList.remove("open"); });

function renderVModels() {
  $("#vModelMenu").innerHTML = VIDEOS.map((m) => `
    <button class="model-option ${m.id === vstate.model.id ? "selected" : ""}" data-id="${m.id}">
      <span class="model-ico v-ico"><svg viewBox="0 0 24 24" width="15" height="15"><path fill="#22d3ee" d="M12 2c1.2 4.6 3.4 6.8 8 8-4.6 1.2-6.8 3.4-8 8-1.2-4.6-3.4-6.8-8-8 4.6-1.2 6.8-3.4 8-8z"/></svg></span>
      <span class="model-meta">
        <span class="m-name-row"><span class="model-name">${m.name}</span>${m.badges.map(([t, l]) => `<span class="badge ${t}">${l}</span>`).join("")}</span>
        <span class="model-desc">${m.desc}</span>
      </span>
      <svg class="m-check" viewBox="0 0 16 16" width="15"><path d="M3 8.5l3.2 3L13 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
    </button>`).join("");
  $$("#vModelMenu .model-option").forEach((opt) => opt.addEventListener("click", () => {
    vstate.model = VIDEOS.find((m) => m.id === opt.dataset.id);
    $("#vModelName").textContent = vstate.model.name;
    $("#vModelDesc").textContent = vstate.model.desc;
    vSelect.classList.remove("open");
    toast(`Model switched to ${vstate.model.name}`);
  }));
}
renderVModels();

/* ── reference upload ─────────────────────────────── */
const vdz = $("#vDropzone"), vInput = $("#vFileInput");
vdz.addEventListener("click", () => vInput.click());
["dragenter", "dragover"].forEach((ev) => vdz.addEventListener(ev, (e) => { e.preventDefault(); vdz.classList.add("dragover"); }));
["dragleave", "drop"].forEach((ev) => vdz.addEventListener(ev, (e) => { e.preventDefault(); vdz.classList.remove("dragover"); }));
vdz.addEventListener("drop", (e) => addRefs(e.dataTransfer.files));
vInput.addEventListener("change", () => { addRefs(vInput.files); vInput.value = ""; });
$("#libBtn").addEventListener("click", () => toast("Asset library is a placeholder in this clone."));

function addRefs(list) {
  for (const f of list) {
    if (vstate.refs.length >= vstate.maxRefs) { toast(`Maximum ${vstate.maxRefs} materials`); break; }
    const kind = f.type.startsWith("video") ? "video" : f.type.startsWith("audio") ? "audio" : "image";
    vstate.refs.push({ url: f.type.startsWith("image") ? URL.createObjectURL(f) : null, kind, name: f.name });
  }
  renderRefs();
}
function renderRefs() {
  $("#refCount").textContent = `${vstate.refs.length}/${vstate.maxRefs}`;
  $("#vThumbs").innerHTML = vstate.refs.map((r, i) => `
    <div class="thumb ${r.kind}">${r.url ? `<img src="${r.url}" alt=""/>` : `<span class="thumb-kind">${r.kind === "video" ? "▶" : "♪"}</span>`}<button data-i="${i}" aria-label="Remove">✕</button></div>`).join("");
  $$("#vThumbs button").forEach((b) => b.addEventListener("click", () => { vstate.refs.splice(+b.dataset.i, 1); renderRefs(); }));
}

/* ── toggles ──────────────────────────────────────── */
function bindToggle(id, onChange) {
  $(id).addEventListener("click", function () {
    this.classList.toggle("on");
    onChange && onChange(this.classList.contains("on"));
  });
}
bindToggle("#rlfToggle");
bindToggle("#veToggle", updateHint);
bindToggle("#vxToggle", updateHint);
function updateHint() {
  const ve = $("#veToggle").classList.contains("on");
  const vx = $("#vxToggle").classList.contains("on");
  $("#modeHint").hidden = !(ve || vx);
}
$("#hintClose").addEventListener("click", () => { $("#modeHint").hidden = true; });

/* ── prompt / chips / slider / batch ──────────────── */
$("#vPrompt").addEventListener("input", (e) => {
  $("#vPromptCount").textContent = `${e.target.value.length}/5000`;
});
$("#vResRow").addEventListener("click", (e) => {
  const chip = e.target.closest(".chip"); if (!chip) return;
  $$("#vResRow .chip").forEach((c) => c.classList.toggle("active", c === chip));
  vstate.res = chip.dataset.val;
});
$("#durSlider").addEventListener("input", (e) => { vstate.dur = +e.target.value; $("#durLabel").textContent = `${e.target.value} s`; });
$("#batchMinus").addEventListener("click", () => { vstate.batch = Math.max(1, vstate.batch - 1); $("#batchVal").textContent = vstate.batch; });
$("#batchPlus").addEventListener("click", () => { vstate.batch = Math.min(10, vstate.batch + 1); $("#batchVal").textContent = vstate.batch; });

/* aspect ratio grid */
$("#vArGrid").innerHTML = VIDEO_RATIOS.map((r) => `
  <button class="ar-card ${r.id === vstate.ratio ? "active" : ""}" data-id="${r.id}">
    ${r.spark ? `<span class="ar-shape"><svg class="ar-spark" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z"/></svg></span>`
      : `<span class="ar-shape"><i style="width:${r.w}px;height:${r.h}px"></i></span>`}
    <span class="ar-label">${r.label}</span>
  </button>`).join("");
$$("#vArGrid .ar-card").forEach((c) => c.addEventListener("click", () => {
  vstate.ratio = c.dataset.id;
  $$("#vArGrid .ar-card").forEach((x) => x.classList.toggle("active", x === c));
}));

/* ── generate (placeholder) ───────────────────────── */
$("#vGenerateBtn").addEventListener("click", () => {
  const btn = $("#vGenerateBtn"), label = $("#vGenLabel");
  if (btn.disabled) return;
  btn.disabled = true; label.textContent = "Generating…";
  setTimeout(() => { btn.disabled = false; label.textContent = "Generate"; toast("Placeholder generation — connect a backend to create real videos."); }, 1800);
});

/* ── preview carousel ─────────────────────────────── */
let vpIdx = 0;
const cards = $$(".vp-card");
$("#vpDots").innerHTML = cards.map((_, i) => `<i data-i="${i}" class="${i === 0 ? "on" : ""}"></i>`).join("");
function showCard(i) {
  vpIdx = (i + cards.length) % cards.length;
  cards.forEach((c, j) => c.classList.toggle("active", j === vpIdx));
  $$("#vpDots i").forEach((d, j) => d.classList.toggle("on", j === vpIdx));
}
$("#vpPrev").addEventListener("click", () => showCard(vpIdx - 1));
$("#vpNext").addEventListener("click", () => showCard(vpIdx + 1));
$$("#vpDots i").forEach((d) => d.addEventListener("click", () => showCard(+d.dataset.i)));
setInterval(() => showCard(vpIdx + 1), 6000);

/* ── capability guide ─────────────────────────────── */
function renderCap(key) {
  const c = CAP_GUIDES[key];
  $("#capBody").innerHTML = `
    <p class="cg-intro">${c.intro}</p>
    <div class="cg-sub">Prompt Guide</div>
    <div class="cg-prompt">
      <div><b>${c.prompt.lead} <code>${c.prompt.code}</code> ${c.prompt.rest}</b></div>
      <div class="cg-prompt-sub">${c.prompt.sub}</div>
    </div>
    <div class="cg-sub">${c.limitsTitle}</div>
    <ul>${c.limits.map((l) => `<li>${l}</li>`).join("")}</ul>
    <div class="cg-sub">${c.combosTitle}</div>
    <ul>${c.combos.map((l) => `<li>${l}</li>`).join("")}</ul>`;
}
$$(".cg-tabs .chip").forEach((chip) => chip.addEventListener("click", () => {
  $$(".cg-tabs .chip").forEach((x) => x.classList.toggle("active", x === chip));
  renderCap(chip.dataset.cap);
}));
renderCap("2.5");

/* ── gallery ──────────────────────────────────────── */
$("#gallery").innerHTML = GALLERY.map((g) => `
  <div class="gal-item" style="height:${g.h}px"><div class="gal-media ${g.g}"><span class="gal-play">▶</span><span class="gal-tag">${g.t}</span></div></div>`).join("");

/* ── features ─────────────────────────────────────── */
const FICONS = {
  layers: '<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5" opacity=".6"/>',
  spark: '<path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z"/>',
  people: '<circle cx="9" cy="8" r="3"/><path d="M3 19c.8-3 3-4.5 6-4.5s5.2 1.5 6 4.5"/><circle cx="17" cy="9" r="2.4" opacity=".6"/><path d="M16 14.7c2.3.3 4 1.6 4.7 4.3" opacity=".6"/>',
  cam: '<rect x="3" y="6" width="12" height="12" rx="3"/><path d="M15 10l6-3v10l-6-3"/>',
  scissors: '<circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><path d="M8.2 7.8L20 19M8.2 16.2L20 5"/>',
  music: '<circle cx="7" cy="17" r="3"/><circle cx="17" cy="15" r="3"/><path d="M10 17V6l10-2v11"/>',
};
$("#featGrid").innerHTML = FEATURES.map((f) => `
  <div class="feat-card"><div class="feat-ico ${f.c}"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round">${FICONS[f.icon]}</svg></div><h3>${f.title}</h3><p>${f.text}</p></div>`).join("");

/* ── use cases ────────────────────────────────────── */
const HICONS = {
  ad: '<path d="M4 11l12-5v12L4 13v-2z"/><path d="M8 12.5V17a2 2 0 0 0 4 0v-3"/>',
  edu: '<path d="M12 4L2 9l10 5 10-5-10-5z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" opacity=".6"/>',
  film: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v14M17 5v14M3 9h4M3 15h4M17 9h4M17 15h4" opacity=".6"/>',
  share: '<circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="6" r="2.6"/><circle cx="18" cy="18" r="2.6"/><path d="M8.3 10.8l7.4-3.6M8.3 13.2l7.4 3.6"/>',
  motion: '<circle cx="12" cy="5" r="2"/><path d="M12 7v6m0 0l-4 6m4-6l4 6M7 10h10"/>',
  scissors: '<circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><path d="M8.2 7.8L20 19M8.2 16.2L20 5"/>',
  cam: '<rect x="3" y="6" width="12" height="12" rx="3"/><path d="M15 10l6-3v10l-6-3"/>',
  home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>',
  music: '<circle cx="7" cy="17" r="3"/><circle cx="17" cy="15" r="3"/><path d="M10 17V6l10-2v11"/>',
};
$("#homeUc").innerHTML = HOME_UC.map((u) => `
  <div class="uc-card home-uc-card"><div class="huc-head"><span class="uc-icon" style="background:${u.color};color:#fff">${`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round">${HICONS[u.icon]}</svg>`}</span><h3>${u.title}</h3></div><p>${u.text}</p><div class="uc-tags">${u.tags.map((t) => `<span>${t}</span>`).join("")}</div></div>`).join("");

/* ── testimonials (masonry via columns) ───────────── */
const AV = ["#6366f1", "#ec4899", "#f59e0b", "#10b981", "#0ea5e9", "#a855f7"];
$("#tstCols").innerHTML = TESTIMONIALS.map((t, i) => `
  <div class="tst-card"><p>${t.text}</p><div class="tst-user"><span class="tst-av" style="background:${AV[i % AV.length]}">${t.name[0]}</span><span><b>${t.name}</b><i>${t.role}</i></span></div></div>`).join("");

/* ── pricing ──────────────────────────────────────── */
const pstate = { aud: "individual", bill: "annually", qty: 1 };
function money(n) { return "$" + n.toFixed(2); }
function renderPlans() {
  $("#plans").innerHTML = PLANS.map((p) => {
    const annual = pstate.bill === "annually";
    const qtyMul = p.quantity ? pstate.qty : 1;
    const price = annual ? p.annualMonthly * qtyMul : p.monthly * qtyMul;
    const per = annual ? "/month" : "/month";
    const billed = annual ? `<s>${money(p.annualYear * 2)}</s> <b class="green">${money(p.annualYear)}</b>/year <span class="save-tag sm">🏷 Save 50%</span>` : "";
    const credits = annual ? p.creditsYear : p.credits;
    return `
    <div class="plan-card ${p.popular ? "popular" : ""}">
      ${p.popular ? '<span class="pop-tag">Most Popular</span>' : ""}
      <div class="plan-head"><h3>${p.name}</h3><p>${p.desc}</p></div>
      <div class="plan-percredit">${p.perCredit} / credit</div>
      <div class="plan-price"><b>${money(price)}</b><span>${per}</span></div>
      <div class="plan-billed">${billed}</div>
      ${p.quantity ? `
      <div class="qty-box">
        <div class="qty-head">◫ Quantity Adjustment <b>${pstate.qty}x</b></div>
        <input type="range" class="slider qty-slider" min="1" max="5" step="1" value="${pstate.qty}" data-plan="${p.id}"/>
        <div class="qty-scale"><span>1x</span><span>5x</span></div>
      </div>` : ""}
      <button class="plan-btn ${p.popular ? "hot" : ""}">Subscribe</button>
      <ul class="plan-feats">${p.feats.map((f) => `<li><span class="check">✓</span> ${f}</li>`).join("")}</ul>
    </div>`;
  }).join("");
  $$(".qty-slider").forEach((s) => s.addEventListener("input", () => { pstate.qty = +s.value; renderPlans(); }));
  $$(".plan-btn").forEach((b) => b.addEventListener("click", () => toast("Checkout is a placeholder in this clone.")));
}
renderPlans();
$$(".seg-toggle button").forEach((b) => b.addEventListener("click", () => {
  const group = b.parentElement;
  $$("button", group).forEach((x) => x.classList.toggle("active", x === b));
  if (b.dataset.aud) pstate.aud = b.dataset.aud;
  if (b.dataset.bill) pstate.bill = b.dataset.bill;
  renderPlans();
}));

/* payment badges */
$("#payBadges").innerHTML = PAY_METHODS.map((m) => `<span class="pay-badge">${m}</span>`).join("") + `<span class="pay-more">More &gt;&gt;</span>`;

/* ── FAQ ──────────────────────────────────────────── */
$("#homeFaq").innerHTML = HOME_FAQ.map((f, i) => `
  <div class="faq-item line" data-i="${i}">
    <button class="faq-q"><span class="faq-chev">⌄</span> ${f.q}</button>
    <div class="faq-a"><p>${f.a}</p></div>
  </div>`).join("");
$$(".home-faq .faq-item").forEach((item) => {
  item.querySelector(".faq-q").addEventListener("click", () => {
    const open = item.classList.contains("open");
    $$(".home-faq .faq-item.open").forEach((i) => i.classList.remove("open"));
    if (!open) item.classList.add("open");
  });
});

/* ── footer links (shared with editor page) ───────── */
const FOOTER_LINKS = {
  "fl-video": ["Seedance 2.5", "Seedance 2.0", "Seedance 2.0 Fast", "Seedance 2.0 Mini", "MiniMax H3", "MiniMax H3 Max", "Wan 3.0", "Seedance 1.5 Pro", "Veo 3.1", "Kling 4.0", "Kling 3.0", "Seedance 1.0", "Long Video", "Grok Imagine 1.5", "Wan 2.7", "Lip Sync", "Motion Control", "Grok Imagine", "Wan 2.6", "Wan 2.5", "Kling 2.6", "Kling 2.5 Turbo", "Hailuo 2.3", "Hailuo 02", "Pixverse V5", "Video Upscaler"],
  "fl-image": ["Nano Banana Pro", "GPT Image 2.5", "GPT Image 2", "Seedream 5.0", "Nano Banana 2", "Nano Banana", "Seedream 4.5", "GPT Image 1.5", "Z-Image"],
  "fl-tools": ["Video Editor", "Video Extend", "Video Upscaler", "Background Remover", "Image Upscaler"],
  "fl-features": ["AI Models", "API", "AI Music", "Guide", "Affiliate"],
  "fl-legal": ["Terms of Service", "Privacy Policy", "Refund Policy", "Contact Us"],
};
Object.entries(FOOTER_LINKS).forEach(([id, links]) => {
  $("#" + id).innerHTML = links.map((l) => `<a href="#">${l}</a>`).join("");
});
