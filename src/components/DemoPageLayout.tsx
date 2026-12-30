import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { CONTACT, type DemoRoute } from "../data/studioData";

interface DemoPageLayoutProps {
  currentRoute: DemoRoute;
  onNavigate: (route: DemoRoute) => void;
  title: string;
  subtitle: string;
  ctaLabel: string;
  onCtaClick: () => void;
  children: React.ReactNode;
}

const DEMO_TABS: { route: DemoRoute; label: string }[] = [
  { route: "/demos/photo-edits", label: "Photo Edits" },
  { route: "/demos/video-edits", label: "Video Edits" },
  { route: "/demos/logos", label: "Logo Design" },
  { route: "/demos/websites", label: "Virtual Websites" },
];

export function DemoPageLayout({
  currentRoute,
  onNavigate,
  title,
  subtitle,
  ctaLabel,
  onCtaClick,
  children,
}: DemoPageLayoutProps) {
  return (
    <div className="min-h-screen bg-[#fafafa] text-zinc-950 flex flex-col">
      {/* Clean 3-zone Top Bar for Demo Sub-Pages */}
      <header className="sticky top-0 z-40 bg-[#fafafa]/95 backdrop-blur-sm border-b border-zinc-200">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
          <button
            type="button"
            onClick={() => onNavigate("/")}
            className="inline-flex items-center gap-2 text-sm font-medium text-zinc-800 hover:text-blue-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="font-display font-bold text-zinc-950">
              {CONTACT.studioName}
            </span>
          </button>

          <nav
            aria-label="Demo categories"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-600"
          >
            {DEMO_TABS.map((tab) => {
              const active = currentRoute === tab.route;
              return (
                <button
                  key={tab.route}
                  type="button"
                  onClick={() => onNavigate(tab.route)}
                  className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? "text-blue-600 underline underline-offset-8 decoration-2"
                      : "hover:text-zinc-950"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={onCtaClick}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium text-white bg-zinc-950 rounded-lg hover:bg-blue-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {ctaLabel}
            <ArrowUpRight className="w-4 h-4 hidden sm:inline" />
          </button>
        </div>

        {/* Compact mobile demo switcher */}
        <div className="md:hidden border-t border-zinc-200/80 px-4 py-2 flex items-center gap-1 overflow-x-auto bg-white">
          {DEMO_TABS.map((tab) => {
            const active = currentRoute === tab.route;
            return (
              <button
                key={tab.route}
                type="button"
                onClick={() => onNavigate(tab.route)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 cursor-pointer ${
                  active ? "bg-blue-600 text-white" : "text-zinc-600 hover:bg-zinc-100"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-5 sm:px-8 py-10 sm:py-14">
        <div className="max-w-3xl mb-10 sm:mb-12">
          <p className="text-xs font-medium text-zinc-500 mb-2">
            Demo showcase · {CONTACT.studioName}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-zinc-950 text-balance leading-[1.08]">
            {title}
          </h1>
          <p className="mt-3 text-[15px] sm:text-base text-zinc-600 leading-relaxed max-w-[60ch]">
            {subtitle}
          </p>
        </div>

        {children}
      </main>

      <footer className="border-t border-zinc-200 bg-white mt-12">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-zinc-500">
            All demos are created to show quality and layout direction · Custom built for
            your brand.
          </p>
          <button
            type="button"
            onClick={() => onNavigate("/")}
            className="text-xs font-medium text-blue-600 hover:underline self-start sm:self-auto cursor-pointer"
          >
            Back to main studio page
          </button>
        </div>
      </footer>
    </div>
  );
}
