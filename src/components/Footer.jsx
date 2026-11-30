import { site } from '../data/site.js';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 py-10 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-4 text-sm text-mute sm:flex-row sm:items-center sm:justify-between">
        <p>
          &copy; {new Date().getFullYear()} {site.name}. {site.title}, {site.location}.
        </p>
        <a href="#top" className="transition-colors hover:text-paper">
          Back to top
        </a>
      </div>
    </footer>
  );
}
