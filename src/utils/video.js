// Works out how a video URL should be played: local file, YouTube, or Vimeo.
export function parseVideo(url) {
  if (!url) return { type: 'none' };

  const yt = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/
  );
  if (yt) {
    return {
      type: 'youtube',
      src: `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&rel=0&modestbranding=1&playsinline=1`,
    };
  }

  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeo) {
    return {
      type: 'vimeo',
      src: `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1&title=0&byline=0&portrait=0`,
    };
  }

  return { type: 'file', src: url };
}

// '9/16' -> { ratio: 0.5625, vertical: true }
export function parseAspect(aspect = '9/16') {
  const [w, h] = aspect.split('/').map(Number);
  const ratio = w && h ? w / h : 9 / 16;
  return { ratio, vertical: ratio < 1, css: `${w || 9} / ${h || 16}` };
}
