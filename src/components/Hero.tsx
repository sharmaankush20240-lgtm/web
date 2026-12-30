import { ArrowUpRight, MessageCircle } from "lucide-react";
import { STUDIO_IMAGES } from "../data/studioData";
import { SmartImage } from "./SmartImage";

interface HeroProps {
  onOpenBuddy: (initialPrompt?: string) => void;
}

const STUDIO_FACTS = [
  { value: "8 Services", label: "Photo, Edit, Video, Annotation, Logo, Ads, Web & App" },
  { value: "From ₹99", label: "Student-friendly starting rates" },
  { value: "Trending: Ads", label: "Promotional creatives for firms" },
  { value: "Student-Led", label: "Direct work with Ankush Sharma" },
];

const MARQUEE_ITEMS = [
  "Photography",
  "Photo Editing",
  "Video Editing",
  "Image Annotation",
  "Logo Design",
  "Firm Ads Creation",
  "Web Development",
  "App Development",
  "Ask Buddy Anytime",
];

export function Hero({ onOpenBuddy }: HeroProps) {
  return (
    <section id="top" className="pt-10 sm:pt-14 pb-0">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left typographic anchor */}
          <div className="lg:col-span-6 flex flex-col justify-center py-2 lg:py-6">
            <p className="text-xs font-medium text-zinc-500 tracking-normal mb-4">
              Student-founded creative studio · New Delhi · Freelance & business projects
            </p>

            <h1 className="font-display text-[clamp(2.25rem,4.4vw,3.65rem)] font-bold leading-[1.06] tracking-[-0.03em] text-zinc-950 text-balance">
              Sharp visuals, clean edits, and web work built by a student.
            </h1>

            <p className="mt-5 text-[15px] sm:text-base leading-relaxed text-zinc-600 max-w-[52ch]">
              I help businesses, creators, and research teams with photography, photo
              retouching, video editing, image annotation datasets, and custom websites—with
              honest communication from first message to final export.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                Start a Project
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() => onOpenBuddy()}
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-zinc-800 hover:text-blue-600 transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                Ask Buddy a doubt
              </button>
            </div>
          </div>

          {/* Right matching-height editorial visual */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] sm:min-h-[360px] lg:min-h-[420px] rounded-2xl overflow-hidden border border-zinc-200 bg-zinc-100">
              <SmartImage
                src={STUDIO_IMAGES.heroDesk}
                alt="Ankush Studio desk with mirrorless camera and laptop showing color grading curves"
                fallbackTitle="Student Creative Studio Desk"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent p-5">
                <p className="text-xs font-mono text-white/90 tabular-nums">
                  Desk setup · 35mm Prime · Color Curves & Dataset QA
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column studio facts row below the split */}
        <div className="mt-10 sm:mt-12 grid grid-cols-2 lg:grid-cols-4 border-t border-b border-zinc-200 divide-y lg:divide-y-0 lg:divide-x divide-zinc-200">
          {STUDIO_FACTS.map((fact, idx) => (
            <div
              key={fact.value}
              className={`py-5 ${idx % 2 === 1 ? "pl-4 sm:pl-6 lg:px-6" : "pr-4 lg:pr-6"} ${
                idx > 1 ? "lg:px-6" : ""
              } ${idx === 0 ? "lg:pl-0" : ""} ${idx === 3 ? "lg:pr-0" : ""}`}
            >
              <p className="font-display text-lg sm:text-xl font-bold text-zinc-950 tabular-nums">
                {fact.value}
              </p>
              <p className="mt-1 text-xs sm:text-[13px] text-zinc-500 leading-snug">
                {fact.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle marquee divider ribbon */}
      <div className="mt-10 sm:mt-12 border-b border-zinc-200 bg-white overflow-hidden py-3.5 select-none" aria-hidden="true">
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
            (label, i) => (
              <span
                key={`${label}-${i}`}
                className="inline-flex items-center text-xs font-medium tracking-wide text-zinc-500 whitespace-nowrap"
              >
                <span className="px-5">{label}</span>
                <span className="text-zinc-300">·</span>
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
}
