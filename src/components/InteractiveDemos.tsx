import { useMemo, useState } from "react";
import { Check, Copy, Eye, EyeOff, MoveHorizontal } from "lucide-react";
import {
  ANNOTATION_BOXES,
  EDIT_LOOK_PRESETS,
  STUDIO_IMAGES,
} from "../data/studioData";
import { SmartImage } from "./SmartImage";

type DemoTab = "photo-edit" | "annotation";
type ExportFormat = "json" | "yolo";

export function InteractiveDemos() {
  const [activeTab, setActiveTab] = useState<DemoTab>("photo-edit");

  // Photo Edit before/after slider state
  const [sliderPos, setSliderPos] = useState(52);
  const [presetId, setPresetId] = useState<string>(EDIT_LOOK_PRESETS[0].id);
  const activePreset =
    EDIT_LOOK_PRESETS.find((p) => p.id === presetId) ?? EDIT_LOOK_PRESETS[0];

  // Annotation viewer state
  const [showBoxes, setShowBoxes] = useState(true);
  const [activeClass, setActiveClass] = useState<string>("All");
  const [selectedBoxId, setSelectedBoxId] = useState<string>(ANNOTATION_BOXES[2].id);
  const [exportFormat, setExportFormat] = useState<ExportFormat>("json");
  const [copiedCode, setCopiedCode] = useState(false);

  const uniqueClasses = useMemo(
    () => ["All", ...Array.from(new Set(ANNOTATION_BOXES.map((b) => b.label)))],
    []
  );

  const filteredBoxes = useMemo(
    () =>
      activeClass === "All"
        ? ANNOTATION_BOXES
        : ANNOTATION_BOXES.filter((b) => b.label === activeClass),
    [activeClass]
  );

  const selectedBox =
    ANNOTATION_BOXES.find((b) => b.id === selectedBoxId) ?? ANNOTATION_BOXES[0];

  const exportSnippet = useMemo(() => {
    if (exportFormat === "yolo") {
      return filteredBoxes
        .map((b) => {
          const cx = ((b.left + b.width / 2) / 100).toFixed(4);
          const cy = ((b.top + b.height / 2) / 100).toFixed(4);
          const w = (b.width / 100).toFixed(4);
          const h = (b.height / 100).toFixed(4);
          return `${b.classId} ${cx} ${cy} ${w} ${h}  # ${b.label}`;
        })
        .join("\n");
    }

    return JSON.stringify(
      {
        image: "urban_crosswalk_001.jpg",
        width: 1200,
        height: 900,
        annotations: filteredBoxes.map((b) => ({
          label: b.label,
          confidence: Number(b.confidence),
          bbox_xywh: [
            Math.round((b.left / 100) * 1200),
            Math.round((b.top / 100) * 900),
            Math.round((b.width / 100) * 1200),
            Math.round((b.height / 100) * 900),
          ],
        })),
      },
      null,
      2
    );
  }, [exportFormat, filteredBoxes]);

  const handleCopySnippet = async () => {
    try {
      await navigator.clipboard.writeText(exportSnippet);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      setCopiedCode(false);
    }
  };

  return (
    <section
      id="demos"
      className="py-16 sm:py-24 bg-white border-t border-b border-zinc-200"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium text-zinc-500 mb-2">
              Hands-on previews · Real workflow examples
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-zinc-950 text-balance">
              Inspect editing & annotation quality up close
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Choose interactive demo"
            className="inline-flex items-center gap-1 p-1 bg-zinc-100 rounded-lg self-start"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "photo-edit"}
              onClick={() => setActiveTab("photo-edit")}
              className={`px-4 py-2 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                activeTab === "photo-edit"
                  ? "bg-white text-zinc-950 shadow-sm"
                  : "text-zinc-600 hover:text-zinc-950"
              }`}
            >
              Photo Edit Slider
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "annotation"}
              onClick={() => setActiveTab("annotation")}
              className={`px-4 py-2 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                activeTab === "annotation"
                  ? "bg-white text-zinc-950 shadow-sm"
                  : "text-zinc-600 hover:text-zinc-950"
              }`}
            >
              Image Annotation Viewer
            </button>
          </div>
        </div>

        {activeTab === "photo-edit" ? (
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Before / After visual */}
            <div className="lg:col-span-8">
              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-zinc-200 bg-zinc-100 select-none">
                {/* Edited (full base layer) */}
                <SmartImage
                  src={STUDIO_IMAGES.photoEdit}
                  alt="Edited final color-graded portrait"
                  fallbackTitle="Edited Portrait"
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{ filter: activePreset.editedFilter }}
                />

                {/* Raw Capture (clipped left side) */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                >
                  <SmartImage
                    src={STUDIO_IMAGES.photoEdit}
                    alt="Raw unedited capture before color grading"
                    fallbackTitle="Raw Portrait"
                    className="w-full h-full object-cover"
                    style={{ filter: activePreset.rawFilter }}
                  />
                </div>

                {/* Vertical divider line & handle */}
                <div
                  className="absolute inset-y-0 w-[2px] bg-white shadow-[0_0_12px_rgba(0,0,0,0.45)] pointer-events-none"
                  style={{ left: `${sliderPos}%` }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-white text-zinc-900 shadow-lg flex items-center justify-center">
                    <MoveHorizontal className="w-4 h-4" />
                  </div>
                </div>

                {/* Quiet corner labels */}
                <span className="absolute top-4 left-4 text-xs font-medium text-white bg-zinc-950/65 backdrop-blur-sm px-2.5 py-1 rounded">
                  Before (Raw)
                </span>
                <span className="absolute top-4 right-4 text-xs font-medium text-white bg-blue-600/90 backdrop-blur-sm px-2.5 py-1 rounded">
                  After ({activePreset.label})
                </span>

                {/* Accessible drag control */}
                <input
                  type="range"
                  min={5}
                  max={95}
                  value={sliderPos}
                  onChange={(e) => setSliderPos(Number(e.target.value))}
                  aria-label="Drag to compare before and after photo edit"
                  className="compare-range absolute inset-0 w-full h-full z-10 m-0"
                />
              </div>
              <p className="mt-3 text-xs text-zinc-500">
                Drag horizontally across the image to compare raw exposure vs final grade.
              </p>
            </div>

            {/* Grade selector sidebar */}
            <div className="lg:col-span-4 space-y-6">
              <div>
                <h3 className="font-display text-xl font-bold text-zinc-950">
                  Color Grade Styles
                </h3>
                <p className="mt-2 text-sm text-zinc-600 leading-relaxed">
                  Every batch can be matched to your brand mood—clean commercial daylight,
                  warm editorial tones, or subtle documentary film.
                </p>
              </div>

              <div className="divide-y divide-zinc-200 border-t border-b border-zinc-200">
                {EDIT_LOOK_PRESETS.map((preset) => {
                  const selected = preset.id === activePreset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setPresetId(preset.id)}
                      className="w-full py-4 text-left flex items-start justify-between gap-4 group cursor-pointer"
                    >
                      <div>
                        <p
                          className={`text-sm font-semibold transition-colors ${
                            selected
                              ? "text-blue-600"
                              : "text-zinc-900 group-hover:text-blue-600"
                          }`}
                        >
                          {preset.label}
                        </p>
                        <p className="mt-0.5 text-xs text-zinc-500 leading-relaxed">
                          {preset.description}
                        </p>
                      </div>
                      <span className="text-xs font-mono text-zinc-400 shrink-0 mt-0.5">
                        {selected ? "Active" : "Try"}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="text-xs text-zinc-500 space-y-1.5">
                <p className="font-medium text-zinc-800">Included in photo edit orders</p>
                <p>Exposure & white-balance correction</p>
                <p>Background cleanup & dust removal</p>
                <p>Consistent sizing for web, Amazon, or Instagram</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Annotated scene canvas */}
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <div className="flex flex-wrap items-center gap-1">
                  {uniqueClasses.map((cls) => {
                    const active = activeClass === cls;
                    return (
                      <button
                        key={cls}
                        type="button"
                        onClick={() => setActiveClass(cls)}
                        className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                          active
                            ? "bg-zinc-950 text-white"
                            : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950"
                        }`}
                      >
                        {cls}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setShowBoxes((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-700 border border-zinc-200 rounded-md hover:bg-zinc-50 cursor-pointer whitespace-nowrap shrink-0"
                >
                  {showBoxes ? (
                    <>
                      <EyeOff className="w-3.5 h-3.5" />
                      Hide boxes
                    </>
                  ) : (
                    <>
                      <Eye className="w-3.5 h-3.5" />
                      Show boxes
                    </>
                  )}
                </button>
              </div>

              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-zinc-200 bg-zinc-100">
                <SmartImage
                  src={STUDIO_IMAGES.annotationScene}
                  alt="Urban crosswalk scene with interactive computer vision bounding boxes"
                  fallbackTitle="Urban Crosswalk Annotation Sample"
                  className="w-full h-full object-cover"
                />

                {showBoxes &&
                  filteredBoxes.map((box) => {
                    const isSelected = box.id === selectedBoxId;
                    return (
                      <button
                        key={box.id}
                        type="button"
                        onClick={() => setSelectedBoxId(box.id)}
                        onMouseEnter={() => setSelectedBoxId(box.id)}
                        style={{
                          left: `${box.left}%`,
                          top: `${box.top}%`,
                          width: `${box.width}%`,
                          height: `${box.height}%`,
                          borderColor: box.color,
                          backgroundColor: isSelected
                            ? `${box.color}28`
                            : `${box.color}12`,
                        }}
                        className={`absolute border-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                          isSelected ? "z-20" : "z-10"
                        }`}
                        aria-label={`Inspect ${box.label} bounding box`}
                      >
                        <span
                          style={{ backgroundColor: box.color }}
                          className="absolute -top-5 left-[-2px] px-1.5 py-0.5 text-[10px] font-mono font-medium text-white whitespace-nowrap leading-none"
                        >
                          {box.label} {box.confidence}
                        </span>
                      </button>
                    );
                  })}
              </div>

              <p className="mt-3 text-xs text-zinc-500 tabular-nums">
                Showing {filteredBoxes.length} labeled instances · Click or hover any box
                to inspect its class coordinates.
              </p>
            </div>

            {/* Selected object + JSON/YOLO output */}
            <div className="lg:col-span-4 space-y-5">
              <div className="border-t border-b border-zinc-200 py-4">
                <p className="text-xs text-zinc-500">Selected object</p>
                <div className="mt-1 flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-xl font-bold text-zinc-950">
                    {selectedBox.label}
                  </h3>
                  <span className="font-mono text-xs text-zinc-600 tabular-nums">
                    class_id {selectedBox.classId} · {selectedBox.confidence}
                  </span>
                </div>
                <p className="mt-2 text-xs text-zinc-600 leading-relaxed">
                  {selectedBox.notes}
                </p>
                <p className="mt-2 font-mono text-[11px] text-zinc-500 tabular-nums">
                  x {selectedBox.left.toFixed(1)}% · y {selectedBox.top.toFixed(1)}% · w{" "}
                  {selectedBox.width.toFixed(1)}% · h {selectedBox.height.toFixed(1)}%
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="inline-flex items-center gap-1 p-0.5 bg-zinc-100 rounded-md">
                    <button
                      type="button"
                      onClick={() => setExportFormat("json")}
                      className={`px-2.5 py-1 text-xs font-mono rounded transition-colors cursor-pointer ${
                        exportFormat === "json"
                          ? "bg-white text-zinc-950 shadow-sm"
                          : "text-zinc-600 hover:text-zinc-950"
                      }`}
                    >
                      COCO JSON
                    </button>
                    <button
                      type="button"
                      onClick={() => setExportFormat("yolo")}
                      className={`px-2.5 py-1 text-xs font-mono rounded transition-colors cursor-pointer ${
                        exportFormat === "yolo"
                          ? "bg-white text-zinc-950 shadow-sm"
                          : "text-zinc-600 hover:text-zinc-950"
                      }`}
                    >
                      YOLO TXT
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopySnippet}
                    className="inline-flex items-center gap-1 text-xs font-medium text-zinc-600 hover:text-zinc-950 cursor-pointer"
                  >
                    {copiedCode ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <pre className="p-4 rounded-xl bg-zinc-950 text-zinc-100 font-mono text-[11px] leading-relaxed overflow-x-auto max-h-[260px] tabular-nums">
                  {exportSnippet}
                </pre>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
