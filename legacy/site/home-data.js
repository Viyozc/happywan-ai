// ══════════ Homepage data ══════════
"use strict";

const HOME_FAQ = [{"q": "What is Seedance 2.0?", "a": "Seedance 2.0 is a revolutionary multi-modal AI video generation model that supports image, video, audio, and text inputs. Unlike traditional AI video tools, Seedance 2.0 lets you reference any content - motion, effects, camera movements, characters, scenes, and sounds - using natural language descriptions. It's designed for truly controllable video creation."}, {"q": "Do you support API access?", "a": "Yes. You can call the Seedance model through our API. Before making requests, subscribe to a plan or purchase a one-time credit pack so your account has available credits. The API is available to both individual and team users. See the API documentation for setup details."}, {"q": "What inputs does Seedance 2.0 support?", "a": "Seedance 2.0 supports four input modalities: up to 9 images, up to 3 videos (total duration ≤15s), up to 3 audio files (MP3, total duration ≤15s), and text prompts in natural language. You can combine up to 12 files total across different modalities for maximum creative flexibility."}, {"q": "What can I reference with Seedance 2.0?", "a": "You can reference virtually anything from your uploaded content: motion and choreography, visual effects and transitions, camera movements and angles, character appearances and styles, scene compositions, and even audio/sound. Simply describe in your prompt what you want to reference, like 'Use the camera movement from @video1 with the character style from @image1.'"}, {"q": "How does video extension work?", "a": "Seedance 2.0 can smoothly extend existing videos. Upload your video and specify how many seconds you want to add (the generation length should match your extension length, e.g., extend 5s with 5s generation). The model maintains continuity in motion, style, and content for seamless results."}, {"q": "Can I edit existing videos with Seedance 2.0?", "a": "Yes! Seedance 2.0 supports video editing capabilities. You can replace characters, modify specific actions or segments, add new elements, or remove unwanted content - all while preserving the rest of your video. This means you can make targeted adjustments without regenerating everything from scratch."}, {"q": "How does the audio feature work?", "a": "Seedance 2.0 includes built-in audio generation that creates context-aware sound effects and background music. You can also upload your own audio files to sync video content to specific beats or rhythms, perfect for music videos and dance content."}, {"q": "What video lengths and resolutions are supported?", "a": "Seedance 2.0 generates videos from 4 to 15 seconds in length. Multiple aspect ratios are supported including 16:9, 9:16, 4:3, 3:4, 21:9, and 1:1. The model supports various resolutions up to 1080p for production-ready output."}, {"q": "How is character consistency maintained?", "a": "Seedance 2.0 features significantly improved consistency for faces, clothing, text, scenes, and visual styles. The model maintains stable character appearance across frames and shots, solving common AI video problems like character drift, style inconsistency, and detail loss."}, {"q": "Can I replicate camera movements from other videos?", "a": "Absolutely! One of Seedance 2.0's standout features is precise camera and motion replication. Upload a reference video with the camera movements or choreography you like, and the model will accurately replicate them with your own content. No detailed prompts required - just show what you want."}, {"q": "Are there watermarks on generated videos?", "a": "No! All videos generated with Seedance 2.0 are completely watermark-free. You can download clean, professional-quality videos without any branding, ready for immediate use in your projects. What you create is 100% yours to use."}, {"q": "How do you ensure privacy and security?", "a": "We take your privacy and security seriously. All uploaded content and generated videos are stored securely with industry-standard encryption. Your data is private and will never be shared with third parties. You maintain full ownership of all content you create."}, {"q": "Does Seedance 2.0 support NSFW content?", "a": "No. Seedance 2.0 does not support the generation of NSFW, explicit, or otherwise adult content. To keep our platform safe and welcoming for all creators, prompts and uploads that attempt to produce such material will be blocked by our content safety filters."}, {"q": "How do I get started with Seedance 2.0?", "a": "Getting started is simple! Sign up for an account, choose a plan that fits your needs, and start creating. Upload your reference materials (images, videos, audio), describe what you want using natural language, and let Seedance 2.0 bring your multi-modal vision to life."}];

const VIDEOS = [
  { id: "nano-banana-25", name: "Seedance 2.5", desc: "Up to 50 multimodal references and 30-second video output", badges: [["new","New"],["hot","🔥 Hot"],["audio","🔊 With Audio"]], ico: "brand" },
  { id: "nano-banana-20", name: "Seedance 2.0", desc: "Multi-modal references with precise control", badges: [["hot","🔥 Hot"],["audio","🔊 With Audio"]], ico: "brand" },
  { id: "nano-banana-fast", name: "Seedance 2.0 Fast", desc: "Speed-optimized generation for quick drafts", badges: [["credit","Fast"]], ico: "brand" },
  { id: "nano-banana-mini", name: "Seedance 2.0 Mini", desc: "Lower credit cost for frequent creation", badges: [["credit","Lite"]], ico: "brand" },
];

const VIDEO_RATIOS = [
  { id: "auto", label: "Auto", spark: true },
  { id: "16:9", label: "16:9", w: 20, h: 11 },
  { id: "9:16", label: "9:16", w: 10, h: 18 },
  { id: "1:1", label: "1:1", w: 16, h: 16 },
  { id: "4:3", label: "4:3", w: 19, h: 14 },
  { id: "3:4", label: "3:4", w: 13, h: 17 },
  { id: "21:9", label: "21:9", w: 22, h: 9 },
  { id: "3:2", label: "3:2", w: 20, h: 13 },
  { id: "2:3", label: "2:3", w: 12, h: 18 },
  { id: "1:3", label: "1:3", w: 7, h: 20 },
  { id: "4:1", label: "4:1", w: 22, h: 6 },
];

const CAP_GUIDES = {
  "2.5": {
    intro: "Seedance 2.5 supports text-to-video, first-frame or first-and-last-frame image-to-video, and reference-to-video with up to 50 mixed image, video, and audio materials.",
    prompt: { lead: "Type", code: "@", rest: "to quickly insert your uploaded files into the prompt.", sub: "Select a file to insert it as a reference (e.g. @image1, @video1, @audio1), so the AI knows exactly which material to use." },
    limitsTitle: "Material Limits",
    limits: [
      "Up to 30 reference images",
      "Up to 10 reference videos; each 2–30 seconds and 30 seconds total",
      "For video editing tasks, video materials must be 4–30 seconds long, with a minimum duration of 4 seconds",
      "Up to 10 reference audio clips, each 2–30 seconds and 30 seconds total",
      "Maximum 50 materials in total; provide at least one image, video, or audio",
      "Output: 480p or 720p, from 4 to 30 seconds",
      "Text and reference modes: adaptive, 16:9, 9:16, 1:1, 4:3, 3:4, or 21:9. Image mode: adaptive only",
    ],
    combosTitle: "Supported Input Combinations",
    combos: [
      "Text + Image", "Text + Video", "Text + Audio",
      "Text + Image + Video", "Text + Image + Audio",
      "Text + Video + Audio", "Text + Image + Video + Audio",
      "Audio may be used as the only reference material — use @image1, @video1, or @audio1 in the prompt to tag each material clearly.",
    ],
  },
  "2.0": {
    intro: "Seedance 2.0 supports multi-modal generation with up to 12 mixed materials: 9 images, 3 videos (15s total), and 3 audio files, plus natural-language prompts.",
    prompt: { lead: "Type", code: "@", rest: "to reference uploaded materials in the prompt.", sub: "Tag each asset explicitly (e.g. use @image1 as the first frame with @video1's camera movement) for precise control." },
    limitsTitle: "Material Limits",
    limits: [
      "Up to 9 reference images",
      "Up to 3 reference videos, 15 seconds total",
      "Up to 3 audio files (MP3), 15 seconds total",
      "Maximum 12 materials in total",
      "Output: 480p, 720p, or 1080p, from 4 to 15 seconds",
      "Aspect ratios: 16:9, 9:16, 4:3, 3:4, 21:9, and 1:1",
    ],
    combosTitle: "Supported Input Combinations",
    combos: [
      "Text + Image", "Text + Video", "Text + Audio",
      "Text + Image + Video", "Text + Image + Audio",
      "Text + Video + Audio", "Text + Image + Video + Audio",
    ],
  },
};

const GALLERY = [
  { g: "warm-sunset", t: "An ad", h: 220 },
  { g: "angel-statue", t: "A story", h: 380 },
  { g: "autumn-duel", t: "A cinematic shot", h: 220 },
  { g: "garage-car", t: "A car commercial", h: 380 },
  { g: "street-chase", t: "An action scene", h: 220 },
  { g: "fashion-model", t: "A music video", h: 340 },
  { g: "portrait-warm", t: "A character study", h: 260 },
  { g: "neon-city", t: "A travel film", h: 300 },
];

const FEATURES = [
  { c: "violet", icon: "layers", title: "Multi-Modal Input", text: "Upload up to 9 images, 3 videos (15s total), and 3 audio files. Combine text, images, videos, and audio freely to express your creative vision with unprecedented flexibility." },
  { c: "blue", icon: "spark", title: "Reference Anything", text: "Reference motion, effects, camera movements, characters, scenes, and sounds from any uploaded content. Simply describe what you want to reference in natural language, and the model understands." },
  { c: "orange", icon: "people", title: "Superior Consistency", text: "Maintain perfect consistency for faces, clothing, text, scenes, and visual styles across your entire video. No more character drift or style inconsistencies between frames." },
  { c: "pink", icon: "cam", title: "Precise Motion & Camera Replication", text: "Upload a reference video to replicate complex choreography, cinematic camera movements, and action sequences. No need for detailed prompts - just show what you want." },
  { c: "teal", icon: "scissors", title: "Video Extension & Editing", text: "Smoothly extend existing videos, merge multiple clips, or edit specific segments. Replace characters, add elements, or modify actions while preserving the rest of your content." },
  { c: "indigo", icon: "music", title: "Built-in Audio Generation", text: "Automatically generate context-aware sound effects and background music. Sync video to uploaded audio or music beats for perfectly timed creative content." },
];

const HOME_UC = [
  { icon: "ad", color: "#f97316", title: "Advertising & Marketing", text: "Create compelling promotional content by referencing successful ad templates. Replicate proven creative formats with your own products and branding.", tags: ["Product Videos", "Brand Content", "Commercial Ads", "Template Replication"] },
  { icon: "edu", color: "#3b82f6", title: "Education & Training", text: "Bring lessons to life with engaging visual content. Create animated explanations, historical reconstructions, and interactive learning materials.", tags: ["Course Content", "Tutorials", "Demos", "Visual Lessons"] },
  { icon: "film", color: "#a855f7", title: "Creative Storytelling", text: "Craft unique narratives using multi-modal inputs. Reference film techniques, replicate cinematic styles, and extend your story across seamless scenes.", tags: ["Short Films", "Art Projects", "Music Videos", "Visual Poetry"] },
  { icon: "share", color: "#10b981", title: "Social Media Content", text: "Generate scroll-stopping content by referencing trending templates and effects. Replicate viral formats with your own creative twist.", tags: ["Instagram Reels", "TikTok Videos", "YouTube Shorts", "Trending Effects"] },
  { icon: "motion", color: "#8b5cf6", title: "Motion & Dance Videos", text: "Upload reference choreography or motion clips and apply them to any character. Perfect for dance covers, motion replication, and action sequences.", tags: ["Dance Covers", "Action Sequences", "Motion Capture", "Choreography"] },
  { icon: "scissors", color: "#f59e0b", title: "Video Editing & Extension", text: "Extend existing videos seamlessly, merge multiple clips, or edit specific segments without regenerating everything from scratch.", tags: ["Video Extension", "Scene Merging", "Content Editing", "Clip Connection"] },
  { icon: "cam", color: "#ec4899", title: "Film Pre-Visualization", text: "Reference film clips to replicate camera movements, transitions, and visual effects. Test cinematography before production.", tags: ["Shot Planning", "Camera Tests", "Style Boards"] },
  { icon: "home", color: "#0ea5e9", title: "Real Estate & Architecture", text: "Transform property photos into immersive virtual tours. Showcase architectural designs with dynamic walkthroughs and atmospheric presentations.", tags: ["Virtual Tours", "Walkthroughs", "Design Presentations"] },
  { icon: "music", color: "#6366f1", title: "Music & Audio Sync", text: "Upload audio tracks and create perfectly beat-synced videos. Generate sound effects and background music that match your visual content.", tags: ["Beat Sync", "Music Videos", "Sound Design"] },
];

const TESTIMONIALS = [
  { text: "Seedance 2.0's multi-modal input is a game-changer. I can finally reference a dance video and apply it to any character I want. The motion replication is incredibly accurate!", name: "Sarah Chen", role: "Content Creator" },
  { text: "The reference capability is mind-blowing. I uploaded a film clip and the model perfectly replicated the camera movement and pacing. This is what AI video should be.", name: "Marcus Rodriguez", role: "Filmmaker" },
  { text: "Finally, character consistency that actually works! Faces, clothing, even small text - everything stays consistent throughout the video. Seedance 2.0 solved our biggest problem.", name: "Emily Watson", role: "Creative Director" },
  { text: "The video extension feature is seamless. I can extend clips naturally and even merge different scenes together. It's like having an AI editor that understands continuity.", name: "David Kim", role: "Video Producer" },
  { text: "Being able to reference trending video templates and recreate them with my own style has 10x'd my content output. The multi-modal approach just makes sense.", name: "Priya Sharma", role: "Social Media Manager" },
  { text: "Video editing in Seedance 2.0 is revolutionary. I can modify specific segments, replace characters, or extend scenes without regenerating the entire video. Huge time saver!", name: "Olivia Martinez", role: "Video Editor" },
  { text: "The ability to reference creative effects and transitions from other videos is incredible. I can replicate any visual style I see and make it my own.", name: "Jake Morrison", role: "Motion Designer" },
  { text: "Our marketing team loves the template replication feature. We reference successful ad formats and create our own versions with consistent quality every time.", name: "Chef Maria Santos", role: "Marketing Manager" },
  { text: "The one-take continuous shot capability is impressive. Complex camera movements and scene transitions that would be impossible to shoot are now just a prompt away.", name: "Thomas Anderson", role: "Indie Filmmaker" },
  { text: "I create travel content and the ability to reference camera movements while maintaining visual consistency across my series is invaluable.", name: "Sophie Laurent", role: "Travel Content Creator" },
  { text: "The physics and motion in Seedance 2.0 are remarkably realistic. Complex movements that used to look artificial now feel natural and believable.", name: "Daniel Yamamoto", role: "VFX Artist" },
  { text: "I create fitness content and the motion replication is perfect for demonstrating exercises. I reference my own workout videos and apply them to any scene.", name: "Anna Kowalski", role: "Fitness Creator" },
];

const PLANS = [
  { id: "basic", name: "Basic", desc: "Ideal for hobbyists and beginners", perCredit: "$0.019", monthly: 14.90, annualYear: 178.80, annualMonthly: 14.90, credits: "800 credits/month", creditsYear: "9,600 credits/year", popular: false,
    feats: ["Seedance AI Video", "Multiple AI video models", "AI Image Generation", "Standard generation speed", "No watermark", "Private generation", "Customer support", "API Access", "Commercial Use License"] },
  { id: "standard", name: "Standard", desc: "Perfect for most creators", perCredit: "$0.016", monthly: 24.90, annualYear: 298.80, annualMonthly: 24.90, credits: "1600 credits/month", creditsYear: "19,200 credits/year", popular: true,
    feats: ["Seedance AI Video", "Multiple AI video models", "AI Image Generation", "Priority generation", "No watermark", "Private generation", "Priority customer support", "API Access", "Commercial Use License"] },
  { id: "pro", name: "Pro", desc: "Ideal for power users", perCredit: "$0.012", monthly: 49.90, annualYear: 598.80, annualMonthly: 49.90, credits: "4000 credits/month", creditsYear: "48,000 credits/year", popular: false,
    feats: ["Seedance AI Video", "Multiple AI video models", "AI Image Generation", "Fastest generation speed", "No watermark", "Private generation", "Expert team support", "API Access", "Commercial Use License"] },
  { id: "max", name: "Max", desc: "Perfect for high-usage users", perCredit: "$0.010", monthly: 99.90, annualYear: 1198.80, annualMonthly: 99.90, credits: "10,000 credits/month", creditsYear: "120,000 credits/year", popular: false, quantity: true,
    feats: ["Seedance AI Video", "Multiple AI video models", "AI Image Generation", "Fastest generation speed", "No watermark", "Private generation", "Expert team support", "API Access", "Commercial Use License"] },
];

const PAY_METHODS = ["Mastercard", "VISA", "Apple Pay", "Google Pay", "Link", "JCB", "Amazon Pay", "American Express", "Discover", "UnionPay"];
