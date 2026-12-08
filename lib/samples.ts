export type SampleClip = {
  id: string;
  src: string;
  title: string;
  prompt: string;
  duration: string;
  credit: string;
};

/** AI-generated demo plates (CC BY 4.0, credit AInVFX). */
export const SAMPLE_CLIPS: SampleClip[] = [
  {
    id: "car",
    src: "/samples/1280p_car.mp4",
    title: "Coastal Drive",
    prompt: "A sleek car drifts along a sunlit coastal road with cinematic camera follow.",
    duration: "5s",
    credit: "AInVFX",
  },
  {
    id: "packshot",
    src: "/samples/1280p_packshot.mp4",
    title: "Product Packshot",
    prompt: "Studio packshot with subtle orbit and soft specular highlights.",
    duration: "5s",
    credit: "AInVFX",
  },
  {
    id: "truck",
    src: "/samples/1280p_truck.mp4",
    title: "Utility Truck",
    prompt: "A rugged truck moves through dust and golden light.",
    duration: "5s",
    credit: "AInVFX",
  },
  {
    id: "lighthouse",
    src: "/samples/lighthouse.mp4",
    title: "Lighthouse Sweep",
    prompt: "Waves crash below a lighthouse as the beam cuts through fog.",
    duration: "5s",
    credit: "AInVFX",
  },
  {
    id: "rooftop",
    src: "/samples/rooftop.mp4",
    title: "Rooftop Dusk",
    prompt: "City rooftop at dusk with slow push-in and warm sky glow.",
    duration: "5s",
    credit: "AInVFX",
  },
  {
    id: "tea",
    src: "/samples/tea.mp4",
    title: "Tea Steam",
    prompt: "Close-up of tea pouring with rising steam and soft daylight.",
    duration: "5s",
    credit: "AInVFX",
  },
  {
    id: "spaceship",
    src: "/samples/spaceship.mp4",
    title: "Orbital Craft",
    prompt: "Spaceship glides past a planet with gentle camera orbit.",
    duration: "5s",
    credit: "AInVFX",
  },
  {
    id: "umbrella",
    src: "/samples/umbrella.mp4",
    title: "Rain Umbrella",
    prompt: "Rainy street scene with an umbrella and reflective pavement.",
    duration: "5s",
    credit: "AInVFX",
  },
  {
    id: "horse",
    src: "/samples/horse.mp4",
    title: "Field Gallop",
    prompt: "A horse runs through open grassland under dramatic clouds.",
    duration: "5s",
    credit: "AInVFX",
  },
];

export const HERO_BACKGROUND_SRC = SAMPLE_CLIPS[0].src;
export const HERO_FEATURED = SAMPLE_CLIPS.slice(0, 3);

export const SAMPLE_CREDIT =
  "Demo clips are AI-generated plates by AInVFX (CC BY 4.0).";
