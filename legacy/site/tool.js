/* ══════════ Seevio tool-page clone — page render engine ══════════ */
"use strict";

const ICONS = {
  cart: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 5h2l2.2 10.5a1.6 1.6 0 0 0 1.6 1.3h6.9a1.6 1.6 0 0 0 1.6-1.2L20 8H7"/><circle cx="10.5" cy="20" r="1.3"/><circle cx="17" cy="20" r="1.3"/></svg>',
  ad: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 11l12-5v12L4 13v-2z"/><path d="M8 12.5V17a2 2 0 0 0 4 0v-3"/><path d="M19 9.5a3 3 0 0 1 0 5"/></svg>',
  pen: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M17 3l4 4L8 20H4v-4L17 3z"/><path d="M14.5 5.5l4 4"/></svg>',
  user: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.2-3.8 4.3-6 8-6s6.8 2.2 8 6"/></svg>',
  layers: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5M3 17l9 5 9-5" opacity=".55"/></svg>',
  share: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="6" r="2.6"/><circle cx="18" cy="18" r="2.6"/><path d="M8.3 10.8l7.4-3.6M8.3 13.2l7.4 3.6"/></svg>',
  film: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/></svg>',
  spark: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z"/><path d="M19 14l.7 2.1L22 17l-2.3.9L19 20l-.7-2.1L16 17l2.3-.9L19 14z"/></svg>',
};

const state = window.__toolState || (window.__toolState = { model: null, files: [], prompt: "", settings: {}, generating: false });

/* ── content sections ────────────────────────────────── */
function renderContent(P) {
  if (P.heroTitle) { const h = $("#heroTitle"); if (h) h.textContent = P.heroTitle; }
  if (P.heroSub) { const s = $("#heroSub"); if (s) s.textContent = P.heroSub; }
  if (P.whatTitle) { const w = $("#whatName"); if (w) w.textContent = P.whatTitle; }
  if (P.whatText) { const t = $("#whatText"); if (t) t.textContent = P.whatText; }

  if (P.features && $("#featWrap")) {
    $("#featWrap").innerHTML = P.features.map((f, i) => `
      <div class="feature-row ${i % 2 ? "reverse" : ""}">
        <div class="feature-media"><div class="feature-spark">${ICONS.spark}</div></div>
        <div class="feature-copy"><h3>${f.title}</h3><p>${f.text}</p></div>
      </div>`).join("");
  }

  if (P.steps && $("#stepWrap")) {
    const stepsHtml = P.steps.map((s, i) => `
      <div class="step"><div class="step-num">${i + 1}</div><h3>${s.title}</h3><p>${s.text}</p></div>`).join("");
    const arrows = P.steps.slice(1).map(() => `
      <svg class="step-arrow" viewBox="0 0 90 30" width="90"><path d="M4 20 C 30 8, 55 26, 84 14" fill="none" stroke="#3b82f6" stroke-width="2" stroke-linecap="round"/><path d="M78 10l8 3-6 6" fill="none" stroke="#3b82f6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`).join("");
    let out = "", k = 0;
    const parts = stepsHtml.split('</div><div class="step">');
    // rebuild with arrows between
    const stepEls = P.steps.map((s, i) => `<div class="step"><div class="step-num">${i + 1}</div><h3>${s.title}</h3><p>${s.text}</p></div>`);
    out = stepEls.join("") ; // arrows handled via flex gap; insert arrows:
    out = "";
    P.steps.forEach((s, i) => {
      out += `<div class="step"><div class="step-num">${i + 1}</div><h3>${s.title}</h3><p>${s.text}</p></div>`;
      if (i < P.steps.length - 1) out += `<svg class="step-arrow" viewBox="0 0 90 30" width="90"><path d="M4 20 C 30 8, 55 26, 84 14" fill="none" stroke="#3b82f6" stroke-width="2" stroke-linecap="round"/><path d="M78 10l8 3-6 6" fill="none" stroke="#3b82f6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    });
    $("#stepWrap").innerHTML = out;
  }

  if (P.useCases && $("#ucGrid")) {
    $("#ucGrid").innerHTML = P.useCases.map((u) => `
      <div class="uc-card"><div class="uc-icon">${ICONS[u.icon] || ICONS.spark}</div><h3>${u.title}</h3><p>${u.text}</p></div>`).join("");
  }

  if (P.faqs && $("#faqList")) {
    $("#faqList").innerHTML = P.faqs.map((f, i) => `
      <div class="faq-item" data-i="${i}">
        <button class="faq-q">${f.q}<span class="faq-x">+</span></button>
        <div class="faq-a"><p>${f.a}</p></div>
      </div>`).join("");
    $$(".faq-item").forEach((item) => {
      item.querySelector(".faq-q").addEventListener("click", () => {
        const open = item.classList.contains("open");
        $$(".faq-item.open").forEach((i) => i.classList.remove("open"));
        if (!open) item.classList.add("open");
      });
    });
  }

  if (P.ctaTitle) { const c = $("#ctaTitle"); if (c) c.textContent = P.ctaTitle; }
  if (P.ctaSub) { const c = $("#ctaSub"); if (c) c.textContent = P.ctaSub; }
}

/* ── workspace ────────────────────────────────────────── */
function fieldLabel(txt) {
  return `<div class="field-label"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="M12 12l8-4.5M12 12v9m0-9L4 7.5"/></svg> ${txt}</div>`;
}

function modelField(cfg) {
  if (cfg && cfg.fixed) {
    const locked = MODELS.find((m) => m.name === cfg.fixed) || MODELS[0];
    return `
      <div class="field">
        ${fieldLabel("AI Model")}
        <div class="model-select locked">
          <button class="model-btn" id="modelBtn" style="cursor:default">
            <span class="model-ico" style="display:grid;place-items:center;background:var(--card-2);color:var(--text-3);font-size:12px;font-weight:700">${locked.name[0]}</span>
            <span class="model-meta"><span class="model-name" id="modelName">${locked.name}</span><span class="model-desc" id="modelDesc">${cfg.note || locked.desc}</span></span>
          </button>
        </div>
      </div>`;
  }
  return `
    <div class="field">
      ${fieldLabel("AI Model")}
      <div class="model-select" id="modelSelect">
        <button class="model-btn" id="modelBtn" aria-expanded="false">
          <img class="model-ico" src="/assets/banana.svg" alt=""/>
          <span class="model-meta"><span class="model-name" id="modelName">${MODELS[0].name}</span><span class="model-desc" id="modelDesc">${MODELS[0].desc}</span></span>
          <svg class="chev" viewBox="0 0 16 16" width="14"><path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>
        </button>
        <div class="model-menu" id="modelMenu"></div>
      </div>
    </div>`;
}

function renderWorkspace(P) {
  const ws = P.workspace || {};
  const root = $("#wsControls");
  if (!root) return;
  let html = modelField(P.model);

  if (ws.upload) {
    const u = ws.upload;
    html += `
      <div class="field" id="uploadField">
        ${fieldLabel(u.label + ' <span class="label-right" id="upCount">0/' + (u.max || 1) + '</span>')}
        <div class="dropzone" id="dropzone" tabindex="0">
          <div class="dz-icon"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 16V4m0 0L8 8m4-4l4 4"/><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/></svg></div>
          <div class="dz-main">Click to upload or drag &amp; drop</div>
          <div class="dz-sub" id="dzSub">${u.hint || u.accept + " (1 remaining)"}</div>
          <input type="file" id="fileInput" ${u.max > 1 ? "multiple" : ""} accept="${u.accept}" hidden/>
        </div>
        <div class="thumbs" id="thumbs"></div>
      </div>`;
  }

  if (ws.prompt) {
    html += `
      <div class="field">
        ${fieldLabel("Prompt")}
        <div class="prompt-wrap">
          <textarea id="promptInput" placeholder="${ws.prompt.placeholder}" maxlength="${ws.prompt.maxlength || 2000}"></textarea>
          <span class="char-count" id="promptCount">0/${ws.prompt.maxlength || 2000}</span>
        </div>
      </div>`;
  }

  if (ws.negativePrompt) {
    html += `
      <div class="field">
        ${fieldLabel("Negative Prompt")}
        <div class="prompt-wrap">
          <textarea id="negInput" placeholder="${ws.negativePrompt.placeholder}" maxlength="1000" style="min-height:64px"></textarea>
        </div>
      </div>`;
  }

  (ws.fields || []).forEach((f) => {
    if (f.type === "resolution") {
      html += `<div class="field">${fieldLabel("Resolution")}<div class="chip-row" data-key="resolution">${f.options.map((o, i) => `<button class="chip ${i === 0 ? "active" : ""}" data-val="${o}">${o}</button>`).join("")}</div></div>`;
    } else if (f.type === "aspect") {
      html += `<div class="field">${fieldLabel("Aspect Ratio")}<div class="chip-row" data-key="aspect">${f.options.map((o, i) => `<button class="chip ${i === 0 ? "active" : ""}" data-val="${o}">${o}</button>`).join("")}</div></div>`;
    } else if (f.type === "duration") {
      html += `<div class="field">${fieldLabel("Duration")}<div class="chip-row" data-key="duration" ${f.disabled ? 'data-disabled="1"' : ""}>${f.options.map((o, i) => `<button class="chip ${i === 0 ? "active" : ""}" data-val="${o}">${o}</button>`).join("")}</div>${f.note ? `<div class="dz-sub" style="margin-top:6px">${f.note}</div>` : ""}</div>`;
    } else if (f.type === "motion") {
      html += `<div class="field">${fieldLabel("Motion")}<div class="chip-row" data-key="motion">${f.options.map((o, i) => `<button class="chip ${i === 0 ? "active" : ""}" data-val="${o[0]}">${o[1]}</button>`).join("")}</div></div>`;
    } else if (f.type === "output") {
      html += `<div class="field">${fieldLabel("Output Format")}<div class="chip-row" data-key="output">${f.options.map((o, i) => `<button class="chip ${i === 0 ? "active" : ""}" data-val="${o}">${o}</button>`).join("")}</div></div>`;
    }
  });

  html += `
    <div class="gen-row">
      <button class="btn-generate" id="generateBtn" disabled>
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z"/><path d="M19 14l.7 2.1L22 17l-2.3.9L19 20l-.7-2.1L16 17l2.3-.9L19 14z"/></svg>
        <span id="genLabel">Generate</span>
      </button>
      <div class="credit-hint" id="creditHint2">≈ 4 credits per generation</div>
    </div>`;

  root.innerHTML = html;
  wireWorkspace(P);
}

/* ── workspace wiring ─────────────────────────────────── */
function wireWorkspace(P) {
  const ws = P.workspace || {};

  if (ws.upload) {
    const dz = $("#dropzone"), fileInput = $("#fileInput");
    const max = ws.upload.max || 1;
    dz.addEventListener("click", () => fileInput.click());
    dz.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fileInput.click(); } });
    ["dragenter", "dragover"].forEach((ev) => dz.addEventListener(ev, (e) => { e.preventDefault(); dz.classList.add("dragover"); }));
    ["dragleave", "drop"].forEach((ev) => dz.addEventListener(ev, (e) => { e.preventDefault(); dz.classList.remove("dragover"); }));
    dz.addEventListener("drop", (e) => addFiles(e.dataTransfer.files));
    fileInput.addEventListener("change", () => { addFiles(fileInput.files); fileInput.value = ""; });
    function addFiles(list) {
      for (const f of list) {
        if (state.files.length >= max) { toast(`Maximum ${max} file${max > 1 ? "s" : ""}`); break; }
        let kind = null;
        if (f.type.startsWith("image/")) kind = "image";
        else if (f.type.startsWith("video/")) kind = "video";
        else if (f.type.startsWith("audio/")) kind = "audio";
        if (!kind) continue;
        // reference uploader accepts any of the three; single-type uploaders restrict
        if (ws.upload.kind !== "reference" && ws.upload.kind !== kind) continue;
        state.files.push({ url: URL.createObjectURL(f), name: f.name, kind });
      }
      renderThumbs();
    }
    function renderThumbs() {
      const n = state.files.length;
      $("#upCount").textContent = `${n}/${max}`;
      const rem = max - n;
      $("#dzSub").textContent = rem > 0 ? `${ws.upload.hint || ""} (${rem} remaining)` : "Maximum reached — remove one to add another";
      $("#thumbs").innerHTML = state.files.map((im, i) => {
        let inner;
        if (im.kind === "image") inner = `<img src="${im.url}" alt="${im.name}"/>`;
        else if (im.kind === "video") inner = `<video src="${im.url}" muted playsinline></video>`;
        else inner = `<div class="thumb-audio"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M9 18V6l10-2v12"/><circle cx="6" cy="18" r="3"/><circle cx="16" cy="16" r="3"/></svg></div>`;
        return `<div class="thumb">${inner}<button data-i="${i}" aria-label="Remove">✕</button></div>`;
      }).join("");
      $$("#thumbs button").forEach((b) => b.addEventListener("click", () => {
        URL.revokeObjectURL(state.files[+b.dataset.i].url);
        state.files.splice(+b.dataset.i, 1);
        renderThumbs(); updateGenerate();
      }));
      updateGenerate();
    }
  }

  const pi = $("#promptInput");
  if (pi) pi.addEventListener("input", (e) => {
    $("#promptCount").textContent = `${e.target.value.length}/${pi.maxLength}`;
    state.prompt = e.target.value;
    updateGenerate();
  });

  $$("#wsControls .chip-row").forEach((row) => {
    const def = row.querySelector(".chip.active");
    if (def && !row.dataset.disabled) state.settings[row.dataset.key] = def.dataset.val;
    row.addEventListener("click", (e) => {
      const chip = e.target.closest(".chip");
      if (!chip || row.dataset.disabled) return;
      $$(".chip", row).forEach((c) => c.classList.toggle("active", c === chip));
      state.settings[row.dataset.key] = chip.dataset.val;
    });
  });

  const btn = $("#generateBtn");
  if (btn) btn.addEventListener("click", () => {
    if (state.generating) return;
    state.generating = true;
    updateGenerate();
    $("#emptyState").hidden = true;
    $("#resultState").hidden = true;
    $("#genState").hidden = false;
    $("#genLabel").textContent = "Generating…";
    const kind = P.output || "image";
    setTimeout(() => {
      state.generating = false;
      $("#genState").hidden = true;
      $("#resultState").hidden = false;
      $("#genLabel").textContent = "Generate";
      const canvas = $("#resultCanvas");
      const set = state.settings;
      const res = set.resolution || "—";
      const fmt = set.output || (kind === "video" ? "MP4" : "PNG");
      if (kind === "video") {
        const dur = set.duration || (ws.durationDefault || "5s");
        canvas.className = "result-canvas video";
        canvas.innerHTML = `<div class="ph-play"><svg viewBox="0 0 24 24" width="34" height="34" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></div><div class="ph-cap">Placeholder video · ${dur} · ${res} · ${fmt}</div>`;
      } else {
        if (state.files.length && state.files[0].kind === "image") {
          canvas.style.backgroundImage = `url(${state.files[0].url})`;
          canvas.className = "result-canvas has-img";
          canvas.innerHTML = "";
        } else {
          canvas.style.backgroundImage = "";
          canvas.className = "result-canvas";
          canvas.innerHTML = `<div class="ph-cap">Placeholder image · ${res} · ${set.aspect || "auto"} · ${fmt}</div>`;
        }
      }
      updateGenerate();
    }, 1800);
  });
  const dl = $("#downloadBtn"); if (dl) dl.addEventListener("click", () => toast("Download is a placeholder — connect a backend to export real files."));
  const ag = $("#againBtn"); if (ag) ag.addEventListener("click", () => $("#generateBtn").click());
}

function updateGenerate() {
  const btn = $("#generateBtn");
  if (!btn) return;
  const hasPrompt = state.prompt && state.prompt.trim().length > 0;
  const needsUpload = !!(window.PAGE.workspace && window.PAGE.workspace.upload);
  const ready = needsUpload ? (state.files.length > 0 && hasPrompt) : hasPrompt;
  btn.disabled = !ready || state.generating;
}

/* ── boot (runs after DOM is parsed; scripts are at end of body) ── */
(function boot() {
  const P = window.PAGE;
  if (!P) return;
  renderContent(P);
  renderWorkspace(P);
  // shell lives in common-tools.js
  if (typeof initPromo === "function") initPromo();
  if (typeof initTheme === "function") initTheme();
  if (typeof initNav === "function") initNav();
  if (typeof initModel === "function") initModel(P.model);
  if (typeof initFooter === "function") initFooter();
})();
