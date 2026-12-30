import { useEffect, useRef, useState } from "react";
import { Check, Copy, MessageCircle, X } from "lucide-react";
import {
  CONTACT,
  DESIGN_STYLES,
  type ServiceItem,
} from "../data/studioData";

interface ServiceRequestModalProps {
  service: ServiceItem | null;
  onClose: () => void;
}

export function ServiceRequestModal({
  service,
  onClose,
}: ServiceRequestModalProps) {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [designStyle, setDesignStyle] = useState<string>(DESIGN_STYLES[0]);
  const [designLook, setDesignLook] = useState("");
  const [otherDetails, setOtherDetails] = useState("");
  const [validationError, setValidationError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [sentNotice, setSentNotice] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!service) return;
    setValidationError(null);
    setSentNotice(false);
    setCopied(false);
    setTimeout(() => nameRef.current?.focus(), 60);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [service, onClose]);

  if (!service) return null;

  const cleanName = name.trim();
  const cleanMobile = mobile.trim();
  const cleanLook = designLook.trim();
  const cleanOther = otherDetails.trim();

  const readyPrompt = [
    `Hi Ankush, I would like to request: *${service.title}*`,
    `Listed Starting Price: ${service.price} (${service.priceNote})`,
    ``,
    `Name: ${cleanName || "[Your Name]"}`,
    `Mobile No: ${cleanMobile || "[Your Mobile Number]"}`,
    `Preferred Design Style: ${designStyle}`,
    `How I want it to look: ${cleanLook || "Will share references on WhatsApp"}`,
    `Other Details: ${cleanOther || "None added yet"}`,
  ].join("\n");

  const whatsappUrl = `https://wa.me/${CONTACT.whatsappDigits}?text=${encodeURIComponent(
    readyPrompt
  )}`;

  const isFormValid = cleanName.length >= 2 && cleanMobile.replace(/\D/g, "").length >= 10;

  const handleRequestClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!isFormValid) {
      e.preventDefault();
      if (cleanName.length < 2) {
        setValidationError("Please enter your name before sending the request.");
      } else {
        setValidationError("Please enter a valid 10-digit mobile number.");
      }
      return;
    }
    setValidationError(null);
    setSentNotice(true);
  };

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(readyPrompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-zinc-950/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="request-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl border border-zinc-200 shadow-2xl w-full max-w-xl max-h-[92vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 border-b border-zinc-200 flex items-start justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <p className="text-xs text-zinc-500 tabular-nums">
              Service request <span aria-hidden="true">·</span> Starting from{" "}
              <span className="font-medium text-zinc-900">{service.price}</span>
              {service.trending ? (
                <>
                  {" "}
                  <span aria-hidden="true">·</span>{" "}
                  <span className="font-medium text-blue-600">Trending</span>
                </>
              ) : null}
            </p>
            <h3
              id="request-modal-title"
              className="mt-0.5 font-display text-xl font-bold text-zinc-950 truncate"
            >
              {service.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-lg border border-zinc-200 text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 flex items-center justify-center shrink-0 cursor-pointer"
            aria-label="Close request form"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto px-5 sm:px-6 py-5 space-y-5">
          {/* Name & Mobile */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="req-name"
                className="block text-xs font-medium text-zinc-700 mb-1.5"
              >
                Your name <span className="text-red-600">*</span>
              </label>
              <input
                ref={nameRef}
                id="req-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (validationError) setValidationError(null);
                }}
                placeholder="e.g. Rohan Verma"
                className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 border border-zinc-200 rounded-lg text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
              />
            </div>

            <div>
              <label
                htmlFor="req-mobile"
                className="block text-xs font-medium text-zinc-700 mb-1.5"
              >
                Mobile number <span className="text-red-600">*</span>
              </label>
              <input
                id="req-mobile"
                type="tel"
                inputMode="numeric"
                value={mobile}
                onChange={(e) => {
                  setMobile(e.target.value);
                  if (validationError) setValidationError(null);
                }}
                placeholder="10-digit mobile no."
                className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 border border-zinc-200 rounded-lg text-zinc-950 placeholder:text-zinc-400 font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
              />
            </div>
          </div>

          {/* Design style selector */}
          <div>
            <p className="text-xs font-medium text-zinc-700 mb-2">
              Preferred design style
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {DESIGN_STYLES.map((style) => {
                const active = designStyle === style;
                return (
                  <button
                    key={style}
                    type="button"
                    onClick={() => setDesignStyle(style)}
                    className={`px-3 py-2 text-xs font-medium rounded-lg border text-left transition-colors cursor-pointer ${
                      active
                        ? "bg-blue-600 border-blue-600 text-white"
                        : "bg-white border-zinc-200 text-zinc-700 hover:border-zinc-400 hover:text-zinc-950"
                    }`}
                  >
                    {style}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Specific design look */}
          <div>
            <label
              htmlFor="req-look"
              className="block text-xs font-medium text-zinc-700 mb-1.5"
            >
              How should the web, app, logo, ad, or image look?
            </label>
            <textarea
              id="req-look"
              rows={2}
              value={designLook}
              onChange={(e) => setDesignLook(e.target.value)}
              placeholder={service.designPlaceholder}
              className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 border border-zinc-200 rounded-lg text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 resize-y"
            />
          </div>

          {/* Other details */}
          <div>
            <label
              htmlFor="req-other"
              className="block text-xs font-medium text-zinc-700 mb-1.5"
            >
              Other details (quantity, deadline, business name, pages/features)
            </label>
            <textarea
              id="req-other"
              rows={2}
              value={otherDetails}
              onChange={(e) => setOtherDetails(e.target.value)}
              placeholder="Any deadline, budget note, or extra requirement..."
              className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 border border-zinc-200 rounded-lg text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 resize-y"
            />
          </div>

          {/* Live ready-prompt preview */}
          <div className="border-t border-zinc-200 pt-4">
            <div className="flex items-center justify-between mb-1.5">
              <p className="text-[11px] font-medium text-zinc-500">
                WhatsApp message preview (sent to {CONTACT.whatsappDisplay})
              </p>
              <button
                type="button"
                onClick={handleCopyPrompt}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-600 hover:text-zinc-950 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-600" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    Copy text
                  </>
                )}
              </button>
            </div>
            <pre className="p-3 rounded-lg bg-zinc-100 text-zinc-700 font-mono text-[11px] leading-relaxed whitespace-pre-wrap break-words">
              {readyPrompt}
            </pre>
          </div>

          {validationError && (
            <p
              role="alert"
              className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2"
            >
              {validationError}
            </p>
          )}

          {sentNotice && (
            <p
              role="status"
              className="text-xs text-zinc-700 bg-zinc-100 border border-zinc-200 rounded-lg px-3.5 py-2"
            >
              Opening WhatsApp with your ready request prompt for{" "}
              <span className="font-mono font-medium">{CONTACT.whatsappDisplay}</span>.
            </p>
          )}
        </div>

        {/* Sticky action footer below all details */}
        <div className="px-5 sm:px-6 py-4 bg-zinc-50 border-t border-zinc-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleRequestClick}
            className="inline-flex flex-1 items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            Request on WhatsApp ({CONTACT.whatsappDisplay})
          </a>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-3 text-sm font-medium text-zinc-700 bg-white border border-zinc-200 rounded-lg hover:bg-zinc-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
