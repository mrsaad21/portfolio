import { motion, useReducedMotion } from 'framer-motion';
import { site } from '../data/site.js';
import SectionHeading from './SectionHeading.jsx';

// The four steps are laid out like clips on a timeline and "play in" when scrolled to.
export default function Workflow() {
  const reduce = useReducedMotion();

  return (
    <section id="process" className="border-t border-white/10 px-5 py-28 sm:px-8 lg:px-12 lg:py-40">
      <div className="mx-auto max-w-[1400px]">
        <SectionHeading title="My Workflow" />

        <ol className="mt-16 grid gap-12 sm:grid-cols-2 lg:mt-24 lg:grid-cols-4 lg:gap-8">
          {site.workflow.map((step, i) => (
            <li key={step.title}>
              <div className="h-2 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={reduce ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 1 }}
                  transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: i * 0.18 }}
                  className="h-full origin-left rounded-full bg-paper"
                />
              </div>
              <p className="mt-6 font-display text-5xl font-semibold tabular-nums tracking-tight text-paper/30">
                {i + 1}
              </p>
              <h3 className="mt-4 font-display text-2xl font-semibold leading-tight tracking-tight">
                {step.title}
              </h3>
              <p className="mt-3 max-w-xs text-[15px] leading-relaxed text-paper/60">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
