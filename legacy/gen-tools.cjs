/* Generates the three tool pages from a shared shell + per-page PAGE config */
const fs = require("fs");
const path = require("path");
const SITE = path.join(__dirname, "site");

const NAV = `
      <div class="nav-item has-menu" data-menu="video">
        <button class="nav-link">AI Video <svg class="chev" viewBox="0 0 16 16" width="12"><path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></button>
        <div class="nav-menu">
          <div class="nav-menu-group"><div class="nav-menu-label">VIDEO</div>
            <a href="/reference-to-video/">Reference To Video</a><a href="/image-to-video/">Image To Video</a><a href="/text-to-video/">Text To Video</a><a href="/video-editor/">Video Editor</a><a href="/video-extend/">Video Extend</a><a href="/video-upscaler/">Video Upscaler</a>
          </div>
        </div>
      </div>
      <div class="nav-item has-menu" data-menu="image">
        <button class="nav-link">AI Image <svg class="chev" viewBox="0 0 16 16" width="12"><path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></button>
        <div class="nav-menu">
          <div class="nav-menu-group"><div class="nav-menu-label">IMAGE</div>
            <a href="/image-editor/">Image Editor</a><a href="/text-to-image/">Text To Image</a><a href="/background-remover/">Background Remover</a><a href="/image-upscaler/">Image Upscaler</a>
          </div>
        </div>
      </div>
      <div class="nav-item has-menu" data-menu="tools">
        <button class="nav-link">AI Tools <svg class="chev" viewBox="0 0 16 16" width="12"><path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></button>
        <div class="nav-menu">
          <div class="nav-menu-group"><div class="nav-menu-label">TOOLS</div>
            <a href="/video-editor/">AI Music Generator</a><a href="/api/">API</a><a href="/ai-models/">AI Models</a><a href="/guide/">Guide</a>
          </div>
        </div>
      </div>
      <a class="nav-link" href="/ai-music/">AI Music</a>
      <a class="nav-link" href="/guide/">Guide</a>
      <a class="nav-link" href="/api/">API</a>
      <a class="nav-link" href="/pricing/">Pricing</a>
      <a class="nav-link" href="/affiliate/">Affiliate</a>`;

function sidebar(active) {
  const s = (label, href, svg, id) => `<a class="side-link ${id === active ? "active" : ""}" href="${href}">${svg}${label}</a>`;
  const v = (id, label) => s(label, "/" + id + "/", '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="5" width="13" height="14" rx="2"/><path d="M16 9l5-3v12l-5-3"/></svg>', id);
  const i = (id, label) => s(label, "/" + id + "/", '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z"/></svg>', id);
  return `
  <div class="side-group"><div class="side-label">VIDEO</div>
    ${v("reference-to-video", "Reference To Video")}
    ${v("image-to-video", "Image To Video")}
    ${v("text-to-video", "Text To Video")}
    ${v("video-editor", "Video Editor")}
    ${v("video-extend", "Video Extend")}
    ${v("video-upscaler", "Video Upscaler")}
  </div>
  <div class="side-group"><div class="side-label">IMAGE</div>
    ${i("image-editor", "Image Editor")}
    ${i("text-to-image", "Text To Image")}
    ${i("background-remover", "Background Remover")}
    ${i("image-upscaler", "Image Upscaler")}
  </div>
  <div class="side-group"><div class="side-label">MUSIC</div>
    ${s("AI Music Generator", "/ai-music/", '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="7" cy="17" r="3"/><circle cx="17" cy="15" r="3"/><path d="M10 17V6l10-2v11"/></svg>', "")}
  </div>`;
}

function page(meta, P) {
  return `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>${P.heroTitle} ｜ Create with Seevio</title>
<link rel="icon" href="../assets/logo.png"/>
<link rel="stylesheet" href="../style.css"/>
<link rel="stylesheet" href="../tiktok-red.css"/>
</head>
<body>

<div class="promo-banner" id="promoBanner">
  <span class="promo-spark">🎉</span>
  <span class="promo-text"><strong>50% OFF annual plans.</strong> Pay less for the same creative power.</span>
  <span class="promo-timer"><span id="cdH">29</span><i>:</i><span id="cdM">47</span><i>:</i><span id="cdS">593</span></span>
  <button class="promo-claim" onclick="scrollToEditor()">Claim 50% Off <span class="arrow">→</span></button>
  <button class="promo-close" id="promoClose" aria-label="Close">✕</button>
</div>

<header class="site-header" id="siteHeader">
  <div class="header-inner">
    <a class="brand" href="/">
      <span class="brand-mark"><svg viewBox="0 0 24 24" width="18" height="18"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#22d3ee"/><stop offset="1" stop-color="#3b82f6"/></linearGradient></defs><path fill="url(#lg)" d="M12 2c1.2 4.6 3.4 6.8 8 8-4.6 1.2-6.8 3.4-8 8-1.2-4.6-3.4-6.8-8-8 4.6-1.2 6.8-3.4 8-8z"/></svg></span>
      <span class="brand-name">Seedance 2</span>
    </a>
    <nav class="main-nav">${NAV}</nav>
    <div class="header-actions">
      <div class="nav-item has-menu lang-menu">
        <button class="nav-link boxed"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z"/></svg> English <svg class="chev" viewBox="0 0 16 16" width="12"><path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></button>
        <div class="nav-menu"><div class="nav-menu-group"><a href="#">English</a><a href="#">中文</a><a href="#">日本語</a><a href="#">Español</a></div></div>
      </div>
      <button class="icon-btn" id="themeToggle" aria-label="Toggle theme">
        <svg class="ico-moon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
        <svg class="ico-sun" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4l1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
      </button>
      <button class="btn-primary btn-signin" onclick="fakeAuth()">Sign In</button>
    </div>
  </div>
</header>

<aside class="sidebar">
${sidebar(meta.active)}
</aside>

<main class="page">
  <section class="hero">
    <h1 id="heroTitle"></h1>
    <p class="hero-sub" id="heroSub"></p>
  </section>

  <section class="workspace" id="editor">
    <div class="ws-controls" id="wsControls"></div>
    <div class="ws-preview" id="previewPanel">
      <div class="empty-state" id="emptyState">
        <div class="empty-ico"><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 3a9 9 0 0 0 0 18c1.5 0 2-.8 2-1.8 0-.9-.6-1.4-.6-2.2 0-1 .8-1.8 2-1.8H17a4 4 0 0 0 4-4c0-4.6-4-8.2-9-8.2z"/><circle cx="8.5" cy="10.5" r="1.2" fill="currentColor"/><circle cx="12" cy="7.5" r="1.2" fill="currentColor"/><circle cx="15.8" cy="10" r="1.2" fill="currentColor"/></svg></div>
        <h3>Ready to Create</h3>
        <p id="emptyHint">Add your input and describe the result</p>
      </div>
      <div class="gen-state" id="genState" hidden>
        <div class="spinner"></div>
        <p>Generating your result…</p>
      </div>
      <div class="result-state" id="resultState" hidden>
        <div class="result-canvas" id="resultCanvas"></div>
        <div class="result-actions">
          <button class="btn-primary" id="downloadBtn"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 4v12m0 0l-4-4m4 4l4-4M5 20h14"/></svg> Download <span id="dlFmt">File</span></button>
          <button class="btn-ghost" id="againBtn">Regenerate</button>
        </div>
        <p class="result-note">Placeholder result — connect a generation backend to produce real outputs.</p>
      </div>
    </div>
  </section>

  <section class="section">
    <h2>What is <span class="grad-blue" id="whatName"></span>?</h2>
    <p class="section-sub" id="whatText"></p>
  </section>

  <section class="section">
    <h2>Key Features of <span class="grad-blue">${P.heroTitle}</span></h2>
    <p class="section-sub">${meta.featureSub}</p>
    <div id="featWrap"></div>
  </section>

  <section class="section">
    <h2>How to use <span class="grad-blue">${P.heroTitle}</span></h2>
    <p class="section-sub">${meta.stepSub}</p>
    <div class="steps" id="stepWrap"></div>
    <div class="center-cta"><button class="btn-gradient" onclick="scrollToEditor()">${meta.ctaBtn}</button></div>
  </section>

  <section class="section">
    <h2>Use Cases</h2>
    <p class="section-sub">${meta.ucSub}</p>
    <div class="uc-grid" id="ucGrid"></div>
  </section>

  <section class="section">
    <h2>Frequently asked questions</h2>
    <p class="section-sub">Find answers about inputs, available controls, and the generation workflow.</p>
    <div class="faq-list" id="faqList"></div>
  </section>

  <section class="cta-panel">
    <div class="cta-spark"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#93c5fd" stroke-width="1.5"><path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z"/><path d="M19 14l.7 2.1L22 17l-2.3.9L19 20l-.7-2.1L16 17l2.3-.9L19 14z"/></svg></div>
    <h2 id="ctaTitle"></h2>
    <p id="ctaSub"></p>
    <button class="btn-primary btn-cta" onclick="scrollToEditor()">${meta.ctaBtn} <span class="arrow">↗</span></button>
  </section>
</main>

<footer class="site-footer">
  <div class="footer-inner">
    <div class="footer-brand">
      <a class="brand" href="/"><span class="brand-mark"><svg viewBox="0 0 24 24" width="18" height="18"><path fill="url(#lg)" d="M12 2c1.2 4.6 3.4 6.8 8 8-4.6 1.2-6.8 3.4-8 8-1.2-4.6-3.4-6.8-8-8 4.6-1.2 6.8-3.4 8-8z"/></svg></span><span class="brand-name">Seedance 2</span></a>
      <p>Create stunning AI videos with Seedance 2.5 and Seedance 2.0. Transform images and text into cinematic videos with advanced motion synthesis and professional quality.</p>
    </div>
    <div class="footer-col"><h4>AI Video Model</h4><div class="footer-links" id="fl-video"></div></div>
    <div class="footer-col"><h4>AI Image Model</h4><div class="footer-links" id="fl-image"></div></div>
    <div class="footer-col"><h4>AI Tools</h4><div class="footer-links" id="fl-tools"></div></div>
    <div class="footer-col"><h4>Features</h4><div class="footer-links" id="fl-features"></div></div>
    <div class="footer-col"><h4>Legal</h4><div class="footer-links" id="fl-legal"></div></div>
  </div>
  <div class="footer-bottom">Seevio.ai is an independent AI community and is not affiliated with the model providers.</div>
</footer>

<button class="feedback-btn" onclick="fakeAuth()">Feedback</button>
<div class="toast" id="toast"></div>

<script>window.PAGE = ${JSON.stringify(P)};</script>
<script src="../common-tools.js"></script>
<script src="../tool.js"></script>
</body>
</html>`;
}

const pages = {
  "image-to-video": {
    meta: {
      featureSub: "Explore movement, camera direction, and new possibilities for a still image.",
      stepSub: "Start with an image, describe the motion, and generate your video.",
      ucSub: "Turn product photos, artwork, portraits, and storyboard frames into video content for real projects.",
      ctaBtn: "Create a video",
    },
    P: {
      heroTitle: "Image To Video",
      heroSub: "Turn a still image into motion. Upload a photo and describe how the subject and camera should move.",
      whatTitle: "Image To Video",
      whatText: "Image-to-video uses a still image as the visual starting point for a generated clip. Describe how the subject and camera should move, then choose the output settings available for your model.",
      features: [
        { title: "Start with an image you love", text: "Upload a portrait, product photo or illustration. Its composition gives the model a starting point while your prompt describes the action." },
        { title: "Describe the movement you imagine", text: "Ask for a gentle push-in, an orbit or a wider reveal. Clear, focused movement instructions help you explore a shot without a physical camera setup." },
        { title: "Guide the transition between frames", text: "Models that support an end frame let you provide a destination for the shot. Use the available frame controls to shape how your scene develops." },
      ],
      steps: [
        { title: "Upload an image", text: "Select a model and add the image you want to animate." },
        { title: "Describe the motion", text: "Write the subject action and camera movement. Add an end frame if supported." },
        { title: "Create your clip", text: "Choose available output settings, check credits and preview your generated video." },
      ],
      useCases: [
        { icon: "cart", title: "E-Commerce Product Videos", text: "Give an existing product photo a role beyond the listing gallery. Describe a slow reveal, a close look at a detail, or a seasonal setting and preview the clip before production." },
        { icon: "ad", title: "Social Media Campaigns", text: "Adapt a single hero image into short, scroll-stopping motion. Explore a push-in or orbit to give your post a sense of life without a shoot." },
        { icon: "user", title: "Portrait-Based Storytelling", text: "Use a portrait as the starting point for a character moment. Describe the expression, gesture, and camera direction to explore an introduction for a fictional character." },
        { icon: "film", title: "Animated Storyboard Previews", text: "Take a storyboard frame beyond a static panel before a shoot or animation. Preview how a scene might move so you can plan coverage and pacing." },
        { icon: "pen", title: "Illustration In Motion", text: "Bring an illustration to life with subtle motion. Describe how elements should drift or breathe to test a direction for a longer piece." },
        { icon: "layers", title: "Concept To Motion Tests", text: "Validate a visual concept as moving footage early. Compare a few motion prompts to decide which treatment fits the final project." },
      ],
      faqs: [
        { q: "Do I need a prompt?", a: "Prompt requirements vary by model. Describing the motion gives you more direction over the result." },
        { q: "Can I set a final frame?", a: "Yes, on models that support first and last frame inputs. The generator displays this option when available." },
        { q: "Will every detail stay unchanged?", a: "Generated motion can alter fine details. Preview faces, text and logos carefully before using an output." },
        { q: "How many credits will it use?", a: "The generator displays the required credits before you submit. The cost depends on the selected settings and service." },
      ],
      ctaTitle: "Make your image move.",
      ctaSub: "Start with a photo. Describe the motion. Generate the clip.",
      output: "video",
      workspace: {
        upload: { kind: "image", label: "Image", max: 1, accept: "image/jpeg,image/png,image/webp", hint: "jpeg, png, webp" },
        prompt: { placeholder: "Describe what you want to create with your image...", maxlength: 2000 },
        fields: [
          { type: "resolution", options: ["480p", "720p", "1080p"] },
          { type: "aspect", options: ["Auto", "16:9", "9:16", "1:1"] },
          { type: "duration", options: ["5s", "10s"] },
          { type: "motion", options: [["cinematic", "Cinematic"], ["smooth", "Smooth"]] },
          { type: "output", options: ["MP4", "MOV"] },
        ],
      },
    },
  },

  "text-to-image": {
    meta: {
      featureSub: "Explore subjects, styles, and compositions through written prompts.",
      stepSub: "Describe an image, choose a model, and generate your first version.",
      ucSub: "Generate original visual concepts for campaigns, publications, products, and creative production.",
      ctaBtn: "Create an image",
    },
    P: {
      heroTitle: "Text To Image",
      heroSub: "Go from a written idea to a finished image. Describe the subject, style and composition, then pick a model.",
      whatTitle: "Text To Image",
      whatText: "Text-to-image generates a visual from a prompt. Describe the subject, composition and style, then select the model and output options that suit your idea.",
      features: [
        { title: "Start with a clear visual brief", text: "Describe a subject and setting, then add the mood or composition you need. A focused brief makes it easier to evaluate each result." },
        { title: "Try different styles and moods", text: "Use descriptive prompts to explore photography, illustration or a more stylized direction. Model choice also influences the way your idea is interpreted." },
        { title: "Choose a format that fits", text: "Select the sizes or aspect ratios your model supports. Plan room for a headline or a tighter crop in your prompt when your project needs it." },
      ],
      steps: [
        { title: "Describe your image", text: "Write the subject, setting, style and composition." },
        { title: "Choose a model", text: "Select available size and generation options." },
        { title: "Generate and refine", text: "Review credits, create the image and adjust your prompt to explore another version." },
      ],
      useCases: [
        { icon: "ad", title: "Advertising Art Direction", text: "Turn a campaign brief into visual concepts before arranging a shoot. Describe the subject, composition, and mood to compare different creative directions, then refine the strongest." },
        { icon: "pen", title: "Editorial & Blog Illustrations", text: "Generate a custom illustration for an article or post. Describe the scene and tone so the visual matches the written piece without a commission." },
        { icon: "layers", title: "Game & Character Concepts", text: "Describe a character's clothing, equipment or environment to explore concept art. Compare models to find a style that fits your world." },
        { icon: "cart", title: "Product Design Exploration", text: "Visualize an early idea for a product, package, or display from a written description. Compare angles and finishes before prototyping." },
        { icon: "user", title: "Social & Presentation Visuals", text: "Create images around the message of a post, slide, or announcement. Describe a composition with room for your headline or logo." },
        { icon: "spark", title: "Mood & Style Studies", text: "Explore palettes, lighting and atmosphere for a project. Generate a set of directions, then carry the chosen look into production." },
      ],
      faqs: [
        { q: "Do I need to upload a reference?", a: "No. Text-to-image starts with a written prompt. Use Image Editor when you want to work from an existing image." },
        { q: "Can I choose an aspect ratio?", a: "Yes, where the selected model supports it. Available options appear in the generator." },
        { q: "Why do results vary between models?", a: "Models interpret prompts differently and support different settings. Compare models to find the style and controls that fit your project." },
        { q: "How many credits will it use?", a: "The generator displays the required credits before you submit. The cost depends on the selected settings and service." },
      ],
      ctaTitle: "See what you imagined.",
      ctaSub: "Describe it. Choose a model. Generate the image.",
      output: "image",
      workspace: {
        prompt: { placeholder: "Describe the image you want to create in detail...", maxlength: 2000 },
        negativePrompt: { placeholder: "Describe what you don't want in the image (optional)" },
        fields: [
          { type: "resolution", options: ["1K", "2K", "4K"] },
          { type: "aspect", options: ["Auto", "1:1", "16:9", "9:16", "3:4", "4:3"] },
          { type: "output", options: ["PNG", "JPG"] },
        ],
      },
    },
  },

  "video-editor": {
    meta: {
      featureSub: "Guide changes to an existing clip with Seedance 2.5.",
      stepSub: "Upload a source video, describe your changes, and generate an edit.",
      ucSub: "Use existing footage to develop campaign variations, scene treatments, and client revisions.",
      ctaBtn: "Edit a video",
    },
    P: {
      heroTitle: "Video Editor",
      heroSub: "Edit an existing clip with instructions. Upload a video and describe the change you want to make.",
      whatTitle: "Video Editor",
      whatText: "AI video editing uses an existing clip and a written instruction to generate an edited version. This page opens Seedance 2.5 in video editing mode so you can focus on the change you want to make.",
      features: [
        { title: "Edit from an existing clip", text: "Upload the video that anchors your edit. The generator uses video editing mode and adapts output duration to the source clip." },
        { title: "Make your creative direction explicit", text: "Explain the appearance, atmosphere or scene details you want to change. Be specific about what should remain recognizable and inspect the result." },
        { title: "Add visual context to your edit", text: "Bring supported reference materials into your prompt to communicate the intended look. Use them to clarify a creative direction beyond a text description." },
      ],
      steps: [
        { title: "Upload your source video", text: "Add a clip that meets the displayed Seedance 2.5 editing requirements." },
        { title: "Write an editing instruction", text: "Describe the changes and add optional supporting references." },
        { title: "Generate the edit", text: "Check credits, submit and compare the generated result with your source." },
      ],
      useCases: [
        { icon: "ad", title: "Advertising Creative Variations", text: "Use one source clip to explore several campaign directions. Describe a different setting, color treatment, or atmosphere, and compare the generated edits." },
        { icon: "cart", title: "Product Scene Updates", text: "Rework the presentation of a product in existing footage using a prompt and optional references. Explore a new backdrop without reshooting." },
        { icon: "user", title: "Character Styling Concepts", text: "Start with a clip featuring a character and describe a styling change. Preview a direction before committing to a full wardrobe or set change." },
        { icon: "layers", title: "Scene Treatment Tests", text: "Try a different time of day, weather, or grade on a single take. Compare treatments to decide which to develop further." },
        { icon: "film", title: "Client Feedback Revisions", text: "Turn specific creative feedback into a new version of a source video. Describe the change and generate an edit that addresses the note." },
        { icon: "spark", title: "Reference-Guided Looks", text: "Add a reference to steer the visual direction of an edit. Communicate a mood or palette beyond what words alone convey." },
      ],
      faqs: [
        { q: "Is this a timeline editor?", a: "This tool generates an edited video from instructions. It does not provide a manual multitrack editing timeline." },
        { q: "Which model powers editing?", a: "This page uses Seedance 2.5 with video editing enabled." },
        { q: "Do I need a source video?", a: "Yes. Editing requires an uploaded video. The uploader validates the current length, size and format requirements." },
        { q: "Can I change the output duration?", a: "Editing uses the source video duration. To continue a scene instead, use Video Extend." },
        { q: "How many credits will it use?", a: "The generator displays the required credits before you submit. The cost depends on the selected settings and service." },
      ],
      ctaTitle: "Edit the clip you already have.",
      ctaSub: "Upload a video. Describe the change. Generate the edit.",
      output: "video",
      model: { fixed: "Seedance 2.5", note: "Seedance 2.5 · video editing enabled" },
      workspace: {
        upload: { kind: "video", label: "Video", max: 1, accept: "video/mp4,video/quicktime,video/webm", hint: "mp4, mov, webm" },
        prompt: { placeholder: "Describe the changes you want to make...", maxlength: 2000 },
        fields: [
          { type: "resolution", options: ["480p", "720p", "1080p"] },
          { type: "duration", options: ["5s", "10s"], disabled: true, note: "Duration follows your source video." },
          { type: "output", options: ["MP4", "MOV"] },
        ],
      },
    },
  },

  "text-to-video": {
    meta: {
      featureSub: "Shape a video with your words, from the subject to the atmosphere.",
      stepSub: "Describe your idea, choose your settings, and review the result.",
      ucSub: "Create visual drafts for ads, lessons, films, and social content directly from a written brief.",
      ctaBtn: "Create a video",
    },
    P: {
      heroTitle: "Text To Video",
      heroSub: "Create a moving scene from a written description. Supply the subject, action and visual direction; the model generates the clip.",
      whatTitle: "Text To Video",
      whatText: "Text-to-video creates a moving scene from a written description. You supply the subject, action and visual direction; the selected model generates a clip using your chosen settings.",
      features: [
        { title: "Build a scene from a sentence", text: "Describe who or what is in the shot, where it takes place and what happens. Start with one clear scene, then add the details that matter." },
        { title: "Explore light, atmosphere and style", text: "Use your prompt to describe cinematic lighting, a soft editorial look or a more stylized world. Test variations to find a direction that fits your story." },
        { title: "Match the format to your idea", text: "Choose from the aspect ratios, durations and resolutions your selected model offers. Frame the scene for the place you plan to use it." },
      ],
      steps: [
        { title: "Write your scene", text: "Describe the subject, environment, action and camera direction." },
        { title: "Choose the settings", text: "Select a model and the output options available for it." },
        { title: "Generate and review", text: "Check the credit estimate, generate the clip and refine your prompt as needed." },
      ],
      useCases: [
        { icon: "ad", title: "Advertising Concepts", text: "Translate a campaign brief into a scene without first preparing visual references. Describe the setting, subject, and opening action, then compare different approaches to a product reveal or brand story before choosing a production direction." },
        { icon: "pen", title: "Educational Explainers", text: "Create illustrative footage for an abstract idea, a historical setting, or a lesson introduction. Describe the visual example your audience needs and use the clip alongside your explanation, checking factual details before including it in teaching materials." },
        { icon: "film", title: "Short Film Development", text: "Write the scene you want to see: who is present, what changes, and how the camera follows the action. Turn that description into a visual draft to discuss tone, staging, and shot choices before production." },
        { icon: "share", title: "Social Video Openings", text: "Build a short visual opening around the topic of your next post. Test a surprising setting, an unusual action, or an atmospheric introduction, then choose a generated clip to develop further in your editing workflow." },
        { icon: "layers", title: "Game & World Concepts", text: "Describe a fictional city, an unfamiliar landscape, or a character entering a new environment. Use the generated scene to discuss a game world's scale, lighting, and atmosphere before developing detailed assets." },
        { icon: "cart", title: "Backgrounds for Presentations", text: "Generate a scene that supports the theme of a talk, event, or slideshow. Specify restrained movement and a suitable atmosphere, then select footage that complements your message when you assemble the presentation." },
      ],
      faqs: [
        { q: "Do I have to upload an image?", a: "No. This page is designed to generate video from text." },
        { q: "Which model should I use?", a: "The available models offer different settings and creative behavior. Choose one that supports your required format, then test your prompt." },
        { q: "How long can my video be?", a: "Available duration depends on the model. The generator shows the supported choices before you submit." },
        { q: "How many credits will it use?", a: "The generator displays the required credits before you submit. The cost depends on the selected settings and service." },
      ],
      ctaTitle: "Give your idea a first take.",
      ctaSub: "Start with an idea. Make a first version. Take it further.",
      output: "video",
      workspace: {
        prompt: { placeholder: "Describe the scene you want to create...", maxlength: 2000 },
        fields: [
          { type: "resolution", options: ["480p", "720p", "1080p"] },
          { type: "aspect", options: ["Auto", "16:9", "9:16", "1:1"] },
          { type: "duration", options: ["5s", "10s"] },
          { type: "motion", options: [["cinematic", "Cinematic"], ["smooth", "Smooth"]] },
          { type: "output", options: ["MP4", "MOV"] },
        ],
      },
    },
  },

  "reference-to-video": {
    meta: {
      featureSub: "Combine image, video, and audio inputs to communicate how your video should look, move, and sound.",
      stepSub: "Upload image, video, or audio references, explain how to use them, and generate your video.",
      ucSub: "Create campaign videos, character scenes, and production previews using image, video, and audio references.",
      ctaBtn: "Create from references",
    },
    P: {
      heroTitle: "Reference To Video",
      heroSub: "Generate a new video from your images, clips and audio. Combine materials and explain the role of each in your prompt.",
      whatTitle: "Reference To Video",
      whatText: "Reference To Video generates a new video from uploaded images, video clips, and audio files, together with your text prompt. Use images to define subjects and settings, videos to guide action and camera movement, and audio to provide sound or rhythm references. Combine these materials and explain the role of each one in your prompt. Supported formats, quantities, and combinations depend on the selected model.",
      features: [
        { title: "Combine Image, Video, and Audio References", text: "Upload images, video clips, and audio files in the same reference workflow. Use a portrait or product photo for the subject, a clip for movement and camera direction, and an audio file for sound or rhythm. Tell the model what to draw from each material in your prompt; available input types and limits depend on your model." },
        { title: "Carry the same character into new scenes", text: "Reuse character images to guide facial features, hairstyle, and wardrobe while changing the location or action. Take a character from a coastal road to a city street without describing their appearance from scratch for every shot. Review each result for visual consistency." },
        { title: "Direct camera movement with a reference clip", text: "Show the camera move you have in mind instead of relying on words alone. Use a supported video reference to guide an orbit, tracking shot, or slow push-in, then specify the subject and action in your prompt." },
      ],
      steps: [
        { title: "Add your references", text: "Choose a model and upload your images, video clips, and audio files. The uploader shows the formats and limits supported by that model." },
        { title: "Describe the scene", text: "Reference your uploaded materials in the prompt and explain what each should guide: the subject, setting, action, camera movement, or sound." },
        { title: "Generate and refine", text: "Review the credit estimate, generate your video and adjust your direction after previewing it." },
      ],
      useCases: [
        { icon: "cart", title: "Product Launch Campaigns", text: "Start with product photography, a location reference, and a clip showing the camera move you want. Build a launch-video concept that places the product in context, then compare different settings and actions with your campaign team." },
        { icon: "film", title: "Character-Based Short Films", text: "Bring character images and scene references into your next story. Use them to guide appearance and wardrobe as you develop an introduction, a confrontation, or a closing scene, reviewing each shot for continuity before assembling the film." },
        { icon: "share", title: "Social Media Content", text: "Combine product photos, creator images, and video or audio references to develop content for Reels, TikTok, and Shorts. Describe the opening hook, subject action, and visual style, then compare different concepts before assembling your next social post." },
        { icon: "pen", title: "Dance & Action Planning", text: "Use a rehearsal clip or movement reference alongside an image of your intended subject. Explore how the action could look from another viewpoint, helping choreographers and directors discuss staging, framing, and camera direction before production." },
        { icon: "layers", title: "Architecture & Interior Presentations", text: "Bring together room images, material references, and examples of the camera movement you want. Develop a visual presentation of a design concept, from a slow room reveal to an exterior approach, for discussion with clients." },
        { icon: "ad", title: "Agency Pitches & Film Previews", text: "Turn a client's reference deck into a video concept before committing to a shoot. Combine casting images, location references, and sample clips to communicate the proposed composition, atmosphere, and movement more clearly than a static moodboard." },
      ],
      faqs: [
        { q: "Can I use image, video, and audio reference materials?", a: "Yes. Reference To Video supports image, video, and audio reference materials with compatible models, including Seedance 2.5. You can combine supported types in one request and describe how each should guide the result. Check the selected model's uploader for accepted formats and file limits." },
        { q: "Will the result exactly match my references?", a: "References guide generation; they do not guarantee an exact match. Review identity, details and movement before using the result." },
        { q: "How is this different from image-to-video?", a: "Image-to-video starts from an image. Reference-to-video can use a broader collection of materials to guide a newly generated scene." },
        { q: "How many credits will it use?", a: "The generator displays the required credits before you submit. The cost depends on the selected settings and service." },
      ],
      ctaTitle: "Direct your next scene.",
      ctaSub: "Bring your images, video clips, and audio references together, then describe the scene you want to create.",
      output: "video",
      workspace: {
        upload: { kind: "reference", label: "References", max: 6, accept: "image/*,video/*,audio/*", hint: "image, video, audio (up to 6)" },
        prompt: { placeholder: "Reference your materials and describe the scene...", maxlength: 2000 },
        fields: [
          { type: "resolution", options: ["480p", "720p", "1080p"] },
          { type: "aspect", options: ["Auto", "16:9", "9:16", "1:1"] },
          { type: "duration", options: ["5s", "10s"] },
          { type: "motion", options: [["cinematic", "Cinematic"], ["smooth", "Smooth"]] },
          { type: "output", options: ["MP4", "MOV"] },
        ],
      },
    },
  },
};

for (const [slug, { meta, P }] of Object.entries(pages)) {
  const dir = path.join(SITE, slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), page({ active: slug, ...meta }, P));
  console.log("wrote", slug + "/index.html");
}
