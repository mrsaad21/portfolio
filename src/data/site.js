// Central site content. Edit text, contact details and the showreel here.

export const site = {
  name: 'Saad',
  title: 'Video Editor & Creative Content Designer',
  location: 'Faisalabad, Pakistan',

  hero: {
    headline: ['Turning Ideas Into', 'Engaging Visual', 'Content.'],
    text: "I'm a video editor and creative content designer specializing in social media videos, promotional content, brand visuals and digital storytelling.",
  },

  // Showreel: a local file in /public/videos or a YouTube / Vimeo link.
  showreel: {
    video: '/videos/showreel.mp4',
    thumbnail: '/thumbnails/showreel.jpg',
    aspect: '16/9', // use '9/16' for a vertical showreel
    title: 'Showreel',
    description:
      'A showreel of my editing work, covering text in background, masking, sky replacement, color change, and sound design.',
    details: [
      { label: 'Format', value: 'Landscape 16:9' },
      { label: 'Duration', value: '0:42' },
    ],
  },

  about: {
    heading: 'A video editor who also understands content.',
    paragraphs: [
      "I'm Saad, a video editor and creative content designer based in Faisalabad, Pakistan. I studied Information Technology, and I've worked in digital marketing and social media management, planning, designing and publishing content.",
      "Today most of my work is video: promotional videos, social media reels, and corporate and webinar content. I also design the graphics around them, like posters, social posts and campaign creatives. Because I've managed social media myself, I think about where a video will be posted and what it needs to do there.",
      'I like work where a clear idea and careful detail make the content feel finished.',
    ],
    facts: [
      { label: 'Based in', value: 'Faisalabad, Pakistan' },
      { label: 'Background', value: 'Information Technology' },
      { label: 'Focus', value: 'Video editing, graphic design, social media content' },
      { label: 'Also', value: 'Social media management, digital marketing, content planning' },
    ],
  },

  skillGroups: [
    {
      title: 'Creative Skills',
      items: ['Video Editing', 'Graphic Design', 'Social Media Content Creation', 'Promotional Video Production', 'Content Planning'],
    },
    {
      title: 'Digital Skills',
      items: ['Social Media Management', 'Digital Marketing', 'Content Publishing', 'Microsoft Office'],
    },
    {
      title: 'Software',
      items: ['CapCut', 'DaVinci Resolve', 'Canva', 'Adobe Photoshop (basic)'],
    },
  ],

  workflow: [
    {
      title: 'Understanding the Concept',
      text: 'I start with the goal, the audience, and the message, so every edit has a clear purpose.',
    },
    {
      title: 'Planning & Visual Direction',
      text: 'Pacing, type, colour, and sound direction are decided before the first cut.',
    },
    {
      title: 'Editing & Refinement',
      text: 'Cuts, motion graphics, text, and audio come together, then get tightened until they feel right.',
    },
    {
      title: 'Final Delivery',
      text: 'Exported in the right format and quality for the platform, ready to publish.',
    },
  ],

  // Leave a value empty ('') to show "Coming soon". Fill it in and it becomes a link.
  contact: {
    email: 'saadmajid296@gmail.com',
    whatsapp: '+92 321 7603133',
    linkedin: 'https://www.linkedin.com/in/saad-majid-b63560258/',
    youtube: 'https://www.youtube.com/@Mr_Blaxck',
  },
};
