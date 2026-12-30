import { ArrowUpRight, ExternalLink, TrendingUp } from "lucide-react";
import { SERVICES, type DemoRoute, type ServiceItem } from "../data/studioData";

interface ServicesSectionProps {
  onRequestService: (service: ServiceItem) => void;
  onAskBuddy: (question: string) => void;
  onNavigate: (route: DemoRoute) => void;
}

export function ServicesSection({
  onRequestService,
  onAskBuddy,
  onNavigate,
}: ServicesSectionProps) {
  return (
    <section id="services" className="py-16 sm:py-24">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium text-zinc-500 mb-2">
            Services &amp; starting prices · Student-friendly rates
          </p>
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-zinc-950 text-balance">
            Eight services for brands, creators, firms &amp; student projects
          </h2>
          <p className="mt-3 text-[15px] text-zinc-600 leading-relaxed">
            Open the dedicated demo page beneath Photo Edit, Video Edit, Logo Design, or
            Web &amp; App Development—or tap Request under any price to send your brief
            straight to WhatsApp.
          </p>
        </div>

        <div className="border-t border-zinc-200 divide-y divide-zinc-200">
          {SERVICES.map((service) => (
            <div
              key={service.number}
              className={`py-7 sm:py-8 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-start ${
                service.trending
                  ? "bg-blue-50/45 -mx-4 px-4 sm:-mx-6 sm:px-6 rounded-xl border-b-0 my-1"
                  : ""
              }`}
            >
              <div className="md:col-span-4 flex items-baseline gap-4">
                <span className="font-mono text-xs text-zinc-400 tabular-nums shrink-0">
                  {service.number}.
                </span>
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-zinc-950">
                    {service.title}
                  </h3>
                  <p className="mt-1 text-xs text-zinc-500">
                    {service.trending ? (
                      <>
                        <span className="inline-flex items-center gap-1 font-medium text-blue-600">
                          <TrendingUp className="w-3.5 h-3.5" aria-hidden="true" />
                          Trending
                        </span>
                        <span aria-hidden="true"> · </span>
                      </>
                    ) : null}
                    {service.turnaround}
                  </p>
                  {service.demoRoute && service.demoLabel && (
                    <button
                      type="button"
                      onClick={() => onNavigate(service.demoRoute!)}
                      className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-blue-700 bg-white border border-blue-200 rounded-md hover:bg-blue-50 hover:border-blue-400 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {service.demoLabel}
                      <ExternalLink className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>

              <div className="md:col-span-5">
                <p className="text-sm text-zinc-700 leading-relaxed">
                  {service.summary}
                </p>
                <p className="mt-2 text-xs text-zinc-500">{service.deliverables}</p>
              </div>

              <div className="md:col-span-3 flex flex-row md:flex-col items-center md:items-end justify-between gap-3">
                <div className="md:text-right">
                  <p className="font-display text-xl sm:text-2xl font-bold text-zinc-950 tabular-nums leading-none">
                    {service.price}
                  </p>
                  <p className="mt-1 text-[11px] text-zinc-500">
                    {service.priceNote}
                  </p>
                </div>

                <div className="flex items-center md:items-end md:flex-col gap-3 md:gap-1.5">
                  <button
                    type="button"
                    onClick={() => onRequestService(service)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-zinc-950 rounded-lg hover:bg-blue-600 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Request
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onAskBuddy(
                        `Tell me about your ${service.title} service (starting from ${service.price}) and how to request it.`
                      )
                    }
                    className="text-xs text-zinc-500 hover:text-zinc-900 underline underline-offset-4 decoration-zinc-300 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Ask Buddy
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 text-xs text-zinc-500">
          Note: Final price is confirmed on WhatsApp after reviewing your quantity, file
          size, number of screens/pages, or custom revision needs.
        </p>
      </div>
    </section>
  );
}
