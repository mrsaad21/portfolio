import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { categories, projects } from '../data/projects.js';
import SectionHeading from './SectionHeading.jsx';
import ProjectCard from './ProjectCard.jsx';

const ALL = 'All';

export default function Work({ onOpen }) {
  const [active, setActive] = useState(ALL);

  const visible = useMemo(
    () => (active === ALL ? projects : projects.filter((p) => p.category === active)),
    [active]
  );

  const filters = [ALL, ...categories];

  return (
    <section id="work" className="relative px-5 py-28 sm:px-8 lg:px-12 lg:py-40">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading title="Selected Work" />
          <div
            role="group"
            aria-label="Filter projects by category"
            className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0 lg:max-w-xl lg:justify-end"
          >
            {filters.map((f) => {
              const isActive = f === active;
              return (
                <button
                  key={f}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActive(f)}
                  className={`relative shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm transition-colors duration-300 ${
                    isActive ? 'text-ink' : 'text-paper/65 hover:text-paper'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="work-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                      className="absolute inset-0 rounded-full bg-paper"
                    />
                  )}
                  {!isActive && (
                    <span className="absolute inset-0 rounded-full border border-white/15" />
                  )}
                  <span className="relative">{f}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-14 lg:mt-20">
          {visible.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-1 items-start gap-x-6 gap-y-16 min-[560px]:grid-cols-2 lg:grid-cols-3 lg:gap-x-8"
            >
              <AnimatePresence mode="popLayout" initial={false}>
                {visible.map((project, i) => (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="mx-auto w-full max-w-[380px] min-[560px]:max-w-none lg:[&:nth-child(3n+2)]:mt-16"
                  >
                    <ProjectCard project={project} onOpen={() => onOpen(visible, i)} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="grid place-items-center rounded-2xl border border-dashed border-white/15 px-6 py-24 text-center">
              <p className="font-display text-3xl font-semibold tracking-tight">{active}</p>
              <p className="mt-3 max-w-sm text-paper/60">
                Nothing here yet. New edits for this category are on the way.
              </p>
              <button
                type="button"
                onClick={() => setActive(ALL)}
                className="mt-8 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold transition-colors hover:border-paper hover:bg-white/5"
              >
                See all work
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
