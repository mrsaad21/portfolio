import { asset } from '../utils/assets.js';
import { parseVideo } from '../utils/video.js';

// Plays local MP4s with the HTML5 player, and YouTube / Vimeo links as embeds.
export default function VideoPlayer({ project }) {
  const video = parseVideo(project.video);

  if (video.type === 'youtube' || video.type === 'vimeo') {
    return (
      <iframe
        src={video.src}
        title={project.title}
        allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
        allowFullScreen
        className="h-full w-full border-0 bg-black"
      />
    );
  }

  if (video.type === 'file') {
    return (
      <video
        key={video.src}
        src={asset(video.src)}
        poster={project.thumbnail ? asset(project.thumbnail) : undefined}
        controls
        autoPlay
        playsInline
        preload="metadata"
        className="h-full w-full bg-black object-contain"
      >
        Your browser does not support HTML5 video.
      </video>
    );
  }

  return (
    <div className="grid h-full w-full place-items-center bg-white/5 text-sm text-paper/50">
      Video coming soon
    </div>
  );
}
