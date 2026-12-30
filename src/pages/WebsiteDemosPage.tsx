import { ExternalLink, MapPin, Phone, User } from "lucide-react";
import { DemoPageLayout } from "../components/DemoPageLayout";
import { SmartImage } from "../components/SmartImage";
import {
  SERVICES,
  STUDIO_IMAGES,
  type DemoRoute,
  type ServiceItem,
} from "../data/studioData";

interface WebsiteDemosPageProps {
  onNavigate: (route: DemoRoute) => void;
  onRequestService: (service: ServiceItem) => void;
}

const CUSTOMER_WEBSITES = [
  {
    name: "IronHouse Gym",
    category: "Fitness Club",
    owner: "Ragveer Singh",
    phone: "8756xxx985",
    address: "Plot 14, Block C, Sector 18, Dwarka, New Delhi – 110075",
    image: STUDIO_IMAGES.demoGym,
    href: "/sites/ironhouse-gym.html",
  },
  {
    name: "Kala Roast Café",
    category: "Coffee Shop & Bakery",
    owner: "Meera Nair",
    phone: "9812xxx430",
    address: "Shop 7, Ground Floor, Hauz Khas Village, New Delhi – 110016",
    image: STUDIO_IMAGES.demoCafe,
    href: "/sites/kala-roast-cafe.html",
  },
  {
    name: "Pixel Arena Gaming Hub",
    category: "Gaming Hub",
    owner: "Karan Malhotra",
    phone: "9871xxx642",
    address: "2nd Floor, Building 24, Hudson Lane, GTB Nagar, New Delhi – 110009",
    image: STUDIO_IMAGES.demoGamingHub,
    href: "/sites/pixel-arena.html",
  },
] as const;

export function WebsiteDemosPage({
  onNavigate,
  onRequestService,
}: WebsiteDemosPageProps) {
  const webService =
    SERVICES.find((s) => s.inquiryTopic === "Web Development") ?? SERVICES[6];

  return (
    <DemoPageLayout
      currentRoute="/demos/websites"
      onNavigate={onNavigate}
      title="Customer websites"
      subtitle="Three separate standalone websites built for a gym, a café, and a gaming hub. Click any link below to open that customer’s real website in a new tab."
      ctaLabel="Request a Website"
      onCtaClick={() => onRequestService(webService)}
    >
      <div className="space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CUSTOMER_WEBSITES.map((site) => (
            <article
              key={site.href}
              className="bg-white rounded-2xl border border-zinc-200 overflow-hidden flex flex-col hover:border-zinc-400 transition-colors"
            >
              <a
                href={site.href}
                target="_blank"
                rel="noopener noreferrer"
                className="aspect-[16/10] w-full bg-zinc-100 overflow-hidden block"
                aria-label={`Open ${site.name} in a new tab`}
              >
                <SmartImage
                  src={site.image}
                  alt={site.name}
                  fallbackTitle={site.name}
                  className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-300"
                />
              </a>

              <div className="p-5 flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-zinc-500">{site.category}</p>
                    <h2 className="mt-0.5 font-display text-xl font-bold text-zinc-950">
                      {site.name}
                    </h2>
                  </div>

                  <div className="space-y-1.5 text-xs text-zinc-600 pt-1">
                    <p className="flex items-center gap-2">
                      <User className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                      <span>
                        <span className="font-medium text-zinc-800">{site.owner}</span>
                      </span>
                    </p>
                    <p className="flex items-center gap-2 tabular-nums">
                      <Phone className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                      <span className="font-mono text-zinc-800">{site.phone}</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <MapPin className="w-3.5 h-3.5 text-zinc-400 shrink-0 mt-0.5" />
                      <span>{site.address}</span>
                    </p>
                  </div>
                </div>

                <a
                  href={site.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 w-full px-4 py-2.5 text-sm font-medium text-white bg-zinc-950 rounded-lg hover:bg-blue-600 transition-colors whitespace-nowrap"
                >
                  Open Website
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-zinc-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-display text-lg font-bold text-zinc-950">
              Want a separate website like these for your firm?
            </p>
            <p className="text-sm text-zinc-600">
              Starting from ₹2,999 · Clean, fast, and tailored with your name, number, and address.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onRequestService(webService)}
            className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Request Website
          </button>
        </div>
      </div>
    </DemoPageLayout>
  );
}
