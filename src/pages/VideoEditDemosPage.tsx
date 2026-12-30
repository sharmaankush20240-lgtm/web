import { useEffect, useState } from "react";
import { ArrowUpRight, Monitor, Pause, Play, Smartphone } from "lucide-react";
import { DemoPageLayout } from "../components/DemoPageLayout";
import { SmartImage } from "../components/SmartImage";
import {
  SERVICES,
  STUDIO_IMAGES,
  type DemoRoute,
  type ServiceItem,
} from "../data/studioData";

interface VideoEditDemosPageProps {
  onNavigate: (route: DemoRoute) => void;
  onRequestService: (service: ServiceItem) => void;
}

interface ReelDemo {
  id: string;
  number: string;
  title: string;
  category: string;
  durationSec: number;
  image: string;
  summary: string;
  gradeStyle: string;
  breakdown: string[];
  exportSpec: string;
}

const VIDEO_DEMOS: ReelDemo[] = [
  {
    id: "espresso-ad",
    number: "01",
    title: "Espresso Pour Commercial Cut",
    category: "Café & Product Reel",
    durationSec: 15,
    image: STUDIO_IMAGES.demoVideoCoffee,
    summary:
      "Slow-motion backlit coffee pour with warm amber highlight push, crisp steam contrast, beat-synced sound risers, and clean end card pacing.",
    gradeStyle: "Warm Commercial LUT · Subtle Halation",
    breakdown: [
      "00:00 – 00:04 · Close-up macro steam hook + ambient pour SFX",
      "00:04 – 00:10 · Speed-ramped crema fill synced to acoustic beat",
      "00:10 – 00:15 · Offer text reveal & logo outro",
    ],
    exportSpec: "4K 60fps · 9:16 Reel + 16:9 Web Banner",
  },
  {
    id: "night-overpass",
    number: "02",
    title: "Night Overpass Automotive Reel",
    category: "Motion & Color Grading",
    durationSec: 30,
    image: STUDIO_IMAGES.videoReel,
    summary:
      "Dusk highway tracking shot graded into cobalt shadows and warm amber reflections with crisp kinetic cut points and deep bass hit transitions.",
    gradeStyle: "Teal & Amber Cinema Grade",
    breakdown: [
      "00:00 – 00:08 · Rain-slicked wide establisher + engine swell",
      "00:08 – 00:20 · Whip-pan match cuts + speed ramp curves",
      "00:20 – 00:30 · Slow push-out + tagline & CTA frame",
    ],
    exportSpec: "4K 24fps · H.264 High Bitrate · YouTube & Reels",
  },
  {
    id: "gym-launch",
    number: "03",
    title: "IronHouse Gym Launch Teaser",
    category: "Firm Ad Video",
    durationSec: 25,
    image: STUDIO_IMAGES.demoGym,
    summary:
      "High-energy promotional video teaser for a local strength gym combining crisp skylight contrast, bold rhythmic cuts, and clear membership CTA.",
    gradeStyle: "High-Contrast Athletic Look",
    breakdown: [
      "00:00 – 00:06 · Empty morning gym reveal + metallic plate clank",
      "00:06 – 00:18 · Fast-paced rack & dumbbell montage",
      "00:18 – 00:25 · Free trial offer + gym location frame",
    ],
    exportSpec: "1080p / 4K · Instagram & Facebook Ad Ready",
  },
];

function ReelPreviewCard({
  demo,
  onRequest,
}: {
  demo: ReelDemo;
  onRequest: () => void;
}) {
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [colorMode, setColorMode] = useState<"graded" | "log">("graded");
  const [frameMode, setFrameMode] = useState<"wide" | "vertical">("wide");

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setElapsed((prev) => {
        if (prev >= demo.durationSec) return 0;
        return Number((prev + 0.1).toFixed(1));
      });
    }, 100);
    return () => window.clearInterval(id);
  }, [playing, demo.durationSec]);

  const progressPct = Math.min(100, (elapsed / demo.durationSec) * 100);
  const scaleAmount = playing ? 1.03 + (progressPct / 100) * 0.09 : 1;

  return (
    <article className="bg-white rounded-2xl border border-zinc-200 overflow-hidden grid lg:grid-cols-12">
      {/* Interactive simulated reel monitor */}
      <div className="lg:col-span-7 bg-zinc-950 p-4 sm:p-6 flex flex-col justify-between gap-4">
        <div className="flex items-center justify-between gap-3">
          <div className="inline-flex items-center gap-1 p-0.5 bg-white/10 rounded-md">
            <button
              type="button"
              onClick={() => setColorMode("log")}
              className={`px-2.5 py-1 text-[11px] font-mono rounded cursor-pointer ${
                colorMode === "log" ? "bg-white text-zinc-950" : "text-zinc-300 hover:text-white"
              }`}
            >
              Flat Log
            </button>
            <button
              type="button"
              onClick={() => setColorMode("graded")}
              className={`px-2.5 py-1 text-[11px] font-mono rounded cursor-pointer ${
                colorMode === "graded" ? "bg-blue-600 text-white" : "text-zinc-300 hover:text-white"
              }`}
            >
              Final Grade
            </button>
          </div>

          <div className="inline-flex items-center gap-1 p-0.5 bg-white/10 rounded-md">
            <button
              type="button"
              onClick={() => setFrameMode("wide")}
              className={`inline-flex items-center gap-1 px-2 py-1 text-[11px] font-mono rounded cursor-pointer ${
                frameMode === "wide" ? "bg-white text-zinc-950" : "text-zinc-300 hover:text-white"
              }`}
              aria-label="16:9 widescreen preview"
            >
              <Monitor className="w-3 h-3" />
              16:9
            </button>
            <button
              type="button"
              onClick={() => setFrameMode("vertical")}
              className={`inline-flex items-center gap-1 px-2 py-1 text-[11px] font-mono rounded cursor-pointer ${
                frameMode === "vertical" ? "bg-white text-zinc-950" : "text-zinc-300 hover:text-white"
              }`}
              aria-label="9:16 vertical reel preview"
            >
              <Smartphone className="w-3 h-3" />
              9:16
            </button>
          </div>
        </div>

        <div className="flex items-center justify-center py-2">
          <div
            className={`relative overflow-hidden rounded-xl bg-zinc-900 border border-white/10 transition-all duration-300 ${
              frameMode === "wide"
                ? "w-full aspect-[16/9]"
                : "w-[220px] sm:w-[240px] aspect-[9/16]"
            }`}
          >
            <SmartImage
              src={demo.image}
              alt={`${demo.title} video edit preview`}
              fallbackTitle={demo.title}
              className="w-full h-full object-cover transition-transform duration-300 ease-linear"
              style={{
                transform: `scale(${scaleAmount.toFixed(3)})`,
                filter:
                  colorMode === "graded"
                    ? "contrast(1.12) saturate(1.14) brightness(1.02)"
                    : "saturate(0.35) contrast(0.75) brightness(0.95)",
              }}
            />

            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/30 transition-colors cursor-pointer"
              aria-label={playing ? `Pause ${demo.title} preview` : `Play ${demo.title} preview`}
            >
              <span className="w-12 h-12 rounded-full bg-white/95 text-zinc-950 flex items-center justify-center shadow-lg">
                {playing ? (
                  <Pause className="w-5 h-5" />
                ) : (
                  <Play className="w-5 h-5 ml-0.5" />
                )}
              </span>
            </button>

            <span className="absolute bottom-2.5 left-2.5 font-mono text-[10px] text-white/90 bg-black/60 px-2 py-0.5 rounded tabular-nums">
              00:{Math.floor(elapsed).toString().padStart(2, "0")} / 00:{demo.durationSec}
            </span>
          </div>
        </div>

        {/* Interactive playback scrubber */}
        <div className="space-y-1.5">
          <input
            type="range"
            min={0}
            max={demo.durationSec}
            step={0.1}
            value={elapsed}
            onChange={(e) => setElapsed(Number(e.target.value))}
            aria-label={`Scrub timeline for ${demo.title}`}
            className="w-full accent-blue-500 cursor-pointer"
          />
          <div className="flex justify-between font-mono text-[10px] text-zinc-400 tabular-nums">
            <span>Timeline Preview (motion &amp; color grade)</span>
            <span>{demo.exportSpec}</span>
          </div>
        </div>
      </div>

      {/* Breakdown & Request panel */}
      <div className="lg:col-span-5 p-6 flex flex-col justify-between gap-6">
        <div>
          <p className="text-xs text-zinc-500">
            {demo.number} <span aria-hidden="true">·</span> {demo.category}
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold text-zinc-950">
            {demo.title}
          </h2>
          <p className="mt-2 text-sm text-zinc-600 leading-relaxed">{demo.summary}</p>

          <div className="mt-5 border-t border-zinc-200 pt-4 space-y-2">
            <p className="text-xs font-medium text-zinc-900">Edit timeline breakdown</p>
            {demo.breakdown.map((step) => (
              <p key={step} className="font-mono text-[11px] text-zinc-600 leading-relaxed">
                {step}
              </p>
            ))}
          </div>

          <p className="mt-4 text-xs text-zinc-500">
            <span className="font-medium text-zinc-800">Color profile:</span>{" "}
            {demo.gradeStyle}
          </p>
        </div>

        <button
          type="button"
          onClick={onRequest}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-zinc-950 rounded-lg hover:bg-blue-600 transition-colors cursor-pointer self-start"
        >
          Request similar edit (from ₹499)
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </article>
  );
}

export function VideoEditDemosPage({
  onNavigate,
  onRequestService,
}: VideoEditDemosPageProps) {
  const videoService =
    SERVICES.find((s) => s.inquiryTopic === "Video Edit") ?? SERVICES[2];

  return (
    <DemoPageLayout
      currentRoute="/demos/video-edits"
      onNavigate={onNavigate}
      title="Video editing & reel demos"
      subtitle="Preview motion pacing, switch between flat Log footage and Final Grade, and toggle 16:9 widescreen or 9:16 Instagram Reel framing."
      ctaLabel="Request Video Edit"
      onCtaClick={() => onRequestService(videoService)}
    >
      <div className="space-y-8">
        {VIDEO_DEMOS.map((demo) => (
          <ReelPreviewCard
            key={demo.id}
            demo={demo}
            onRequest={() => onRequestService(videoService)}
          />
        ))}
      </div>
    </DemoPageLayout>
  );
}
