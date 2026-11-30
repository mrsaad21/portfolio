# Saad | Video Editor Portfolio

React + Vite + Tailwind CSS + Framer Motion + Lucide.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
npm run preview    # preview the production build
```

## Where things live

```
public/
  videos/        full MP4s (720x1280, web-optimized)
  thumbnails/    poster images
  previews/      short muted loops used on hover
src/
  data/projects.js   <- add / remove / replace portfolio videos here
  data/site.js       <- text, skills, workflow, showreel, contact details
  components/        Hero, Work, ProjectCard, ProjectModal, About, Skills, Workflow, Contact...
```

## Add a project

Add an entry to `src/data/projects.js`:

```js
{
  id: 'my-new-edit',
  title: 'My New Edit',
  category: 'Cinematic Edits',        // must match a name in `categories`
  description: 'One or two sentences.',
  thumbnail: '/thumbnails/my-new-edit.jpg',
  video: '/videos/my-new-edit.mp4',   // or a YouTube / Vimeo URL
  preview: '/previews/my-new-edit.mp4', // optional hover loop
  aspect: '16/9',                     // optional, default is 9/16
  featured: false,                    // true = shown in the hero
}
```

To remove one, delete its entry. To replace a video, overwrite the file or change the path.

## Make a hover preview and thumbnail with ffmpeg

```bash
ffmpeg -i input.mp4 -vf scale=720:1280 -c:v libx264 -crf 25 -movflags +faststart public/videos/name.mp4
ffmpeg -ss 3 -i input.mp4 -frames:v 1 -vf scale=720:1280 -q:v 3 public/thumbnails/name.jpg
ffmpeg -t 4 -i input.mp4 -an -vf scale=360:640 -c:v libx264 -crf 28 -movflags +faststart public/previews/name.mp4
```

## Showreel and contact details

In `src/data/site.js`, set `showreel.video` (local file or YouTube/Vimeo link) and fill in the
`contact` fields (email, WhatsApp, LinkedIn, YouTube). Empty fields show "Coming soon" and turn into links as soon as you add a value.
