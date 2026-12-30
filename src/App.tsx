import { useCallback, useEffect, useState } from "react";
import { BuddyWidget } from "./components/BuddyWidget";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { InteractiveDemos } from "./components/InteractiveDemos";
import { Navbar } from "./components/Navbar";
import { PortfolioGrid } from "./components/PortfolioGrid";
import { ServiceRequestModal } from "./components/ServiceRequestModal";
import { ServicesSection } from "./components/ServicesSection";
import { type DemoRoute, type ServiceItem } from "./data/studioData";
import { LogoDemosPage } from "./pages/LogoDemosPage";
import { PhotoEditDemosPage } from "./pages/PhotoEditDemosPage";
import { VideoEditDemosPage } from "./pages/VideoEditDemosPage";
import { WebsiteDemosPage } from "./pages/WebsiteDemosPage";

const VALID_ROUTES: DemoRoute[] = [
  "/",
  "/demos/photo-edits",
  "/demos/video-edits",
  "/demos/logos",
  "/demos/websites",
];

function getInitialRoute(): DemoRoute {
  const path = window.location.pathname;
  return VALID_ROUTES.includes(path as DemoRoute) ? (path as DemoRoute) : "/";
}

export default function App() {
  const [route, setRoute] = useState<DemoRoute>(getInitialRoute);
  const [selectedTopic, setSelectedTopic] = useState("Web Development");
  const [activeRequestService, setActiveRequestService] =
    useState<ServiceItem | null>(null);
  const [buddyOpen, setBuddyOpen] = useState(false);
  const [queuedPrompt, setQueuedPrompt] = useState<string | null>(null);

  const navigate = useCallback((nextRoute: DemoRoute) => {
    if (window.location.pathname !== nextRoute) {
      window.history.pushState({}, "", nextRoute);
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0 });
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setRoute(getInitialRoute());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const handleInquireAbout = (topic: string) => {
    setSelectedTopic(topic);
    if (route !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      }, 120);
      return;
    }
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleOpenBuddy = (initialPrompt?: string) => {
    if (initialPrompt) {
      setQueuedPrompt(initialPrompt);
    }
    setBuddyOpen(true);
  };

  let pageContent: React.ReactNode;
  if (route === "/demos/photo-edits") {
    pageContent = (
      <PhotoEditDemosPage
        onNavigate={navigate}
        onRequestService={setActiveRequestService}
      />
    );
  } else if (route === "/demos/video-edits") {
    pageContent = (
      <VideoEditDemosPage
        onNavigate={navigate}
        onRequestService={setActiveRequestService}
      />
    );
  } else if (route === "/demos/logos") {
    pageContent = (
      <LogoDemosPage
        onNavigate={navigate}
        onRequestService={setActiveRequestService}
      />
    );
  } else if (route === "/demos/websites") {
    pageContent = (
      <WebsiteDemosPage
        onNavigate={navigate}
        onRequestService={setActiveRequestService}
      />
    );
  } else {
    pageContent = (
      <div className="min-h-screen bg-[#fafafa] text-zinc-950 flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Hero onOpenBuddy={handleOpenBuddy} />
          <PortfolioGrid
            onInquireAbout={handleInquireAbout}
            onNavigate={navigate}
          />
          <InteractiveDemos />
          <ServicesSection
            onRequestService={setActiveRequestService}
            onAskBuddy={handleOpenBuddy}
            onNavigate={navigate}
          />
          <ContactSection selectedTopic={selectedTopic} />
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <>
      {pageContent}
      <ServiceRequestModal
        service={activeRequestService}
        onClose={() => setActiveRequestService(null)}
      />
      <BuddyWidget
        open={buddyOpen}
        onToggle={setBuddyOpen}
        queuedPrompt={queuedPrompt}
        onClearQueuedPrompt={() => setQueuedPrompt(null)}
      />
    </>
  );
}
