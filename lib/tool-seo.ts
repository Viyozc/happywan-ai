import { REFERENCE_LIMITS } from "@/lib/constants";
import { clipCreditCost } from "@/lib/content";

export type ToolFaq = { q: string; a: string };

export type ToolFeature = {
  title: string;
  text: string;
  media: { kind: "image" | "video"; src: string; alt: string };
};

export type ToolUseCase = {
  icon: "cart" | "ad" | "user" | "film" | "pen" | "layers" | "mic" | "spark";
  title: string;
  text: string;
};

export type ToolSeoContent = {
  slug: "/text-to-video" | "/image-to-video" | "/reference-to-video" | "/video-editor";
  mode: "t2v" | "i2v" | "r2v" | "edit";
  eyebrow: string;
  title: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  /** Short GEO answer for AI citation + JSON-LD. */
  answer: string;
  whatTitle: string;
  whatText: string;
  featuresTitle: string;
  featuresSub: string;
  features: ToolFeature[];
  chartTitle: string;
  chartRows: { label: string; value: string }[];
  stepsTitle: string;
  stepsSub: string;
  steps: { title: string; text: string }[];
  useCasesTitle: string;
  useCasesSub: string;
  useCases: ToolUseCase[];
  faqTitle: string;
  faqSub: string;
  faq: ToolFaq[];
  ctaTitle: string;
  ctaSub: string;
  ctaHref: string;
  ctaLabel: string;
};

const media = {
  feature1: { kind: "image" as const, src: "/seo/feature-1.webp", alt: "Still image becoming motion" },
  feature2: { kind: "image" as const, src: "/seo/feature-2.webp", alt: "Camera path and motion guide" },
  feature3: { kind: "image" as const, src: "/seo/feature-3.webp", alt: "First and last frame transition" },
  car: { kind: "video" as const, src: "/samples/1280p_car.mp4", alt: "Coastal drive sample" },
  packshot: { kind: "video" as const, src: "/samples/1280p_packshot.mp4", alt: "Product packshot sample" },
  rooftop: { kind: "video" as const, src: "/samples/rooftop.mp4", alt: "Rooftop dusk sample" },
  tea: { kind: "video" as const, src: "/samples/tea.mp4", alt: "Tea steam sample" },
  lighthouse: { kind: "video" as const, src: "/samples/lighthouse.mp4", alt: "Lighthouse sample" },
  spaceship: { kind: "video" as const, src: "/samples/spaceship.mp4", alt: "Spaceship sample" },
};

export const TOOL_SEO: Record<ToolSeoContent["mode"], ToolSeoContent> = {
  t2v: {
    slug: "/text-to-video",
    mode: "t2v",
    eyebrow: "HappyWan · Text to Video",
    title: "Text To Video",
    description:
      "Describe the subject, action, camera, and soundtrack. HappyWan returns a continuous clip up to 45 seconds with optional native audio.",
    metaTitle: "HappyWan Text To Video: Prompt to 45s with Native Audio",
    metaDescription:
      "Generate 2–45 second HappyWan videos from a text prompt alone. Timed shot lists, dialogue in quotes, 480p/720p/1080p, and native sound in one pass. No uploads required.",
    answer:
      "HappyWan text-to-video turns a written prompt into a 2–45 second clip with picture and sound in one generation. No image or video upload is required. Write format, characters, timed beats, camera, and audio; set resolution to 480p, 720p, or 1080p.",
    whatTitle: "What is Text To Video?",
    whatText:
      "Text-to-video builds a moving scene from a written description alone. You supply subject, action, camera, and sound; HappyWan returns one continuous clip up to 45 seconds with native audio.",
    featuresTitle: "Key Features of Text To Video",
    featuresSub: "Write a shot list. Get picture and sound back in one pass.",
    features: [
      {
        title: "Build a scene from a sentence",
        text: "Describe who is in the shot, where it happens, and what unfolds. Start with one clear scene, then add the timed beats that matter for longer clips.",
        media: media.car,
      },
      {
        title: "Direct light, style, and camera",
        text: "Ask for dusk film light, a soft editorial look, or a stylised world. Name lens feel and camera moves so the take reads intentional, not random.",
        media: media.rooftop,
      },
      {
        title: "Match format to the destination",
        text: "Pick 9:16 for Reels and TikTok, 16:9 for YouTube, or 1:1 for feeds. Duration runs from 2 to 45 seconds at 480p, 720p, or 1080p.",
        media: media.spaceship,
      },
    ],
    chartTitle: "HappyWan text-to-video at a glance",
    chartRows: [
      { label: "Inputs", value: "Prompt only" },
      { label: "Length", value: "2–45 seconds" },
      { label: "Resolution", value: "480p · 720p · 1080p" },
      { label: "Audio", value: "On by default" },
      { label: "720p rate", value: `${clipCreditCost(1, "720p")} credits / s` },
      { label: "1080p rate", value: `${clipCreditCost(1, "1080p")} credits / s` },
    ],
    stepsTitle: "How to use Text To Video",
    stepsSub: "Write the shot, set the format, generate the clip.",
    steps: [
      {
        title: "Open Text to Video",
        text: "Stay on this page. No media upload is required for prompt-only generation.",
      },
      {
        title: "Write a timed prompt",
        text: "Lead with format and length, then characters, camera, beats, quoted dialogue, and rules.",
      },
      {
        title: "Generate your clip",
        text: "Choose duration, ratio, and resolution. Preview, then iterate one missed layer at a time.",
      },
    ],
    useCasesTitle: "Use Cases",
    useCasesSub: "From ad briefs to dialogue tests without sourcing footage first.",
    useCases: [
      {
        icon: "ad",
        title: "Social story ads",
        text: "Draft a 8–30 second vertical ad from a brief. Lock product beats in the prompt before you shoot or animate.",
      },
      {
        icon: "user",
        title: "Dialogue scenes",
        text: "Quote lines in their language, keep direction in English, and generate lip-synced moments with room tone.",
      },
      {
        icon: "film",
        title: "Style exploration",
        text: "Compare live-action, anime, and clay looks on the same beat list before you commit references.",
      },
      {
        icon: "pen",
        title: "Script animatics",
        text: "Turn a page of script into a timed 45-second pass for pacing reviews with collaborators.",
      },
      {
        icon: "layers",
        title: "Concept pitches",
        text: "Show motion direction in a deck without a shoot. Swap one beat and regenerate overnight.",
      },
      {
        icon: "spark",
        title: "Prompt R&D",
        text: "Stress-test camera language and sound notes before moving the same idea into reference mode.",
      },
    ],
    faqTitle: "Frequently asked questions",
    faqSub: "Inputs, length, audio, and how text mode differs from frames.",
    faq: [
      {
        q: "Do I need to upload anything for HappyWan text to video?",
        a: "No. Text-to-video is prompt-only. Uploads belong to Image to Video, Reference to Video, or the editor.",
      },
      {
        q: "How long can a HappyWan text-to-video clip be?",
        a: "Any integer length from 2 to 45 seconds per generation, at 480p, 720p, or 1080p.",
      },
      {
        q: "Does text to video include audio?",
        a: "Yes by default: dialogue, music, and effects generate with the picture. Turn audio off for a silent clip, or write no music / no dialogue in the prompt.",
      },
      {
        q: "What prompt structure works best?",
        a: "Format and length, characters, look and camera, timed beats, sound, then rules. See the Prompts guide for templates.",
      },
      {
        q: "Is HappyWan text to video the same as Wan 4.0 t2v?",
        a: "Yes for practical purposes. Platforms used Wan 4.0 as the pre-release name; Alibaba ships the model as HappyWan.",
      },
    ],
    ctaTitle: "Your prompt is the starting slate.",
    ctaSub: "Write the shot. Set the length. Generate up to 45 seconds with sound.",
    ctaHref: "/text-to-video",
    ctaLabel: "Generate text to video",
  },

  i2v: {
    slug: "/image-to-video",
    mode: "i2v",
    eyebrow: "HappyWan · Image to Video",
    title: "Image To Video",
    description:
      "Upload a first frame (and optionally a last frame), then describe only the motion and sound HappyWan should create between them.",
    metaTitle: "HappyWan Image To Video: First & Last Frame Animation",
    metaDescription:
      "Animate a still with HappyWan image-to-video. Guide openings and endings with first frame, last frame, or both. Prompt motion and sound only — up to 45 seconds at 480p–1080p.",
    answer:
      "HappyWan image-to-video animates a still using a first frame, a last frame, or both. Upload the frame(s), then prompt motion, camera, and sound — not a re-description of the picture. Output length is 2–45 seconds at 480p, 720p, or 1080p. Do not mix first/last frames with reference-to-video assets in one request.",
    whatTitle: "What is Image To Video?",
    whatText:
      "Image-to-video uses a still as the visual starting point for a generated clip. Describe how the subject and camera should move, then choose length and resolution. HappyWan can also take a last frame so the shot has a clear destination.",
    featuresTitle: "Key Features of Image To Video",
    featuresSub: "Explore movement, camera direction, and transitions from a still you already love.",
    features: [
      {
        title: "Start with an image you love",
        text: "Upload a portrait, product photo, or illustration. Its composition anchors the model while your prompt describes the action.",
        media: media.feature1,
      },
      {
        title: "Describe the movement you imagine",
        text: "Ask for a gentle push-in, an orbit, or a wider reveal. Clear motion notes explore a shot without a physical camera setup.",
        media: media.feature2,
      },
      {
        title: "Guide the transition between frames",
        text: "Add an end frame when you need a locked destination. HappyWan interpolates between first and last while you keep prompting motion and sound only.",
        media: media.feature3,
      },
    ],
    chartTitle: "HappyWan image-to-video at a glance",
    chartRows: [
      { label: "Inputs", value: "First · last · or both" },
      { label: "Prompt focus", value: "Motion + sound" },
      { label: "Length", value: "2–45 seconds" },
      { label: "Adaptive ratio", value: "Follows the frame" },
      { label: "720p rate", value: `${clipCreditCost(1, "720p")} credits / s` },
      { label: "Mix with refs?", value: "No (separate mode)" },
    ],
    stepsTitle: "How to use Image To Video",
    stepsSub: "Start with an image, describe the motion, and generate your video.",
    steps: [
      {
        title: "Upload an image",
        text: "Add the still you want to animate. Optionally add a last frame as the destination.",
      },
      {
        title: "Describe the motion",
        text: "Write subject action and camera movement. Do not restate what is already in the picture.",
      },
      {
        title: "Create your clip",
        text: "Choose duration and resolution, check credits, and preview the generated video.",
      },
    ],
    useCasesTitle: "Use Cases",
    useCasesSub: "Turn product photos, artwork, portraits, and storyboard frames into video.",
    useCases: [
      {
        icon: "cart",
        title: "E-Commerce product videos",
        text: "Give a listing photo a slow reveal, detail push-in, or seasonal setting without a new shoot.",
      },
      {
        icon: "pen",
        title: "Animated illustrations",
        text: "Bring a storybook character or concept painting into motion with wind, gesture, or a head turn.",
      },
      {
        icon: "ad",
        title: "Social media campaigns",
        text: "Start from the campaign key art and explore opening moves for Reels, TikTok, or Shorts.",
      },
      {
        icon: "layers",
        title: "Property & travel presentations",
        text: "Use an interior or landscape still as the opening view, then add a soft push-in or environmental motion.",
      },
      {
        icon: "user",
        title: "Portrait-based storytelling",
        text: "Use a portrait as the starting point for a character moment: expression, gesture, and camera direction.",
      },
      {
        icon: "film",
        title: "Storyboard previews",
        text: "Take a storyboard frame beyond a static panel before a shoot. Test timing and composition with collaborators.",
      },
    ],
    faqTitle: "Frequently asked questions",
    faqSub: "Find answers about inputs, frame controls, and the generation workflow.",
    faq: [
      {
        q: "Do I need a prompt?",
        a: "Yes for best results. Describing motion and sound gives HappyWan direction beyond the still.",
      },
      {
        q: "Can I set a final frame?",
        a: "Yes. Upload a last frame alone, or pair first and last frames. The studio accepts up to two stills for this mode.",
      },
      {
        q: "Will every detail stay unchanged?",
        a: "Generated motion can alter fine details. Preview faces, lettering, and product marks before sharing.",
      },
      {
        q: "Can I mix reference videos with first/last frames?",
        a: "Not in the same job. First/last-frame image-to-video and multimodal reference-to-video are separate HappyWan task types.",
      },
      {
        q: "How many credits will it use?",
        a: `Cost follows HappyWan per-second rates: ${clipCreditCost(1, "480p")} / ${clipCreditCost(1, "720p")} / ${clipCreditCost(1, "1080p")} credits per second at 480p / 720p / 1080p.`,
      },
    ],
    ctaTitle: "Your image is only the beginning.",
    ctaSub: "Start with a still. Describe the motion. Generate the clip.",
    ctaHref: "/image-to-video",
    ctaLabel: "Animate an image",
  },

  r2v: {
    slug: "/reference-to-video",
    mode: "r2v",
    eyebrow: "HappyWan · Reference to Video",
    title: "Reference To Video",
    description: `Combine image, video, and audio references in one generation. Tag them in your prompt as Image 1, Video 1, Audio 1 (up to ${REFERENCE_LIMITS.total} assets).`,
    metaTitle: "HappyWan Reference To Video: Up to 70 Omni Inputs",
    metaDescription: `Cast characters, products, motion, and voice with HappyWan reference-to-video. Attach up to ${REFERENCE_LIMITS.images} images, ${REFERENCE_LIMITS.videos} videos, and ${REFERENCE_LIMITS.audio} audio clips. Cite them as Image 1, Video 1, Audio 1 in a timed prompt.`,
    answer: `HappyWan reference-to-video builds a clip from multimodal assets: up to ${REFERENCE_LIMITS.images} images, ${REFERENCE_LIMITS.videos} videos, and ${REFERENCE_LIMITS.audio} audio clips (${REFERENCE_LIMITS.total} total). In the prompt, cite assets by type order as Image 1, Video 1, Audio 1. Output is 2–45 seconds with optional native audio. Do not combine this mode with first/last-frame image-to-video inputs.`,
    whatTitle: "What is Reference To Video?",
    whatText: `Reference to video generates a new clip from uploaded images, video clips, and audio together with your prompt. Use images for subjects and settings, videos for motion and camera energy, and audio for voice or rhythm. Cite each asset as Image 1, Video 1, Audio 1.`,
    featuresTitle: "Key Features of Reference To Video",
    featuresSub: "Cast identity, motion, and voice in one multimodal pass.",
    features: [
      {
        title: "Combine image, video, and audio",
        text: `Attach up to ${REFERENCE_LIMITS.images} images, ${REFERENCE_LIMITS.videos} videos, and ${REFERENCE_LIMITS.audio} audio clips. A face sheet, product pack, motion take, and VO can steer the same render.`,
        media: media.packshot,
      },
      {
        title: "Give every asset a job",
        text: "Number references by type in upload order. Say Image 1 is the hero face, Video 1 is camera energy only, Audio 1 is the spoken guide.",
        media: media.tea,
      },
      {
        title: "Stage space and scale",
        text: "Tell HappyWan who is near or far and how large each subject should read, so references do not fight for the same depth.",
        media: media.lighthouse,
      },
    ],
    chartTitle: "HappyWan reference limits",
    chartRows: [
      { label: "Images", value: `Up to ${REFERENCE_LIMITS.images}` },
      { label: "Videos", value: `Up to ${REFERENCE_LIMITS.videos}` },
      { label: "Audio", value: `Up to ${REFERENCE_LIMITS.audio}` },
      { label: "Total", value: `${REFERENCE_LIMITS.total} references` },
      { label: "Cite as", value: "Image 1 · Video 1 · Audio 1" },
      { label: "Length", value: "2–45 seconds" },
    ],
    stepsTitle: "How to use Reference To Video",
    stepsSub: "Upload materials, assign roles in the prompt, generate the take.",
    steps: [
      {
        title: "Upload your references",
        text: "Add character sheets, locations, short motion clips, and voice guides within the limits above.",
      },
      {
        title: "Cite them in the prompt",
        text: "Write Image 1, Video 1, Audio 1 jobs clearly. Add timed beats for clips longer than a few seconds.",
      },
      {
        title: "Generate the continuous take",
        text: "Pick resolution and duration, then preview identity and motion before you iterate.",
      },
    ],
    useCasesTitle: "Use Cases",
    useCasesSub: "When identity, product look, or voice must match real assets.",
    useCases: [
      {
        icon: "user",
        title: "Character-consistent ads",
        text: "Lock a talent face and a product pack across a 15–30 second vertical story.",
      },
      {
        icon: "film",
        title: "Motion matching",
        text: "Borrow handheld energy or blocking from a short reference take in a new scene.",
      },
      {
        icon: "mic",
        title: "Voice-led clips",
        text: "Guide pacing and language with an audio reference while quoting key lines in the prompt.",
      },
      {
        icon: "layers",
        title: "Storyboard packs",
        text: "Feed several keyframes into one 20–45 second pass instead of stitching shorts later.",
      },
      {
        icon: "cart",
        title: "Product casting",
        text: "Keep label readability while the rest of the world restyles around the packshot.",
      },
      {
        icon: "spark",
        title: "Brand world builds",
        text: "Combine location plates and wardrobe refs for a cohesive episode opener.",
      },
    ],
    faqTitle: "Frequently asked questions",
    faqSub: "Limits, citation syntax, and when to pick reference over frames.",
    faq: [
      {
        q: "How many references can HappyWan take?",
        a: `Up to ${REFERENCE_LIMITS.total} assets: ${REFERENCE_LIMITS.images} images, ${REFERENCE_LIMITS.videos} videos, and ${REFERENCE_LIMITS.audio} audio clips, with audio/video reference duration capped around 45 seconds total.`,
      },
      {
        q: "How do I cite references in the prompt?",
        a: "Use Image 1, Image 2, Video 1, Audio 1 numbering by type in upload order. Assign each asset a clear job.",
      },
      {
        q: "Can I mix first-frame uploads with references?",
        a: "No. First/last-frame image-to-video and reference-to-video are separate task types. Choose one path per generation.",
      },
      {
        q: "When should I use reference mode instead of text only?",
        a: "When identity, product look, motion energy, or a voice performance must match real assets.",
      },
      {
        q: "Does reference to video still include native audio?",
        a: "Yes. Let HappyWan invent sound, guide it with Audio N, or turn audio off for a silent plate.",
      },
    ],
    ctaTitle: "Cast the materials. Direct the scene.",
    ctaSub: "Combine images, clips, and audio. Generate up to 45 seconds in one pass.",
    ctaHref: "/reference-to-video",
    ctaLabel: "Start with references",
  },

  edit: {
    slug: "/video-editor",
    mode: "edit",
    eyebrow: "HappyWan · Video Editor",
    title: "Video Editor",
    description:
      "Upload a source clip and describe the change. HappyWan can edit selected moments in place or extend from the ending while keeping the rest intact.",
    metaTitle: "HappyWan Video Editor: Edit & Extend Clips with Prompts",
    metaDescription:
      "Edit or extend HappyWan (and other) clips with prompt-driven changes. Keep dance, camera, and beat while swapping style, props, or continuing the take forward.",
    answer:
      "HappyWan video editing changes only the parts you name in the prompt while preserving the rest of the source clip. Extend mode continues from the ending with video input only. Describe the timestamp, element, and desired change clearly, plus an explicit keep-list.",
    whatTitle: "What is the Video Editor?",
    whatText:
      "AI video editing uses an existing clip and a written instruction to generate a revised version. Edit mode changes named moments or elements. Extend mode continues past the ending while matching subject and camera energy.",
    featuresTitle: "Key Features of Video Editor",
    featuresSub: "Local changes and forward extends without re-rolling the whole take.",
    features: [
      {
        title: "Edit from an existing clip",
        text: "Upload the video that anchors your edit. Point to a time range or element so HappyWan knows what is in scope.",
        media: media.rooftop,
      },
      {
        title: "Make the change explicit",
        text: "Name the prop, wardrobe, background, or style shift. Restate what must stay identical: dance, framing, beat, face.",
        media: media.car,
      },
      {
        title: "Extend the ending forward",
        text: "Describe the next few seconds of action and sound. Continuity holds when the next beat is concrete, not just longer.",
        media: media.lighthouse,
      },
    ],
    chartTitle: "Edit vs extend",
    chartRows: [
      { label: "Edit input", value: "Source video + prompt" },
      { label: "Edit focus", value: "Named time / element" },
      { label: "Extend", value: "Continue forward" },
      { label: "Ratio on edit", value: "Adaptive" },
      { label: "Best for", value: "Local fixes, not full rewrites" },
      { label: "Billing", value: "Per-second by resolution" },
    ],
    stepsTitle: "How to use Video Editor",
    stepsSub: "Upload the source, choose edit or extend, describe the change.",
    steps: [
      {
        title: "Upload the source clip",
        text: "Prefer a clean mp4 or mov under the site size limit. Extend requires video input.",
      },
      {
        title: "Choose Edit or Extend",
        text: "Edit: name what changes. Extend: write what happens after the current ending.",
      },
      {
        title: "Generate and compare",
        text: "Check untouched beats still match. Tighten the time window if the model drifted.",
      },
    ],
    useCasesTitle: "Use Cases",
    useCasesSub: "Fix one detail, restyle a locked performance, or buy a few more seconds.",
    useCases: [
      {
        icon: "pen",
        title: "Prop and wardrobe swaps",
        text: "Replace a cup, jacket, or background plate while keeping hands, face, and camera.",
      },
      {
        icon: "spark",
        title: "Style transfers",
        text: "Shift daylight to dusk or live-action to stylised on a performance you already like.",
      },
      {
        icon: "film",
        title: "Ending extends",
        text: "Add the next beat after a strong close without regenerating the whole chase.",
      },
      {
        icon: "ad",
        title: "Campaign variants",
        text: "Localise a hero take with alternate products while preserving choreography.",
      },
      {
        icon: "layers",
        title: "Continuity fixes",
        text: "Correct a single continuity miss between 4–7 s instead of discarding the render.",
      },
      {
        icon: "user",
        title: "Performance keepers",
        text: "Protect dance and lip sync while only the set dressing changes.",
      },
    ],
    faqTitle: "Frequently asked questions",
    faqSub: "Edit vs extend, prompt wording, and what sources work.",
    faq: [
      {
        q: "What is the difference between Edit and Extend?",
        a: "Edit changes content inside the existing timeline. Extend continues past the ending with new action while matching the source.",
      },
      {
        q: "Will editing rewrite my whole clip?",
        a: "It should not if you name the time range and freeze everything else. Broad prompts invite global restyling.",
      },
      {
        q: "Do I need a HappyWan-generated source?",
        a: "No. Any compatible video upload can be edited or extended within format and duration limits.",
      },
      {
        q: "How should I write an edit prompt?",
        a: "State mode, the timestamp or element, the change, and an explicit keep-list for motion, face, and audio.",
      },
      {
        q: "How are credits charged?",
        a: "Output follows HappyWan per-second rates by resolution. Failed jobs refund credits on this site.",
      },
    ],
    ctaTitle: "Keep the take. Change what matters.",
    ctaSub: "Upload a clip. Describe the edit or the next beat. Generate the revision.",
    ctaHref: "/video-editor",
    ctaLabel: "Open video editor",
  },
};

export function getToolSeo(mode: ToolSeoContent["mode"]) {
  return TOOL_SEO[mode];
}
