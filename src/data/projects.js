// ─────────────────────────────────────────────────────────────
//  PORTFOLIO DATA  –  add, remove, or replace videos here.
//  No component changes needed.
//
//  Each project:
//    id           unique slug
//    title        project title
//    category     must match one entry in `categories`
//    tags         optional short labels (e.g. 'Social media reel')
//    contribution what you did on the project
//    tools        optional, e.g. ['CapCut', 'DaVinci Resolve'] (hidden when empty)
//    placeholder  true = shows a 'Placeholder' card until you add real work
//    description  one or two sentences
//    thumbnail    image shown before playback (e.g. '/thumbnails/x.jpg')
//    video        local MP4 ('/videos/x.mp4') OR a YouTube / Vimeo URL
//    preview      optional short muted loop for hover ('/previews/x.mp4')
//    aspect       optional, defaults to '9/16'. Use '16/9' for landscape videos
//    featured     optional, featured projects appear in the hero
//    details      optional list of { label, value } shown in the player
//
//  Files live in /public: videos/, thumbnails/, previews/
// ─────────────────────────────────────────────────────────────

export const categories = ['Video Editing', 'Graphic Design', 'Social Media & Digital Content'];

// Helper for local videos: expects /videos, /thumbnails and /previews files named after the slug.
const video = (slug, duration, rest) => ({
  id: slug,
  thumbnail: `/thumbnails/${slug}.jpg`,
  video: `/videos/${slug}.mp4`,
  preview: `/previews/${slug}.mp4`,
  category: 'Video Editing',
  details: [{ label: 'Format', value: 'Vertical 9:16' }, { label: 'Duration', value: duration }],
  ...rest,
});

export const projects = [
  video('corzella-app-dev', '0:26', {
    title: 'Corzella App Development Ad',
    tags: ['Promotional video', 'Motion graphics'],
    description: 'A vertical ad for an app development studio, built around phone mockups and short, punchy headlines.',
    contribution: 'Designed and animated the full video from the brand logo and app screenshots, including the text animation, transitions and colour treatment.',
    featured: true,
  }),
  video('fabrica-curtains', '0:22', {
    title: 'Fabrica Curtain Showcase',
    tags: ['Product showcase', 'Promotional video'],
    description: 'A short product video showing curtain fabrics, tiebacks and embroidery detail.',
    contribution: 'Edited the footage into a quick sequence of close-ups and added the cloth transition.',
    featured: true,
  }),
  video('crispelle-reel', '0:08', {
    title: 'Crispelle Bakery Reel',
    tags: ['Social media reel'],
    description: 'A short trend-style reel for a bakery, with desserts appearing on a phone screen and a sparkle logo ending.',
    contribution: "Recreated the trending format with the brand's own dessert photos and finished it with the logo animation.",
    featured: true,
  }),
  video('true-north-motion', '0:22', {
    title: 'True North Travel Promo',
    tags: ['Promotional video', 'Motion graphics'],
    description: 'An animated promo for a travel agency, with destinations such as Naran and Skardu, a trip search screen and the logo.',
    contribution: "Rebuilt the motion graphics concept with new text, destinations and the brand's green colour palette.",
  }),
  video('true-north-ugc', '0:34', {
    title: 'True North Talking-Head Promo',
    tags: ['Promotional video', 'Brand awareness'],
    description: 'A presenter-led promo for a travel agency, ending with a contact call to action.',
    contribution: 'Edited the talking-head footage with animated captions, stickers and travel cutaways to keep the pace up.',
  }),
  video('arimont-developments', '0:37', {
    title: 'Arimont Developments Feature',
    tags: ['Corporate content', 'Brand awareness'],
    description: 'A talking-head video for a real estate developer, shot on site in a new neighbourhood.',
    contribution: 'Edited the footage with on-screen titles, word-by-word captions and a branded end card.',
  }),
  video('al-rahman-wood-flooring', '0:27', {
    title: 'Al Rahman Wood Flooring Series',
    tags: ['Product showcase', 'Promotional video'],
    description: 'A reel for a fabrics and interiors brand presenting a semi gloss wood flooring series.',
    contribution: 'Edited the product shots, specification callouts and room scenes into one reel, with animated text and the brand logo.',
  }),
  video('al-rahman-wall-panels', '0:25', {
    title: 'Al Rahman Wall Panel Collection',
    tags: ['Product showcase', 'Promotional video'],
    description: 'A reel introducing a wall panel collection, shown in styled interior scenes.',
    contribution: 'Edited the product footage with animated headlines and a size callout, ending on the brand logo.',
  }),
  video('cheesion-demo', '0:21', {
    title: 'Cheesion Food Reel',
    tags: ['Social media reel'],
    description: 'A short food reel for a pizza, burger and sandwich brand.',
    contribution: 'Edited the phone-to-plate reveal and close-up food shots, and animated the logo ending.',
  }),

  // Placeholders: replace each with real work (delete `placeholder: true` and add thumbnail/video).
  { id: 'ph-poster', placeholder: true, category: 'Graphic Design', title: 'Promotional Poster', description: 'Poster and marketing creative work will be added here.' },
  { id: 'ph-social-graphic', placeholder: true, category: 'Graphic Design', title: 'Social Media Graphic', description: 'Social media graphics and branding materials will be added here.' },
  { id: 'ph-campaign', placeholder: true, category: 'Social Media & Digital Content', title: 'Campaign Creative', description: 'Campaign creatives and social content examples will be added here.' },
  { id: 'ph-content-mgmt', placeholder: true, category: 'Social Media & Digital Content', title: 'Content Management Example', description: 'Content planning and publishing examples will be added here.' },
];
