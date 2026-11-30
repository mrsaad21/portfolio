import { Play } from 'lucide-react';
import { site } from '../data/site.js';
import { asset } from '../utils/assets.js';
import { parseAspect } from '../utils/video.js';

// Large showreel poster. Clicking it opens the video in the player.
export default function Showreel({ onPlay }) {
  const { showreel } = site;
  const duration = showreel.details?.find((d) => d.label === 'Duration')?.value;

  return (
    <section id="showreel" className="px-5 pb-8 pt-4 sm:px-8 lg:px-12 lg:pb-16">
      <div className="mx-auto max-w-[1400px]">
        <button
          type="button"
          onClick={onPlay}
          aria-label="Play showreel"
          style={{ aspectRatio: parseAspect(showreel.aspect).css }}
          className="group relative block w-full overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/10"
        >
          {showreel.thumbnail && (
            <img
              src={asset(showreel.thumbnail)}
              alt="Showreel thumbnail"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
            />
          )}
          <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/20" />

          <span className="absolute inset-0 grid place-items-center">
            <span className="grid h-20 w-20 place-items-center rounded-full bg-paper text-ink transition-transform duration-300 group-hover:scale-110 sm:h-24 sm:w-24">
              <Play size={30} fill="currentColor" className="ml-1" />
            </span>
          </span>

          <span className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 text-left sm:inset-x-8 sm:bottom-8">
            <span className="font-display text-3xl font-semibold tracking-tight sm:text-5xl">
              {showreel.title}
            </span>
            {duration && <span className="text-sm tabular-nums text-paper/80">{duration}</span>}
          </span>
        </button>
      </div>
    </section>
  );
}
