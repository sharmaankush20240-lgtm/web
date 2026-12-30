export const CONTACT = {
  studioName: "Ankush Studio",
  founderName: "Ankush Sharma",
  whatsappDigits: "918287639125",
  whatsappDisplay: "8287639125",
  whatsappFormatted: "+91 82876 39125",
  email: "sharma.ankush20230@gmail.com",
  instagramHandle: "itzankush_sa",
  whatsappUrl:
    "https://wa.me/918287639125?text=Hi%20Ankush%2C%20I%20found%20your%20studio%20website%20and%20would%20like%20to%20discuss%20a%20project.",
} as const;

export const STUDIO_IMAGES = {
  heroDesk: "/src/assets/images/hero_studio_desk_1798596145184.jpg",
  productPhoto: "/src/assets/images/work_product_photo_1798596146588.jpg",
  photoEdit: "/src/assets/images/work_photo_edit_1798596145426.jpg",
  videoReel: "/src/assets/images/work_video_reel_1798596146195.jpg",
  annotationScene: "/src/assets/images/work_annotation_scene_1798596146670.jpg",
  webShowcase: "/src/assets/images/work_web_showcase_1798596147985.jpg",
  demoGym: "/src/assets/images/demo_gym_web_1798597985138.jpg",
  demoCafe: "/src/assets/images/demo_cafe_web_1798597986233.jpg",
  demoClinic: "/src/assets/images/demo_clinic_web_1798597985751.jpg",
  demoLogoCard: "/src/assets/images/demo_logo_brand1_1798597986406.jpg",
  demoVideoCoffee: "/src/assets/images/demo_video_edit1_1798597986144.jpg",
  demoPhotoSteps: "/src/assets/images/demo_photo_edit2_1798597987772.jpg",
  demoGamingHub: "/src/assets/images/demo_gaming_hub_1798598448159.jpg",
} as const;

export type DemoRoute =
  | "/"
  | "/demos/photo-edits"
  | "/demos/video-edits"
  | "/demos/logos"
  | "/demos/websites";

export type WorkCategory =
  | "All"
  | "Photography"
  | "Photo Edit"
  | "Video Edit"
  | "Annotation"
  | "Web Dev";

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<WorkCategory, "All">;
  subtitle: string;
  meta: string;
  year: string;
  image: string;
  aspect: string;
  featured?: boolean;
  description: string;
  deliverables: string;
  tools: string;
  exif?: string;
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "editorial-color-grade",
    title: "Architectural Golden-Hour Portrait",
    category: "Photo Edit",
    subtitle: "RAW color grading, highlight recovery, and natural skin cleanup",
    meta: "Photo Edit · Portrait Series",
    year: "2026",
    image: STUDIO_IMAGES.photoEdit,
    aspect: "aspect-[4/3]",
    featured: true,
    description:
      "Balanced strong late-afternoon sunlight against deep concrete shadows while keeping skin tones accurate and natural. Delivered in full print resolution plus social-ready crops.",
    deliverables: "24 edited JPG & TIFF masters · 4:5 Instagram crops",
    tools: "Lightroom Classic · Photoshop",
    exif: "50mm · f/2.0 · 1/640s · ISO 160",
  },
  {
    id: "product-limestone",
    title: "Minimalist Product Still Life",
    category: "Photography",
    subtitle: "Clean directional daylight setup for catalog and store pages",
    meta: "Photography · Commercial",
    year: "2026",
    image: STUDIO_IMAGES.productPhoto,
    aspect: "aspect-[4/3]",
    description:
      "Shot matte ceramic and brushed aluminum products on cool stone to create sharp, distraction-free e-commerce listings with consistent contact shadows.",
    deliverables: "18 studio frames · web-optimized WebP & PNG",
    tools: "Mirrorless 35mm · Diffused Key Light",
    exif: "35mm · f/5.6 · 1/125s · ISO 100",
  },
  {
    id: "dusk-showreel-frame",
    title: "Night Overpass Motion Reel",
    category: "Video Edit",
    subtitle: "Paced blue-hour sequence with sound sync and color matching",
    meta: "Video Edit · Short-Form Reel",
    year: "2026",
    image: STUDIO_IMAGES.videoReel,
    aspect: "aspect-[16/9]",
    description:
      "Edited raw dusk driving footage into a crisp 30-second promo cut with speed ramps, wet-road cobalt/amber color grading, and layered audio transitions.",
    deliverables: "9:16 vertical reel · 16:9 YouTube cut · 4K H.264",
    tools: "DaVinci Resolve · Premiere Pro",
    exif: "24fps · Anamorphic Grade · 4K",
  },
  {
    id: "street-dataset-labeling",
    title: "Urban Crosswalk Detection Set",
    category: "Annotation",
    subtitle: "Tight bounding boxes across vehicles, cyclists, and pedestrians",
    meta: "Image Annotation · Computer Vision",
    year: "2026",
    image: STUDIO_IMAGES.annotationScene,
    aspect: "aspect-[4/3]",
    description:
      "Labeled multi-class street scenes with consistent margin accuracy for object-detection training sets. Every frame is double-checked for occluded objects and class rules.",
    deliverables: "COCO JSON · YOLO TXT · Pascal VOC XML",
    tools: "CVAT · Label Studio · QA Checklist",
    exif: "7 Objects · 6 Classes · Multi-Format",
  },
  {
    id: "small-biz-web-layout",
    title: "Responsive Studio & Business Site",
    category: "Web Dev",
    subtitle: "Fast, mobile-ready websites built for portfolios and local brands",
    meta: "Web Development · Custom Build",
    year: "2026",
    image: STUDIO_IMAGES.webShowcase,
    aspect: "aspect-[4/3]",
    description:
      "Clean, readable websites designed so customers can browse work, ask quick questions, and contact you directly on WhatsApp or email without friction.",
    deliverables: "Responsive UI · Contact handoff · SEO setup",
    tools: "React · TypeScript · Tailwind CSS",
    exif: "Desktop & Mobile · Fast Static Load",
  },
  {
    id: "student-desk-workflow",
    title: "Behind the Edit Workflow",
    category: "Photography",
    subtitle: "Natural window-light documentation of creative production",
    meta: "Photography · Editorial",
    year: "2026",
    image: STUDIO_IMAGES.heroDesk,
    aspect: "aspect-[4/3]",
    description:
      "Documentary photography capturing the desk setup, color curves, and camera gear behind everyday student-led freelance projects.",
    deliverables: "Editorial hero frames · Press kit images",
    tools: "35mm Prime · Natural Daylight",
    exif: "35mm · f/2.8 · 1/250s · ISO 200",
  },
];

export const WORK_FILTERS: WorkCategory[] = [
  "All",
  "Photography",
  "Photo Edit",
  "Video Edit",
  "Annotation",
  "Web Dev",
];

export interface ServiceItem {
  number: string;
  title: string;
  price: string;
  priceNote: string;
  turnaround: string;
  trending?: boolean;
  summary: string;
  deliverables: string;
  inquiryTopic: string;
  designPlaceholder: string;
  demoRoute?: DemoRoute;
  demoLabel?: string;
}

export const DESIGN_STYLES = [
  "Minimal & Clean",
  "Bold & Modern",
  "Corporate & Professional",
  "Luxury / Dark Theme",
  "Vibrant & Creative",
  "Traditional / Classic",
] as const;

export const SERVICES: ServiceItem[] = [
  {
    number: "01",
    title: "Photography & Photos",
    price: "₹499",
    priceNote: "Starting per session",
    turnaround: "2–4 days delivery",
    summary:
      "Product frames, portraits, campus shoots, and clean brand imagery captured with balanced lighting and sharp composition.",
    deliverables: "High-res JPG · WebP exports · Social aspect crops",
    inquiryTopic: "Photography",
    designPlaceholder: "Describe the lighting, background mood, or reference photos you like...",
    demoRoute: "/demos/photo-edits",
    demoLabel: "View Photo Demos",
  },
  {
    number: "02",
    title: "Photo Editing & Retouching",
    price: "₹99",
    priceNote: "Starting per photo",
    turnaround: "24–48 hours",
    summary:
      "Color grading, background removal, exposure fixes, object cleanup, and consistent lookbooks for shops and creators.",
    deliverables: "Before/after review · Print & social masters · Batch grading",
    inquiryTopic: "Photo Edit",
    designPlaceholder: "Describe color tone, background style, or retouching look you want...",
    demoRoute: "/demos/photo-edits",
    demoLabel: "Open Photo Edit Demos",
  },
  {
    number: "03",
    title: "Video Editing & Reels",
    price: "₹499",
    priceNote: "Starting per reel / short",
    turnaround: "2–4 days",
    summary:
      "Crisp cuts for Instagram Reels, YouTube Shorts, event recaps, and promo clips with smooth pacing, captions, and sound sync.",
    deliverables: "9:16 vertical · 16:9 widescreen · 4K/1080p MP4",
    inquiryTopic: "Video Edit",
    designPlaceholder: "Describe pacing, caption style, music mood, or sample reel you like...",
    demoRoute: "/demos/video-edits",
    demoLabel: "Open Video Edit Demos",
  },
  {
    number: "04",
    title: "Image Annotation & Labeling",
    price: "₹2",
    priceNote: "Starting per image",
    turnaround: "Sample batch first",
    summary:
      "Accurate bounding boxes, class tagging, and segmentation masks for college AI projects, startups, and research datasets.",
    deliverables: "YOLO TXT · COCO JSON · CSV · QA review",
    inquiryTopic: "Image Annotation",
    designPlaceholder: "Mention object classes, label format (YOLO/COCO/CSV), and guidelines...",
  },
  {
    number: "05",
    title: "Logo Design",
    price: "₹399",
    priceNote: "Starting per logo",
    turnaround: "2–3 days",
    summary:
      "Clean, memorable brand marks, wordmarks, and social profile icons tailored for startups, shops, creators, and college clubs.",
    deliverables: "PNG (transparent) · High-res JPG · Color & monochrome versions",
    inquiryTopic: "Logo Design",
    designPlaceholder: "Mention brand name, preferred colors, icon idea, or font vibe...",
    demoRoute: "/demos/logos",
    demoLabel: "Open Logo Design Demos",
  },
  {
    number: "06",
    title: "Firm Ads Creation",
    price: "₹699",
    priceNote: "Starting per ad campaign creative",
    turnaround: "1–3 days",
    trending: true,
    summary:
      "Eye-catching promotional posters, Instagram/Facebook ad creatives, banner ads, and short promo video ads designed to bring customers to your business.",
    deliverables: "Feed & Story sizes · Ad copy layout · Print & digital exports",
    inquiryTopic: "Firm Ads Creation",
    designPlaceholder: "Mention your firm name, offer/message, platform (Insta/FB/print), and visual look...",
    demoRoute: "/demos/video-edits",
    demoLabel: "See Ad & Reel Demos",
  },
  {
    number: "07",
    title: "Web Development",
    price: "₹2,999",
    priceNote: "Starting per website",
    turnaround: "1–3 weeks",
    summary:
      "Clean business websites, student portfolios, and landing pages with direct WhatsApp and email contact flows. Reach out to plan your site.",
    deliverables: "Mobile responsive · Fast loading · Contact & social setup",
    inquiryTopic: "Web Development",
    designPlaceholder: "Describe how your website should look, color palette, sections, or example sites...",
    demoRoute: "/demos/websites",
    demoLabel: "View Customer Websites",
  },
  {
    number: "08",
    title: "App Development",
    price: "₹5,999",
    priceNote: "Starting per app MVP",
    turnaround: "2–5 weeks",
    summary:
      "Custom Android and cross-platform business apps, booking tools, catalogs, and student project apps built with clean modern interfaces.",
    deliverables: "UI screens · Core app build · Testing & handoff guide",
    inquiryTopic: "App Development",
    designPlaceholder: "Describe app screens, user flow, theme colors, and must-have features...",
    demoRoute: "/demos/websites",
    demoLabel: "See Mobile UI Demos",
  },
];

export interface AnnotationBox {
  id: string;
  label: "Car" | "SUV" | "Pedestrian" | "Cyclist" | "Traffic Signal" | "Walk Signal";
  classId: number;
  confidence: string;
  left: number;
  top: number;
  width: number;
  height: number;
  color: string;
  notes: string;
}

// Measured directly against work_annotation_scene_1798596146670.jpg (4:3 frame)
export const ANNOTATION_BOXES: AnnotationBox[] = [
  {
    id: "box-signal",
    label: "Traffic Signal",
    classId: 9,
    confidence: "0.97",
    left: 9.2,
    top: 13.8,
    width: 13.6,
    height: 16.0,
    color: "#2563EB",
    notes: "Overhead multi-aspect signal head facing oncoming traffic",
  },
  {
    id: "box-walk-signal",
    label: "Walk Signal",
    classId: 10,
    confidence: "0.96",
    left: 6.9,
    top: 30.2,
    width: 5.8,
    height: 7.4,
    color: "#0D9488",
    notes: "Active pedestrian don't-walk hand indicator",
  },
  {
    id: "box-sedan",
    label: "Car",
    classId: 2,
    confidence: "0.99",
    left: 17.5,
    top: 51.2,
    width: 19.6,
    height: 13.9,
    color: "#2563EB",
    notes: "White compact sedan entering crosswalk lane",
  },
  {
    id: "box-suv",
    label: "SUV",
    classId: 7,
    confidence: "0.98",
    left: 36.9,
    top: 48.6,
    width: 21.4,
    height: 14.9,
    color: "#D97706",
    notes: "Dark navy SUV yielding before zebra crossing",
  },
  {
    id: "box-ped-1",
    label: "Pedestrian",
    classId: 0,
    confidence: "0.98",
    left: 57.1,
    top: 50.0,
    width: 6.5,
    height: 19.6,
    color: "#E11D48",
    notes: "Crossing pedestrian walking eastbound",
  },
  {
    id: "box-ped-2",
    label: "Pedestrian",
    classId: 0,
    confidence: "0.99",
    left: 63.7,
    top: 47.4,
    width: 6.4,
    height: 22.8,
    color: "#E11D48",
    notes: "Crossing pedestrian wearing dark hoodie and backpack",
  },
  {
    id: "box-cyclist",
    label: "Cyclist",
    classId: 1,
    confidence: "0.97",
    left: 78.6,
    top: 47.1,
    width: 14.0,
    height: 23.6,
    color: "#7C3AED",
    notes: "Rider and bicycle grouped as moving cyclist instance",
  },
];

export const EDIT_LOOK_PRESETS = [
  {
    id: "editorial",
    label: "Editorial Warm",
    description: "Balanced highlights, rich contrast, subtle amber warmth",
    editedFilter: "contrast(1.1) saturate(1.12) brightness(1.02)",
    rawFilter: "saturate(0.55) contrast(0.84) brightness(0.92)",
  },
  {
    id: "crisp",
    label: "Clean Daylight",
    description: "Bright neutral tones tuned for retail & LinkedIn portraits",
    editedFilter: "contrast(1.05) saturate(1.03) brightness(1.08) hue-rotate(-3deg)",
    rawFilter: "saturate(0.55) contrast(0.84) brightness(0.92)",
  },
  {
    id: "film",
    label: "Muted Film",
    description: "Softer blacks and timeless documentary texture",
    editedFilter: "contrast(1.14) saturate(0.86) sepia(0.12) brightness(0.98)",
    rawFilter: "saturate(0.55) contrast(0.84) brightness(0.92)",
  },
] as const;

export const BUDDY_STARTER_QUESTIONS = [
  "What are your starting prices for all services?",
  "Tell me about Firm Ads Creation (Trending)",
  "How do I request a website, app, or logo?",
  "How can I contact Ankush directly?",
] as const;
