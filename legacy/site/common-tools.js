/* ══════════ Seevio tool-page clone — shared shell ══════════ */
"use strict";

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* ── model catalogue (shared across tool pages) ─────────── */
const MODELS = [
  { id: "seedance-2-5", name: "Seedance 2.5", desc: "Flagship video model with editing mode", badges: [["hq", "High Quality"], ["credit", "4 credits"]], credits: 4, ico: null, kind: "video" },
  { id: "seedance-2-0", name: "Seedance 2.0", desc: "Balanced speed and quality for clips", badges: [["credit", "2 credits"]], credits: 2, ico: null, kind: "video" },
  { id: "kling-4", name: "Kling 4.0", desc: "Strong motion fidelity for complex scenes", badges: [["credit", "4 credits"]], credits: 4, ico: null, kind: "video" },
  { id: "veo-3-1", name: "Veo 3.1", desc: "Cinematic generation with native audio", badges: [["hq", "High Quality"], ["credit", "6 credits"]], credits: 6, ico: null, kind: "video" },
  { id: "nano-banana-pro", name: "Nano Banana Pro", desc: "Premium quality with enhanced details", badges: [["hq", "High Quality"], ["credit", "4 credits"]], credits: 4, ico: "/assets/banana.svg", kind: "image" },
  { id: "gpt-image-2-5", name: "GPT Image 2.5", desc: "Create and edit images up to 4k", badges: [["credit", "2 credits"]], credits: 2, ico: null, kind: "image" },
  { id: "seedream-5", name: "Seedream 5.0", desc: "Multi-image consistency & sharp text", badges: [["mo", "Multi-Output"], ["credit", "4 credits"]], credits: 4, ico: null, kind: "image" },
  { id: "gpt-image-1-5", name: "GPT Image 1.5", desc: "Fast, reliable edits for drafts", badges: [["credit", "1 credit"]], credits: 1, ico: null, kind: "image" },
];
const MORE_AT = 5;

const FOOTER_LINKS = {
  "fl-video": ["Seedance 2.5", "Seedance 2.0", "Seedance 2.0 Fast", "Seedance 2.0 Mini", "MiniMax H3", "MiniMax H3 Max", "Wan 3.0", "Seedance 1.5 Pro", "Veo 3.1", "Kling 4.0", "Kling 3.0", "Seedance 1.0", "Long Video", "Grok Imagine 1.5", "Wan 2.7", "Lip Sync", "Motion Control", "Grok Imagine", "Wan 2.6", "Wan 2.5", "Kling 2.6", "Kling 2.5 Turbo", "Hailuo 2.3", "Hailuo 02", "Pixverse V5", "Video Upscaler"],
  "fl-image": ["Nano Banana Pro", "GPT Image 2.5", "GPT Image 2", "Seedream 5.0", "Nano Banana 2", "Nano Banana", "Seedream 4.5", "GPT Image 1.5", "Z-Image"],
  "fl-tools": ["Video Editor", "Video Extend", "Video Upscaler", "Background Remover", "Image Upscaler"],
  "fl-features": ["AI Models", "API", "AI Music", "Guide", "Affiliate"],
  "fl-legal": ["Terms of Service", "Privacy Policy", "Refund Policy", "Contact Us"],
};

/* ── toast / feedback ──────────────────────────────────── */
let toastTimer;
function toast(msg) {
  const t = $("#toast");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2400);
}
function fakeAuth() { toast("Sign-in is a placeholder in this clone — no backend connected."); }

/* ── promo banner + countdown ─────────────────────────── */
function initPromo() {
  const close = $("#promoClose");
  if (close) close.addEventListener("click", () => $("#promoBanner").remove());
  function scrollToEditor() {
    const el = $("#editor");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  window.scrollToEditor = scrollToEditor;
  const h = $("#cdH"), m = $("#cdM"), s = $("#cdS");
  if (!h) return;
  let total = ((29 * 60 + 47) * 60) * 1000 + 593;
  const tick = () => {
    if (total < 0) total = 0;
    const hrs = Math.floor(total / 3600000);
    const min = Math.floor((total % 3600000) / 60000);
    const sec = Math.floor((total % 60000) / 1000);
    h.textContent = String(hrs).padStart(2, "0");
    m.textContent = String(min).padStart(2, "0");
    s.textContent = String(sec).padStart(3, "0");
    total -= 137;
  };
  tick();
  setInterval(tick, 137);
}

/* ── theme toggle ─────────────────────────────────────── */
function initTheme() {
  const t = $("#themeToggle");
  if (t) t.addEventListener("click", () => {
    const root = document.documentElement;
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  });
}

/* ── nav dropdowns ────────────────────────────────────── */
function initNav() {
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
}

/* ── AI model select ──────────────────────────────────── */
function initModel(cfg) {
  const btn = $("#modelBtn");
  if (!btn) return;
  const nameEl = $("#modelName"), descEl = $("#modelDesc"), hintEl = $("#creditHint");
  const menuEl = $("#modelMenu");

  if (cfg && cfg.fixed) {
    // fixed model (e.g. Video Editor → Seedance 2.5)
    const m = MODELS.find((x) => x.name === cfg.fixed) || MODELS[0];
    nameEl.textContent = m.name;
    descEl.textContent = cfg.note || m.desc;
    btn.querySelector(".chev")?.remove();
    btn.style.cursor = "default";
    btn.addEventListener("click", (e) => e.stopPropagation());
    if (hintEl) hintEl.textContent = `≈ ${m.credits} credit${m.credits > 1 ? "s" : ""} per generation`;
    return;
  }

  let model = MODELS[0];
  let expanded = false;
  const state = window.__toolState || (window.__toolState = {});
  state.model = model;

  function render() {
    const list = expanded ? MODELS : MODELS.slice(0, MORE_AT);
    menuEl.innerHTML = list.map((mm) => `
      <button class="model-option ${mm.id === model.id ? "selected" : ""}" data-id="${mm.id}">
        ${mm.ico ? `<img class="model-ico" src="${mm.ico}" alt=""/>` : `<span class="model-ico" style="display:grid;place-items:center;background:var(--card-2);color:var(--text-3);font-size:12px;font-weight:700">${mm.name[0]}</span>`}
        <span class="model-meta">
          <span class="m-name-row"><span class="model-name">${mm.name}</span>${(mm.badges || []).map(([t, l]) => `<span class="badge ${t}">${l}</span>`).join("")}</span>
          <span class="model-desc">${mm.desc}</span>
        </span>
        <svg class="m-check" viewBox="0 0 16 16" width="15"><path d="M3 8.5l3.2 3L13 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
      </button>`).join("") +
      (MODELS.length > MORE_AT && !expanded ? `<button class="model-more" id="modelMore"><svg viewBox="0 0 16 16" width="15"><path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></button>` : "");
    $$(".model-option", menuEl).forEach((opt) => opt.addEventListener("click", () => {
      model = MODELS.find((x) => x.id === opt.dataset.id);
      state.model = model;
      nameEl.textContent = model.name;
      descEl.textContent = model.desc;
      if (hintEl) hintEl.textContent = `≈ ${model.credits} credit${model.credits > 1 ? "s" : ""} per generation`;
      $$(".model-option", menuEl).forEach((o) => o.classList.toggle("selected", o.dataset.id === model.id));
      $("#modelSelect").classList.remove("open");
      toast(`Model switched to ${model.name}`);
    }));
    const more = $("#modelMore");
    if (more) more.addEventListener("click", (e) => { e.stopPropagation(); expanded = true; render(); });
  }
  render();
  if (hintEl) hintEl.textContent = `≈ ${model.credits} credit${model.credits > 1 ? "s" : ""} per generation`;

  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    $("#modelSelect").classList.toggle("open");
    btn.setAttribute("aria-expanded", $("#modelSelect").classList.contains("open"));
  });
  document.addEventListener("click", (e) => {
    if (!$("#modelSelect").contains(e.target)) $("#modelSelect").classList.remove("open");
  });
}

/* ── footer links ─────────────────────────────────────── */
function initFooter() {
  Object.entries(FOOTER_LINKS).forEach(([id, links]) => {
    const el = $("#" + id);
    if (el) el.innerHTML = links.map((l) => `<a href="#">${l}</a>`).join("");
  });
}

/* ── boot is orchestrated by tool.js (loads last, after the
   workspace DOM is rendered) so initModel can find #modelBtn. */
