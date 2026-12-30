import { useEffect, useState } from "react";
import { ArrowUpRight, Expand, X } from "lucide-react";
import {
  PORTFOLIO_ITEMS,
  WORK_FILTERS,
  type DemoRoute,
  type PortfolioItem,
  type WorkCategory,
} from "../data/studioData";
import { SmartImage } from "./SmartImage";

interface PortfolioGridProps {
  onInquireAbout: (topic: string) => void;
  onNavigate: (route: DemoRoute) => void;
}

const DEMO_SHORTCUTS: { label: string; desc: string; route: DemoRoute }[] = [
  { label: "Image Edit Demos", desc: "Before / After Sliders", route: "/demos/photo-edits" },
  { label: "Video Edit Demos", desc: "Reels & Color Grades", route: "/demos/video-edits" },
  { label: "Logo Design Demos", desc: "Marks & Mockups", route: "/demos/logos" },
  { label: "Customer Websites", desc: "Gym, Café & Gaming Hub", route: "/demos/websites" },
];

export function PortfolioGrid({ onInquireAbout, onNavigate }: PortfolioGridProps) {
  const [activeFilter, setActiveFilter] = useState<WorkCategory>("All");
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const visibleItems =
    activeFilter === "All"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeFilter);

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedItem(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedItem]);

  return (
    <section id="work" className="py-16 sm:py-24">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-6">
          <div>
            <p className="text-xs font-medium text-zinc-500 mb-2">
              Selected projects · 2026
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-zinc-950 text-balance">
              Work across photos, edits, labels &amp; web
            </h2>
          </div>

          {/* Interactive segmented filter bar */}
          <div
            role="tablist"
            aria-label="Filter portfolio work"
            className="flex items-center gap-1 p-1 bg-zinc-200/70 rounded-lg overflow-x-auto max-w-full"
          >
            {WORK_FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer ${
                    active
                      ? "bg-white text-zinc-950 shadow-sm"
                      : "text-zinc-600 hover:text-zinc-950"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dedicated Demo Page buttons directly beneath filter tags */}
        <div className="mb-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {DEMO_SHORTCUTS.map((item) => (
            <button
              key={item.route}
              type="button"
              onClick={() => onNavigate(item.route)}
              className="group flex items-center justify-between gap-3 px-4 py-3 bg-white border border-zinc-200 rounded-xl hover:border-blue-600 transition-colors text-left cursor-pointer"
            >
              <div className="min-w-0">
                <p className="text-sm font-semibold text-zinc-950 group-hover:text-blue-600 transition-colors truncate">
                  {item.label}
                </p>
                <p className="text-[11px] text-zinc-500 truncate">{item.desc}</p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-blue-600 shrink-0 transition-colors" />
            </button>
          ))}
        </div>

        {/* Media-first Bento / Editorial Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleItems.map((item, idx) => {
            const isHeroSpan = activeFilter === "All" && idx === 0;
            return (
              <article
                key={item.id}
                className={`group flex flex-col bg-white rounded-2xl border border-zinc-200 overflow-hidden transition-colors hover:border-zinc-300 ${
                  isHeroSpan ? "sm:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  className={`relative w-full overflow-hidden bg-zinc-100 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    isHeroSpan ? "aspect-[16/10]" : "aspect-[4/3]"
                  }`}
                  aria-label={`Open full preview of ${item.title}`}
                >
                  <SmartImage
                    src={item.image}
                    alt={item.title}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-zinc-900 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <Expand className="w-4 h-4" strokeWidth={1.75} />
                  </div>
                </button>

                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <p className="text-xs text-zinc-500 tabular-nums">
                      {item.meta} <span aria-hidden="true">·</span> {item.year}
                    </p>
                    <h3 className="mt-1.5 font-display text-lg font-semibold text-zinc-950 leading-snug">
                      <button
                        type="button"
                        onClick={() => setSelectedItem(item)}
                        className="text-left hover:text-blue-600 transition-colors cursor-pointer"
                      >
                        {item.title}
                      </button>
                    </h3>
                    <p className="mt-1.5 text-sm text-zinc-600 leading-relaxed">
                      {item.subtitle}
                    </p>
                  </div>

                  {item.exif && (
                    <p className="pt-3 border-t border-zinc-100 font-mono text-[11px] text-zinc-500 tabular-nums">
                      {item.exif}
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 bg-zinc-950/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-zinc-200">
              <div className="min-w-0">
                <p className="text-xs text-zinc-500">
                  {selectedItem.meta} <span aria-hidden="true">·</span> {selectedItem.year}
                </p>
                <h3
                  id="lightbox-title"
                  className="font-display text-lg sm:text-xl font-bold text-zinc-950 truncate"
                >
                  {selectedItem.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="w-9 h-9 rounded-lg border border-zinc-200 text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 flex items-center justify-center shrink-0 ml-4 cursor-pointer"
                aria-label="Close preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto">
              <div className="bg-zinc-950 aspect-[16/10] w-full flex items-center justify-center overflow-hidden">
                <SmartImage
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  fallbackTitle={selectedItem.title}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="p-5 sm:p-6 grid sm:grid-cols-3 gap-6">
                <div className="sm:col-span-2">
                  <p className="text-sm text-zinc-700 leading-relaxed">
                    {selectedItem.description}
                  </p>
                  <p className="mt-4 text-xs text-zinc-500">
                    <span className="font-medium text-zinc-800">Deliverables:</span>{" "}
                    {selectedItem.deliverables}
                  </p>
                  <p className="mt-1.5 text-xs text-zinc-500">
                    <span className="font-medium text-zinc-800">Tools:</span>{" "}
                    {selectedItem.tools}
                  </p>
                </div>

                <div className="flex flex-col justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const topic = selectedItem.category;
                      setSelectedItem(null);
                      onInquireAbout(topic);
                    }}
                    className="w-full px-4 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
                  >
                    Request similar work
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedItem(null)}
                    className="w-full px-4 py-2.5 text-sm font-medium text-zinc-700 border border-zinc-200 rounded-lg hover:bg-zinc-50 transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
