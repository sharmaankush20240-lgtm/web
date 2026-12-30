import { CONTACT } from "../data/studioData";

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-[#fafafa]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <p className="font-display text-base font-bold text-zinc-950">
            {CONTACT.studioName}
          </p>
          <p className="mt-1 text-xs text-zinc-500">
            Student-built creative &amp; digital services · Follow us on Instagram{" "}
            <span className="font-medium text-zinc-800">@{CONTACT.instagramHandle}</span>{" "}
            &amp; Facebook
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-zinc-600">
          <a href="#work" className="hover:text-zinc-950 transition-colors">
            Work
          </a>
          <a href="#demos" className="hover:text-zinc-950 transition-colors">
            Demos
          </a>
          <a href="#services" className="hover:text-zinc-950 transition-colors">
            Services
          </a>
          <a
            href={`mailto:${CONTACT.email}`}
            className="hover:text-zinc-950 transition-colors"
          >
            {CONTACT.email}
          </a>
          <span className="text-zinc-400 tabular-nums">© 2026 {CONTACT.studioName}</span>
        </div>
      </div>
    </footer>
  );
}
