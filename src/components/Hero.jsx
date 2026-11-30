import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Play } from 'lucide-react';
import { site } from '../data/site.js';
import { asset } from '../utils/assets.js';

const ease = [0.22, 1, 0.36, 1];

function HeroClip({ project, onOpen, className = '' }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (reduce) v.pause();
    else v.play().catch(() => {});
  }, [reduce]);

  return (
    <button
      type="button"
      onClick={() => onOpen(project)}
      aria-label={`Play ${project.title}`}
      className={`group relative block aspect-[9/16] overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/10 ${className}`}
    >
      {project.preview ? (
        <video
          ref={ref}
          src={asset(project.preview)}
          poster={asset(project.thumbnail)}
          muted
          loop
          playsInline
          autoPlay={!reduce}
          preload="metadata"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      ) : (
        <img
          src={asset(project.thumbnail)}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
      <span className="absolute inset-x-3 bottom-3 flex items-center gap-2 text-left text-xs font-medium text-paper">
        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-paper text-ink transition-transform duration-300 group-hover:scale-110">
          <Play size={12} fill="currentColor" />
        </span>
        <span className="line-clamp-2 leading-tight">{project.title}</span>
      </span>
    </button>
  );
}

export default function Hero({ featured, onOpen }) {
  const reduce = useReducedMotion();

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-24 pt-28 lg:pb-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_55%_at_82%_25%,rgba(169,184,255,0.10),transparent_70%)]"
      />

      <div className="relative mx-auto grid w-full max-w-[1400px] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:px-12">
        <div className="lg:col-span-7">
          <h1 className="font-display text-[clamp(2.75rem,7vw,7rem)] font-semibold leading-[0.95] tracking-[-0.04em]">
            {site.hero.headline.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.08em]">
                <motion.span
                  className="block"
                  initial={reduce ? false : { y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, ease, delay: 0.15 + i * 0.12 }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.75 }}
            className="mt-8 max-w-xl text-lg leading-relaxed text-paper/65 sm:text-xl"
          >
            {site.hero.text}
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.9 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#work"
              className="inline-flex items-center rounded-full bg-paper px-7 py-4 text-sm font-semibold text-ink transition-transform duration-300 hover:scale-[1.03]"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-full border border-white/20 px-7 py-4 text-sm font-semibold text-paper transition-colors duration-300 hover:border-paper hover:bg-white/5"
            >
              Contact Me
            </a>
          </motion.div>
        </div>

        {featured.length > 0 && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease, delay: 0.5 }}
            className="mx-auto flex w-full max-w-[460px] items-start gap-3 sm:gap-4 lg:col-span-5 lg:max-w-none"
          >
            {featured.map((p, i) => (
              <HeroClip
                key={p.id}
                project={p}
                onOpen={onOpen}
                className={`w-1/3 ${i === 0 ? 'mt-10 sm:mt-14' : i === 1 ? '' : 'mt-16 sm:mt-24'}`}
              />
            ))}
          </motion.div>
        )}
      </div>

    </section>
  );
}
