import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { Play } from 'lucide-react';
import { asset } from '../utils/assets.js';
import { parseAspect } from '../utils/video.js';
import { useCanHover } from '../hooks/useMediaQuery.js';

function Placeholder({ project }) {
  return (
    <article>
      <div
        style={{ aspectRatio: project.aspect || '4 / 5' }}
        className="grid place-items-center rounded-2xl border border-dashed border-white/20 bg-white/[0.02] p-6 text-center"
      >
        <div>
          <span className="rounded-full border border-white/20 px-3 py-1 text-xs text-mute">Placeholder</span>
          <p className="mt-5 text-sm text-mute">Replace with your own work</p>
        </div>
      </div>
      <div className="mt-5 px-1">
        <p className="text-sm text-mute">{project.category}</p>
        <h3 className="mt-1.5 font-display text-2xl font-semibold leading-tight tracking-tight">{project.title}</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-paper/60">{project.description}</p>
      </div>
    </article>
  );
}

export default function ProjectCard({ project, onOpen }) {
  if (project.placeholder) return <Placeholder project={project} />;
  const cardRef = useRef(null);
  const videoRef = useRef(null);
  const canHover = useCanHover();
  const reduce = useReducedMotion();
  const inView = useInView(cardRef, { amount: 0.75 });
  const [hovered, setHovered] = useState(false);
  const [ready, setReady] = useState(false);

  const duration = project.details?.find((d) => d.label === 'Duration')?.value;
  const aspect = parseAspect(project.aspect).css;

  // Desktop: play preview on hover. Touch devices: play when the card is centred.
  const playing = Boolean(project.preview) && !reduce && (canHover ? hovered : inView);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (playing) {
      v.play().catch(() => {});
    } else {
      v.pause();
      v.currentTime = 0;
      setReady(false);
    }
  }, [playing]);

  return (
    <article ref={cardRef} className="group">
      <button
        type="button"
        onClick={onOpen}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        aria-label={`Play ${project.title}`}
        style={{ aspectRatio: aspect }}
        className="relative block w-full overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/10"
      >
        <img
          src={asset(project.thumbnail)}
          alt={`${project.title} thumbnail`}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
        />
        {project.preview && (
          <video
            ref={videoRef}
            src={asset(project.preview)}
            muted
            loop
            playsInline
            preload="none"
            onPlaying={() => setReady(true)}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
              playing && ready ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 opacity-80 transition-opacity duration-500 group-hover:opacity-50" />

        {duration && (
          <span className="absolute right-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-xs font-medium tabular-nums backdrop-blur-sm">
            {duration}
          </span>
        )}

        <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-paper py-2 pl-2.5 pr-4 text-xs font-semibold text-ink transition-transform duration-300 group-hover:scale-105">
          <Play size={13} fill="currentColor" />
          Watch
        </span>
      </button>

      <div className="mt-5 px-1">
        <p className="text-sm text-mute">{project.category}</p>
        <h3 className="mt-1.5 font-display text-2xl font-semibold leading-tight tracking-tight">
          {project.title}
        </h3>
        <p className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-paper/60">
          {project.description}
        </p>
        {project.tags?.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <li key={t} className="rounded-full border border-white/15 px-3 py-1 text-xs text-paper/65">{t}</li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
