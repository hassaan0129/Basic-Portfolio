// ============================================
// PROJECTS DATA
// Edit this file to add/update your work.
// ============================================
// For each project:
//   id:        unique slug (used in URL ?id=xxx)
//   title:     displayed on project page
//   category:  "ai-ugc" | "vsl" | "motion"
//   catLabel:  display label for category
//   meta:      short descriptor shown under title
//   thumb:     path to thumbnail image (relative to root)
//   embed:     your Vimeo embed iframe HTML as a string
//              Get this from: Vimeo → Share → Embed
// ============================================

const PROJECTS = [
  {
    id: "ugc-1",
    title: "Skincare Brand",
    category: "ai-ugc",
    catLabel: "AI UGC Ad",
    meta: "AI UGC Ad · Hook Restructure · Meta Feed",
    thumb: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80",
    embed: `<iframe src="https://player.vimeo.com/video/YOUR_VIDEO_ID_HERE?autoplay=1&title=0&byline=0&portrait=0" style="width:100%;aspect-ratio:16/9;border:none;" allow="autoplay; fullscreen" allowfullscreen></iframe>`
  },
  {
    id: "ugc-2",
    title: "Supplement Brand",
    category: "ai-ugc",
    catLabel: "AI UGC Ad",
    meta: "AI UGC Ad · CTA Structure · TikTok & Meta",
    thumb: "https://images.unsplash.com/photo-1526045612212-70caf35c14df?w=800&q=80",
    embed: `<iframe src="https://player.vimeo.com/video/YOUR_VIDEO_ID_HERE?autoplay=1&title=0&byline=0&portrait=0" style="width:100%;aspect-ratio:16/9;border:none;" allow="autoplay; fullscreen" allowfullscreen></iframe>`
  },
  {
    id: "vsl-1",
    title: "Funnel VSL",
    category: "vsl",
    catLabel: "VSL",
    meta: "VSL Edit · Pacing & Narrative Arc · Sales Funnel",
    thumb: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800&q=80",
    embed: `<iframe src="https://player.vimeo.com/video/YOUR_VIDEO_ID_HERE?autoplay=1&title=0&byline=0&portrait=0" style="width:100%;aspect-ratio:16/9;border:none;" allow="autoplay; fullscreen" allowfullscreen></iframe>`
  },
  {
    id: "vsl-2",
    title: "Course Launch VSL",
    category: "vsl",
    catLabel: "VSL",
    meta: "VSL Edit · Full Edit · Course Creator",
    thumb: "https://images.unsplash.com/photo-1536240478700-b869ad10e2c4?w=800&q=80",
    embed: `<iframe src="https://player.vimeo.com/video/YOUR_VIDEO_ID_HERE?autoplay=1&title=0&byline=0&portrait=0" style="width:100%;aspect-ratio:16/9;border:none;" allow="autoplay; fullscreen" allowfullscreen></iframe>`
  },
  {
    id: "motion-1",
    title: "Product Ad",
    category: "motion",
    catLabel: "Motion Graphics",
    meta: "Motion Graphics · Kinetic Typography · After Effects",
    thumb: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&q=80",
    embed: `<iframe src="https://player.vimeo.com/video/YOUR_VIDEO_ID_HERE?autoplay=1&title=0&byline=0&portrait=0" style="width:100%;aspect-ratio:16/9;border:none;" allow="autoplay; fullscreen" allowfullscreen></iframe>`
  },
  {
    id: "motion-2",
    title: "Brand Intro",
    category: "motion",
    catLabel: "Motion Graphics",
    meta: "Motion Graphics · Brand Intro · After Effects",
    thumb: "https://images.unsplash.com/photo-1574717024553-21b5f1a31b5c?w=800&q=80",
    embed: `<iframe src="https://player.vimeo.com/video/YOUR_VIDEO_ID_HERE?autoplay=1&title=0&byline=0&portrait=0" style="width:100%;aspect-ratio:16/9;border:none;" allow="autoplay; fullscreen" allowfullscreen></iframe>`
  }
];
