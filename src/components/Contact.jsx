import { ArrowUpRight, Linkedin, Mail, MessageCircle, Youtube } from 'lucide-react';
import { site } from '../data/site.js';

const channels = [
  {
    key: 'email',
    label: 'Email',
    icon: Mail,
    href: (v) => `mailto:${v}`,
    display: (v) => v,
  },
  {
    key: 'whatsapp',
    label: 'WhatsApp',
    icon: MessageCircle,
    href: (v) => `https://wa.me/${v.replace(/\D/g, '')}`,
    display: (v) => v,
  },
  {
    key: 'linkedin',
    label: 'LinkedIn',
    icon: Linkedin,
    href: (v) => v,
    display: (v) => v.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''),
  },
  {
    key: 'youtube',
    label: 'YouTube',
    icon: Youtube,
    href: (v) => v,
    display: (v) => v.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''),
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/10 px-5 py-28 sm:px-8 lg:px-12 lg:py-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_60%_at_15%_100%,rgba(169,184,255,0.09),transparent_70%)]"
      />
      <div className="relative mx-auto max-w-[1400px]">
        <h2 className="max-w-5xl font-display text-[clamp(2.75rem,8vw,7.5rem)] font-semibold leading-[0.95] tracking-[-0.04em]">
          Have a Project in Mind?
        </h2>
        <p className="mt-8 text-xl text-paper/65 sm:text-2xl">
          Let&rsquo;s create something worth watching.
        </p>

        <ul className="mt-16 max-w-3xl border-t border-white/10 lg:mt-24">
          {channels.map(({ key, label, icon: Icon, href, display }) => {
            const value = site.contact[key];
            const inner = (
              <>
                <span className="flex items-center gap-4">
                  <Icon size={22} strokeWidth={1.6} className="text-paper/70" />
                  <span className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                    {label}
                  </span>
                </span>
                {value ? (
                  <span className="flex min-w-0 items-center gap-3 text-paper/65 transition-colors group-hover:text-paper">
                    <span className="truncate">{display(value)}</span>
                    <ArrowUpRight
                      size={20}
                      className="shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                ) : (
                  <span className="text-mute">Coming soon</span>
                )}
              </>
            );

            return (
              <li key={key} className="border-b border-white/10">
                {value ? (
                  <a
                    href={href(value)}
                    target={key === 'email' ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-6 py-6 transition-colors hover:bg-white/[0.03]"
                  >
                    {inner}
                  </a>
                ) : (
                  <div className="flex items-center justify-between gap-6 py-6 opacity-80">
                    {inner}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
