import { site } from '../data/site.js';
import SectionHeading from './SectionHeading.jsx';

export default function Skills() {
  return (
    <section id="skills" className="border-t border-white/10 px-5 py-28 sm:px-8 lg:px-12 lg:py-40">
      <div className="mx-auto max-w-[1400px]">
        <SectionHeading title="Skills & Software" />
        <div className="mt-16 grid gap-14 md:grid-cols-3 lg:mt-24 lg:gap-12">
          {site.skillGroups.map((g) => (
            <div key={g.title}>
              <h3 className="font-display text-2xl font-semibold tracking-tight">{g.title}</h3>
              <ul className="mt-6 border-t border-white/10">
                {g.items.map((item) => (
                  <li key={item} className="border-b border-white/10 py-4 text-lg text-paper/75">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
