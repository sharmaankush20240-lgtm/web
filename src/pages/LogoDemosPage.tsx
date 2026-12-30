import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { DemoPageLayout } from "../components/DemoPageLayout";
import { SmartImage } from "../components/SmartImage";
import {
  SERVICES,
  STUDIO_IMAGES,
  type DemoRoute,
  type ServiceItem,
} from "../data/studioData";

interface LogoDemosPageProps {
  onNavigate: (route: DemoRoute) => void;
  onRequestService: (service: ServiceItem) => void;
}

interface LogoConcept {
  id: string;
  name: string;
  industry: string;
  style: string;
  accent: string;
  tagline: string;
  palette: string[];
  mark: React.ReactNode;
}

const LOGO_CONCEPTS: LogoConcept[] = [
  {
    id: "hexora",
    name: "Hexora",
    industry: "Architecture & Design",
    style: "Geometric Emblem",
    accent: "#111113",
    tagline: "Spatial systems & modern craft",
    palette: ["#111113", "#71717A", "#F4F4F5"],
    mark: (
      <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" stroke="currentColor" strokeWidth="2.4">
        <polygon points="32,6 54,19 54,45 32,58 10,45 10,19" />
        <line x1="32" y1="6" x2="32" y2="58" />
        <line x1="10" y1="19" x2="54" y2="45" />
        <line x1="54" y1="19" x2="10" y2="45" />
      </svg>
    ),
  },
  {
    id: "ironhouse",
    name: "IronHouse",
    industry: "Fitness & Strength Gym",
    style: "Bold Industrial Mark",
    accent: "#DC2626",
    tagline: "Built for discipline & strength",
    palette: ["#111113", "#DC2626", "#E4E4E7"],
    mark: (
      <svg viewBox="0 0 64 64" className="w-12 h-12" fill="currentColor">
        <rect x="8" y="20" width="7" height="24" rx="2" />
        <rect x="17" y="14" width="6" height="36" rx="2" />
        <rect x="23" y="28" width="18" height="8" rx="1" />
        <rect x="41" y="14" width="6" height="36" rx="2" />
        <rect x="49" y="20" width="7" height="24" rx="2" />
      </svg>
    ),
  },
  {
    id: "kalaroast",
    name: "Kala Roast",
    industry: "Specialty Coffee Café",
    style: "Minimal Line Crest",
    accent: "#92400E",
    tagline: "Small-batch pour-overs & bakery",
    palette: ["#292524", "#92400E", "#F5F5F4"],
    mark: (
      <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
        <path d="M16 28h28v10a14 14 0 0 1-28 0V28z" />
        <path d="M44 31h4a5 5 0 0 1 0 10h-4" />
        <path d="M24 20c0-4 3-5 3-9" />
        <path d="M34 20c0-4 3-5 3-9" />
        <line x1="14" y1="54" x2="46" y2="54" />
      </svg>
    ),
  },
  {
    id: "auracare",
    name: "AuraCare",
    industry: "Dental & Wellness Clinic",
    style: "Clean Symmetrical Mark",
    accent: "#0F766E",
    tagline: "Calm, modern family healthcare",
    palette: ["#0F766E", "#0F172A", "#CCFBF1"],
    mark: (
      <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="32" cy="32" r="24" />
        <path d="M32 19v26M19 32h26" />
        <circle cx="32" cy="32" r="7" fill="currentColor" fillOpacity="0.18" />
      </svg>
    ),
  },
  {
    id: "vertex",
    name: "Vertex Realty",
    industry: "Real Estate & Interiors",
    style: "Architectural Monogram",
    accent: "#2563EB",
    tagline: "Homes & commercial spaces",
    palette: ["#1E3A8A", "#2563EB", "#EFF6FF"],
    mark: (
      <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinejoin="round">
        <path d="M10 48L28 16l10 18 8-12 8 26H10z" />
        <line x1="28" y1="16" x2="28" y2="48" />
      </svg>
    ),
  },
  {
    id: "pulse",
    name: "Pulse Ads",
    industry: "Marketing & Creator Firm",
    style: "Kinetic Play Emblem",
    accent: "#7C3AED",
    tagline: "Scroll-stopping campaign creatives",
    palette: ["#18181B", "#7C3AED", "#EDE9FE"],
    mark: (
      <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinejoin="round">
        <rect x="10" y="10" width="44" height="44" rx="12" />
        <polygon points="26,21 44,32 26,43" fill="currentColor" />
      </svg>
    ),
  },
];

export function LogoDemosPage({
  onNavigate,
  onRequestService,
}: LogoDemosPageProps) {
  const [surface, setSurface] = useState<"light" | "dark">("light");
  const [selectedLogoId, setSelectedLogoId] = useState(LOGO_CONCEPTS[0].id);
  const logoService =
    SERVICES.find((s) => s.inquiryTopic === "Logo Design") ?? SERVICES[4];
  const adsService =
    SERVICES.find((s) => s.inquiryTopic === "Firm Ads Creation") ?? SERVICES[5];

  const activeLogo =
    LOGO_CONCEPTS.find((l) => l.id === selectedLogoId) ?? LOGO_CONCEPTS[0];

  return (
    <DemoPageLayout
      currentRoute="/demos/logos"
      onNavigate={onNavigate}
      title="Logo design & brand mark demos"
      subtitle="Clean vector logo concepts built for gyms, cafés, clinics, real estate firms, and creator brands. Switch between light and dark backgrounds and preview each mark on real brand placements."
      ctaLabel="Request Logo Design"
      onCtaClick={() => onRequestService(logoService)}
    >
      <div className="space-y-12">
        {/* Stationery photography hero */}
        <article className="bg-white rounded-2xl border border-zinc-200 overflow-hidden grid md:grid-cols-12 items-center">
          <div className="md:col-span-5 aspect-square md:aspect-auto md:h-full bg-zinc-100 overflow-hidden">
            <SmartImage
              src={STUDIO_IMAGES.demoLogoCard}
              alt="Embossed minimalist hexagon logo on matte ivory stationery"
              fallbackTitle="Embossed Brand Stationery Mockup"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="md:col-span-7 p-6 sm:p-10 space-y-4">
            <p className="text-xs font-medium text-zinc-500">
              Print &amp; digital ready · Starting from ₹399
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-zinc-950 text-balance">
              Balanced marks that hold up from Instagram avatars to visiting cards
            </h2>
            <p className="text-sm text-zinc-600 leading-relaxed max-w-[56ch]">
              Every logo package includes transparent PNG, high-resolution JPG, dark and
              light versions, and color palette notes—plus matching Firm Ads creatives if
              you want to launch right away.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => onRequestService(logoService)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
              >
                Request Logo (₹399)
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onRequestService(adsService)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-medium text-zinc-800 border border-zinc-200 rounded-lg hover:bg-zinc-50 transition-colors cursor-pointer"
              >
                Request Firm Ad (Trending · ₹699)
              </button>
            </div>
          </div>
        </article>

        {/* Interactive surface toggle + 6 logo grid */}
        <div>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-zinc-950">
                Sample brand identities
              </h2>
              <p className="mt-1 text-sm text-zinc-500">
                Click any logo card to preview it across a business card, header, and
                social icon below.
              </p>
            </div>

            <div className="inline-flex items-center gap-1 p-1 bg-zinc-200/70 rounded-lg">
              <button
                type="button"
                onClick={() => setSurface("light")}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                  surface === "light"
                    ? "bg-white text-zinc-950 shadow-sm"
                    : "text-zinc-600 hover:text-zinc-950"
                }`}
              >
                Light Paper
              </button>
              <button
                type="button"
                onClick={() => setSurface("dark")}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                  surface === "dark"
                    ? "bg-zinc-950 text-white shadow-sm"
                    : "text-zinc-600 hover:text-zinc-950"
                }`}
              >
                Dark Slate
              </button>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {LOGO_CONCEPTS.map((logo) => {
              const selected = logo.id === activeLogo.id;
              return (
                <button
                  key={logo.id}
                  type="button"
                  onClick={() => setSelectedLogoId(logo.id)}
                  className={`text-left rounded-2xl border overflow-hidden transition-all cursor-pointer ${
                    selected
                      ? "border-blue-600 ring-2 ring-blue-600/20"
                      : "border-zinc-200 hover:border-zinc-400"
                  }`}
                >
                  <div
                    className={`h-48 flex flex-col items-center justify-center gap-3 transition-colors ${
                      surface === "dark"
                        ? "bg-zinc-950 text-white"
                        : "bg-white text-zinc-950"
                    }`}
                  >
                    <div
                      style={{
                        color: surface === "dark" ? "#FFFFFF" : logo.accent,
                      }}
                    >
                      {logo.mark}
                    </div>
                    <span className="font-display text-xl font-bold tracking-tight">
                      {logo.name}
                    </span>
                  </div>

                  <div className="bg-zinc-50 border-t border-zinc-200 px-5 py-4 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-zinc-900 truncate">
                        {logo.industry}
                      </p>
                      <p className="text-[11px] text-zinc-500">{logo.style}</p>
                    </div>
                    <div className="flex items-center gap-1 shrink-0" aria-hidden="true">
                      {logo.palette.map((hex) => (
                        <span
                          key={hex}
                          className="w-3.5 h-3.5 rounded-full border border-black/10"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Brand Placement Preview */}
        <div className="bg-white rounded-2xl border border-zinc-200 p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <p className="text-xs text-zinc-500">Live placement preview</p>
              <h3 className="font-display text-2xl font-bold text-zinc-950">
                {activeLogo.name} across real surfaces
              </h3>
            </div>
            <p className="text-xs text-zinc-500">{activeLogo.tagline}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Business Card */}
            <div className="rounded-xl bg-zinc-950 text-white p-6 flex flex-col justify-between aspect-[16/10]">
              <div className="flex items-center gap-2.5">
                <div className="scale-75 origin-left -mr-2">{activeLogo.mark}</div>
                <span className="font-display text-base font-bold">{activeLogo.name}</span>
              </div>
              <div>
                <p className="text-xs font-medium text-zinc-200">Founder Name</p>
                <p className="text-[11px] text-zinc-400 font-mono">
                  {activeLogo.industry} · +91 98XXX XXXXX
                </p>
              </div>
            </div>

            {/* Website Header Bar */}
            <div className="rounded-xl border border-zinc-200 bg-[#fafafa] p-5 flex flex-col justify-between aspect-[16/10]">
              <div className="bg-white border border-zinc-200 rounded-lg px-3 py-2 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 min-w-0">
                  <div className="scale-[0.42] origin-left -mr-7" style={{ color: activeLogo.accent }}>
                    {activeLogo.mark}
                  </div>
                  <span className="font-display text-xs font-bold text-zinc-950 truncate">
                    {activeLogo.name}
                  </span>
                </div>
                <span className="text-[10px] text-zinc-500 whitespace-nowrap">
                  Home · Menu · Contact
                </span>
              </div>
              <p className="text-xs text-zinc-500">
                Clean navbar legibility on desktop &amp; mobile websites.
              </p>
            </div>

            {/* Social Profile Avatar */}
            <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-5 flex flex-col justify-between aspect-[16/10]">
              <div className="flex items-center gap-3.5">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center text-white shrink-0"
                  style={{ backgroundColor: activeLogo.accent }}
                >
                  <div className="scale-75">{activeLogo.mark}</div>
                </div>
                <div className="min-w-0">
                  <p className="font-display text-sm font-bold text-zinc-950 truncate">
                    {activeLogo.name}
                  </p>
                  <p className="text-[11px] text-zinc-500 truncate">
                    @{activeLogo.id} · Official
                  </p>
                </div>
              </div>
              <p className="text-xs text-zinc-500">
                Sized cleanly for Instagram, WhatsApp Business &amp; Facebook icons.
              </p>
            </div>
          </div>
        </div>
      </div>
    </DemoPageLayout>
  );
}
