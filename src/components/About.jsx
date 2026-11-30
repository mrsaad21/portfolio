import { motion, useReducedMotion } from 'framer-motion';
import { site } from '../data/site.js';
import SectionHeading from './SectionHeading.jsx';

export default function About() {
  const reduce = useReducedMotion();
  const { about } = site;

  return (
    <section id="about" className="border-t border-white/10 px-5 py-28 sm:px-8 lg:px-12 lg:py-40">
      <div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-12">
        <SectionHeading title={about.heading} className="lg:col-span-7" />

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 lg:pt-4"
        >
          <div className="space-y-6 text-lg leading-relaxed text-paper/70">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <dl className="mt-12 divide-y divide-white/10 border-y border-white/10">
            {about.facts.map((f) => (
              <div key={f.label} className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr] sm:gap-6">
                <dt className="text-sm text-mute">{f.label}</dt>
                <dd className="text-[15px] leading-relaxed">{f.value}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  );
}
