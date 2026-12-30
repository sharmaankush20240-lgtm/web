import { useEffect, useState } from "react";
import { Check, Copy, Mail, MessageCircle } from "lucide-react";
import { CONTACT } from "../data/studioData";

interface ContactSectionProps {
  selectedTopic: string;
}

const SERVICE_OPTIONS = [
  "Photography",
  "Photo Edit",
  "Video Edit",
  "Image Annotation",
  "Logo Design",
  "Firm Ads Creation",
  "Web Development",
  "App Development",
  "Multiple / General",
];

export function ContactSection({ selectedTopic }: ContactSectionProps) {
  const [name, setName] = useState("");
  const [service, setService] = useState(selectedTopic || "Web Development");
  const [details, setDetails] = useState("");
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [handoffNotice, setHandoffNotice] = useState<string | null>(null);

  useEffect(() => {
    if (selectedTopic && SERVICE_OPTIONS.includes(selectedTopic)) {
      setService(selectedTopic);
    }
  }, [selectedTopic]);

  const copyValue = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      setCopiedField(null);
    }
  };

  const buildMessage = () => {
    const cleanName = name.trim() || "a visitor";
    const cleanDetails =
      details.trim() || "I would like to discuss project details, timeline, and pricing.";
    return `Hi Ankush, I'm ${cleanName}. I'm interested in ${service}.\n\n${cleanDetails}`;
  };

  const whatsappDraftUrl = `https://wa.me/${CONTACT.whatsappDigits}?text=${encodeURIComponent(buildMessage())}`;
  const emailDraftUrl = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`Project Inquiry: ${service}`)}&body=${encodeURIComponent(buildMessage())}`;

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    setHandoffNotice("Use the WhatsApp or Email button below to send your pre-filled brief.");
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 bg-white border-t border-zinc-200"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left: Direct contact info & socials */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-xs font-medium text-zinc-500 mb-2">
                Contact Ankush Studio · Direct reply
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-zinc-950 text-balance">
                Let’s talk about your project or website
              </h2>
              <p className="mt-3 text-[15px] text-zinc-600 leading-relaxed">
                Need photos edited, a reel cut, an image dataset annotated, or a custom
                website built? Send a quick message on WhatsApp or email.
              </p>
            </div>

            <div className="divide-y divide-zinc-200 border-t border-b border-zinc-200">
              {/* WhatsApp */}
              <div className="py-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs text-zinc-500">WhatsApp</p>
                  <a
                    href={CONTACT.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-0.5 inline-block font-mono text-base font-medium text-zinc-950 hover:text-blue-600 transition-colors tabular-nums"
                  >
                    {CONTACT.whatsappDisplay}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue("wa", CONTACT.whatsappDisplay)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-700 border border-zinc-200 rounded-md hover:bg-zinc-50 shrink-0 cursor-pointer"
                  aria-label="Copy WhatsApp number"
                >
                  {copiedField === "wa" ? (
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

              {/* Email */}
              <div className="py-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs text-zinc-500">Email</p>
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="mt-0.5 block text-sm sm:text-[15px] font-medium text-zinc-950 hover:text-blue-600 transition-colors truncate"
                  >
                    {CONTACT.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue("email", CONTACT.email)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-700 border border-zinc-200 rounded-md hover:bg-zinc-50 shrink-0 cursor-pointer"
                  aria-label="Copy email address"
                >
                  {copiedField === "email" ? (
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

              {/* Social display row as requested */}
              <div className="py-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs text-zinc-500">
                    Follow us on Instagram &amp; Facebook
                  </p>
                  <p className="mt-0.5 font-medium text-sm sm:text-[15px] text-zinc-950">
                    @{CONTACT.instagramHandle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue("insta", `@${CONTACT.instagramHandle}`)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-700 border border-zinc-200 rounded-md hover:bg-zinc-50 shrink-0 cursor-pointer"
                  aria-label="Copy Instagram handle"
                >
                  {copiedField === "insta" ? (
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
            </div>
          </div>

          {/* Right: Simple direct inquiry form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSendWhatsApp}
              className="bg-[#fafafa] rounded-2xl border border-zinc-200 p-6 sm:p-8 space-y-5"
            >
              <div>
                <h3 className="font-display text-xl font-bold text-zinc-950">
                  Send a quick project brief
                </h3>
                <p className="mt-1 text-xs text-zinc-500">
                  Prepares your message directly for WhatsApp or email—no account required.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="brief-name"
                    className="block text-xs font-medium text-zinc-700 mb-1.5"
                  >
                    Your name
                  </label>
                  <input
                    id="brief-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rohan Verma"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-zinc-200 rounded-lg text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
                  />
                </div>

                <div>
                  <label
                    htmlFor="brief-service"
                    className="block text-xs font-medium text-zinc-700 mb-1.5"
                  >
                    Service needed
                  </label>
                  <select
                    id="brief-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-zinc-200 rounded-lg text-zinc-950 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="brief-details"
                  className="block text-xs font-medium text-zinc-700 mb-1.5"
                >
                  Project details
                </label>
                <textarea
                  id="brief-details"
                  rows={4}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Share rough photo/video count, dataset size, or what kind of website you need along with your deadline..."
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-zinc-200 rounded-lg text-zinc-950 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 resize-y"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={whatsappDraftUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    setHandoffNotice(`Opening WhatsApp chat for ${CONTACT.whatsappDisplay}.`)
                  }
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" />
                  Send on WhatsApp
                </a>

                <a
                  href={emailDraftUrl}
                  onClick={() =>
                    setHandoffNotice(`Opening email draft to ${CONTACT.email}.`)
                  }
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-zinc-800 bg-white border border-zinc-200 rounded-lg hover:bg-zinc-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Mail className="w-4 h-4" />
                  Draft Email
                </a>
              </div>

              {handoffNotice && (
                <p className="text-xs text-zinc-600" role="status">
                  {handoffNotice}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
