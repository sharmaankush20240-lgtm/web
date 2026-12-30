import { useState } from "react";
import { ArrowUpRight, MoveHorizontal } from "lucide-react";
import { DemoPageLayout } from "../components/DemoPageLayout";
import { SmartImage } from "../components/SmartImage";
import {
  SERVICES,
  STUDIO_IMAGES,
  type DemoRoute,
  type ServiceItem,
} from "../data/studioData";

interface PhotoEditDemosPageProps {
  onNavigate: (route: DemoRoute) => void;
  onRequestService: (service: ServiceItem) => void;
}

interface CompareDemoProps {
  title: string;
  caption: string;
  image: string;
  presets: { id: string; label: string; editedFilter: string; rawFilter: string }[];
  notes: string[];
}

function CompareDemoCard({
  title,
  caption,
  image,
  presets,
  notes,
}: CompareDemoProps) {
  const [sliderPos, setSliderPos] = useState(50);
  const [presetId, setPresetId] = useState(presets[0].id);
  const active = presets.find((p) => p.id === presetId) ?? presets[0];

  return (
    <article className="bg-white rounded-2xl border border-zinc-200 overflow-hidden grid lg:grid-cols-12">
      <div className="lg:col-span-8 relative aspect-[4/3] bg-zinc-100 select-none overflow-hidden">
        <SmartImage
          src={image}
          alt={`${title} after color grading`}
          fallbackTitle={title}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: active.editedFilter }}
        />

        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
        >
          <SmartImage
            src={image}
            alt={`${title} raw capture before editing`}
            fallbackTitle={title}
            className="w-full h-full object-cover"
            style={{ filter: active.rawFilter }}
          />
        </div>

        <div
          className="absolute inset-y-0 w-[2px] bg-white shadow-[0_0_12px_rgba(0,0,0,0.45)] pointer-events-none"
          style={{ left: `${sliderPos}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-white text-zinc-900 shadow-lg flex items-center justify-center">
            <MoveHorizontal className="w-4 h-4" />
          </div>
        </div>

        <span className="absolute top-4 left-4 text-xs font-medium text-white bg-zinc-950/65 px-2.5 py-1 rounded">
          Before (Raw)
        </span>
        <span className="absolute top-4 right-4 text-xs font-medium text-white bg-blue-600/90 px-2.5 py-1 rounded">
          After ({active.label})
        </span>

        <input
          type="range"
          min={5}
          max={95}
          value={sliderPos}
          onChange={(e) => setSliderPos(Number(e.target.value))}
          aria-label={`Compare before and after for ${title}`}
          className="compare-range absolute inset-0 w-full h-full z-10 m-0"
        />
      </div>

      <div className="lg:col-span-4 p-6 flex flex-col justify-between gap-6">
        <div>
          <h2 className="font-display text-xl font-bold text-zinc-950">{title}</h2>
          <p className="mt-2 text-sm text-zinc-600 leading-relaxed">{caption}</p>

          <div className="mt-5">
            <p className="text-xs font-medium text-zinc-500 mb-2">Switch edit look</p>
            <div className="flex flex-wrap gap-1.5">
              {presets.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPresetId(p.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                    p.id === active.id
                      ? "bg-zinc-950 border-zinc-950 text-white"
                      : "bg-zinc-50 border-zinc-200 text-zinc-700 hover:border-zinc-400"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-zinc-100 pt-4 space-y-1.5 text-xs text-zinc-600">
          {notes.map((n) => (
            <p key={n}>· {n}</p>
          ))}
        </div>
      </div>
    </article>
  );
}

export function PhotoEditDemosPage({
  onNavigate,
  onRequestService,
}: PhotoEditDemosPageProps) {
  const [productMode, setProductMode] = useState<"edited" | "raw">("edited");
  const photoEditService =
    SERVICES.find((s) => s.inquiryTopic === "Photo Edit") ?? SERVICES[1];

  return (
    <DemoPageLayout
      currentRoute="/demos/photo-edits"
      onNavigate={onNavigate}
      title="Photo editing before & after demos"
      subtitle="Drag the sliders below to inspect RAW exposure recovery, color grading, skin tone accuracy, and studio product retouching."
      ctaLabel="Request Photo Edit"
      onCtaClick={() => onRequestService(photoEditService)}
    >
      <div className="space-y-10">
        <CompareDemoCard
          title="01. Architectural Golden-Hour Portrait"
          caption="Balanced harsh late-afternoon light against shaded concrete arches while maintaining accurate skin tones and clean color separation."
          image={STUDIO_IMAGES.photoEdit}
          presets={[
            {
              id: "warm",
              label: "Editorial Warm",
              editedFilter: "contrast(1.1) saturate(1.14) brightness(1.02)",
              rawFilter: "saturate(0.52) contrast(0.82) brightness(0.9)",
            },
            {
              id: "daylight",
              label: "Clean Daylight",
              editedFilter: "contrast(1.05) saturate(1.03) brightness(1.08) hue-rotate(-3deg)",
              rawFilter: "saturate(0.52) contrast(0.82) brightness(0.9)",
            },
            {
              id: "film",
              label: "Muted Film",
              editedFilter: "contrast(1.14) saturate(0.82) sepia(0.14) brightness(0.98)",
              rawFilter: "saturate(0.52) contrast(0.82) brightness(0.9)",
            },
          ]}
          notes={[
            "Shadow lifting & highlight recovery",
            "Natural skin tone preservation",
            "Delivered in print TIFF + 4:5 Instagram crops",
          ]}
        />

        <CompareDemoCard
          title="02. Outdoor Editorial Lookbook Grade"
          caption="Warm sandstone harmony and subtle garment contrast tuned for fashion brands, creators, and portfolio portraits."
          image={STUDIO_IMAGES.demoPhotoSteps}
          presets={[
            {
              id: "magazine",
              label: "Magazine Color",
              editedFilter: "contrast(1.08) saturate(1.12) brightness(1.03)",
              rawFilter: "saturate(0.48) contrast(0.84) brightness(0.91)",
            },
            {
              id: "pastel",
              label: "Soft Neutral",
              editedFilter: "contrast(0.98) saturate(0.92) brightness(1.08)",
              rawFilter: "saturate(0.48) contrast(0.84) brightness(0.91)",
            },
            {
              id: "bw",
              label: "Classic B&W",
              editedFilter: "grayscale(1) contrast(1.18) brightness(1.04)",
              rawFilter: "saturate(0.48) contrast(0.84) brightness(0.91)",
            },
          ]}
          notes={[
            "Uniform white balance across multi-photo shoots",
            "Distraction & dust cleanup",
            "Starting at ₹99 per photo",
          ]}
        />

        {/* E-commerce product toggle demo */}
        <article className="bg-white rounded-2xl border border-zinc-200 overflow-hidden grid lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 relative aspect-[4/3] bg-zinc-100 overflow-hidden">
            <SmartImage
              src={STUDIO_IMAGES.productPhoto}
              alt="Commercial product retouching demo"
              fallbackTitle="Product Retouching Demo"
              className="w-full h-full object-cover transition-all duration-300"
              style={{
                filter:
                  productMode === "edited"
                    ? "contrast(1.1) saturate(1.05) brightness(1.04)"
                    : "saturate(0.55) contrast(0.8) brightness(0.88)",
              }}
            />
            <span
              className={`absolute top-4 left-4 text-xs font-medium text-white px-2.5 py-1 rounded ${
                productMode === "edited" ? "bg-blue-600" : "bg-zinc-900/75"
              }`}
            >
              {productMode === "edited" ? "Final Catalog Grade" : "Unedited Flat RAW"}
            </span>
          </div>

          <div className="lg:col-span-5 p-6 sm:p-8 space-y-5">
            <div>
              <p className="text-xs text-zinc-500 mb-1">E-commerce &amp; store prep</p>
              <h2 className="font-display text-2xl font-bold text-zinc-950">
                03. Studio Product Cleanup
              </h2>
              <p className="mt-2 text-sm text-zinc-600 leading-relaxed">
                Crisp contrast, dust removal, and neutral highlights ready for Amazon,
                Flipkart, Shopify, or Instagram catalogs.
              </p>
            </div>

            <div className="inline-flex items-center gap-1 p-1 bg-zinc-100 rounded-lg">
              <button
                type="button"
                onClick={() => setProductMode("raw")}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                  productMode === "raw"
                    ? "bg-white text-zinc-950 shadow-sm"
                    : "text-zinc-600 hover:text-zinc-950"
                }`}
              >
                View Raw
              </button>
              <button
                type="button"
                onClick={() => setProductMode("edited")}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                  productMode === "edited"
                    ? "bg-white text-zinc-950 shadow-sm"
                    : "text-zinc-600 hover:text-zinc-950"
                }`}
              >
                View Edited
              </button>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onRequestService(photoEditService)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
              >
                Request Photo Editing (₹99/photo)
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </article>
      </div>
    </DemoPageLayout>
  );
}
