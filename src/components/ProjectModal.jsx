import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import VideoPlayer from './VideoPlayer.jsx';
import { parseAspect } from '../utils/video.js';

export default function ProjectModal({ list, index, onClose, onChange }) {
  const project = list[index];
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const { vertical, css } = parseAspect(project.aspect);
  const hasMany = list.length > 1;

  // Lock page scroll, focus the dialog, and restore focus on close.
  useEffect(() => {
    const previous = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      previous?.focus?.();
    };
  }, []);

  // Keyboard: Esc closes, arrows change project, Tab stays inside the dialog.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (hasMany && e.key === 'ArrowRight') onChange((index + 1) % list.length);
      if (hasMany && e.key === 'ArrowLeft') onChange((index - 1 + list.length) % list.length);
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll(
          'button, a[href], [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, list.length, hasMany, onClose, onChange]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-black/90 backdrop-blur-md md:items-center md:p-8"
      onClick={onClose}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Close video"
        className="fixed right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/10 backdrop-blur transition-colors hover:bg-white/20 md:right-8 md:top-8"
      >
        <X size={20} />
      </button>

      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className={`flex w-full flex-col md:items-center md:gap-12 ${
          vertical ? 'max-w-5xl md:flex-row' : 'max-w-5xl'
        }`}
      >
        <div
          key={project.id}
          style={{ aspectRatio: css }}
          className={`relative mx-auto shrink-0 overflow-hidden bg-black md:rounded-2xl ${
            vertical
              ? 'h-[min(72svh,760px)] md:h-[min(86svh,880px)]'
              : 'w-full md:w-full'
          }`}
        >
          <VideoPlayer project={project} />
        </div>

        <div className={`px-6 py-8 md:p-0 ${vertical ? 'md:flex-1' : 'md:w-full'}`}>
          <p className="text-sm text-mute">{project.category}</p>
          <h3 className="mt-2 font-display text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
            {project.title}
          </h3>
          <p className="mt-5 max-w-md text-base leading-relaxed text-paper/70">
            {project.description}
          </p>

          {project.contribution && (
            <div className="mt-6 max-w-md">
              <p className="text-sm text-mute">My contribution</p>
              <p className="mt-1.5 text-base leading-relaxed text-paper/70">{project.contribution}</p>
            </div>
          )}
          {project.tools?.length > 0 && (
            <div className="mt-6 max-w-md">
              <p className="text-sm text-mute">Tools</p>
              <p className="mt-1.5 text-base text-paper/70">{project.tools.join(', ')}</p>
            </div>
          )}

          {project.details?.length > 0 && (
            <dl className="mt-8 max-w-md divide-y divide-white/10 border-y border-white/10">
              {project.details.map((d) => (
                <div key={d.label} className="flex justify-between gap-6 py-3 text-sm">
                  <dt className="text-mute">{d.label}</dt>
                  <dd className="text-right">{d.value}</dd>
                </div>
              ))}
            </dl>
          )}

          {hasMany && (
            <div className="mt-8 flex items-center gap-4">
              <button
                type="button"
                aria-label="Previous project"
                onClick={() => onChange((index - 1 + list.length) % list.length)}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/20 transition-colors hover:border-paper hover:bg-white/5"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                aria-label="Next project"
                onClick={() => onChange((index + 1) % list.length)}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/20 transition-colors hover:border-paper hover:bg-white/5"
              >
                <ChevronRight size={20} />
              </button>
              <span className="text-sm tabular-nums text-mute">
                {index + 1} / {list.length}
              </span>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
