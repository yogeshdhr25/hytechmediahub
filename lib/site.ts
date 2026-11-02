// Single source of truth for all site content.
// Edit this file to change copy, clients, team, services and portfolio items.

export const SITE = {
  name: "HY Tech Media Hub",
  shortName: "HY TECH",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://hytechmediahub.com",
  title: "HY Tech Media Hub | Digital Marketing & Creative Agency",
  description:
    "HY Tech Media Hub is a digital marketing and creative agency specializing in digital marketing, performance marketing, video production, graphic design, AI creative production and website development.",
  tagline: "Your Digital Growth Partner",
  footerBlurb: "Digital marketing, creative content, video, AI, design and websites.",
  email: "info@hytechmediahub.com",
  phones: [
    { label: "+91 9607080897", tel: "+919607080897" },
    { label: "+91 9607240897", tel: "+919607240897" },
  ],
  location: "Pune, Maharashtra, India",
  whatsappNumber: "919607080897",
  whatsappLabel: "+91 9607080897",
  whatsappMessage: "Hi HY TECH, I'd like to inquire about your services",
  social: [
    { label: "Instagram", short: "IG", href: "https://www.instagram.com/hytechmediahub/" },
    { label: "LinkedIn", short: "in", href: "https://linkedin.com/company/hytechmediahub" },
    { label: "YouTube", short: "YT", href: "https://youtube.com/@hytechmediahub" },
  ],
} as const;

/** Drives the "Online now" dot on the WhatsApp button. Times are India time. */
export const OFFICE_HOURS = {
  days: [1, 2, 3, 4, 5, 6], // 0 = Sunday … 6 = Saturday (Mon–Sat)
  openHour: 10, // 10:00 AM
  closeHour: 19, // 7:00 PM
  tzOffsetMin: 330, // IST = UTC+5:30
} as const;

export const WHATSAPP_URL = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(
  SITE.whatsappMessage,
)}`;

export const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Work", href: "/#work" },
  { label: "Clients", href: "/#clients" },
  { label: "Team", href: "/#team" },
] as const;

/** Extra link shown only in the mobile menu / footer */
export const CONTACT_LINK = { label: "Contact", href: "/contact" } as const;

export const HERO = {
  eyebrow: "Digital Marketing & Creative Agency",
  lines: ["Your Digital", "Growth"],
  accent: "Partner",
  intro:
    "We create digital experiences, content and campaigns that help brands get noticed, connect with audiences and grow.",
  tags: ["Marketing", "Ads", "Video", "AI", "Design", "Web"],
};

export const CLIENTS = {
  eyebrow: "Trusted by brands",
  heading: "Brands that trust us with their story.",
  blurb:
    "A growing family of ambitious brands across healthcare, D2C, real estate, education and sustainability.",
  logos: [
    { name: "Sun Edge", file: "client-sunedge.png" },
    { name: "Sun Edge Ayurvedic Chikitsalay", file: "client-sunedge-ayurvedic.png" },
    { name: "Path to Value", file: "path-to-value.png" },
    { name: "SVM Financial Service", file: "client-svm.png" },
    { name: "IE Centre Pro", file: "client-ie-centre.png" },
    { name: "Photopixel", file: "client-photopixel.png" },
    { name: "Class Holidays", file: "client-class-holidays.png" },
    { name: "Planned", file: "client-planned.webp" },
    { name: "Defiant Renewables", file: "client-defiant.png" },
    { name: "My Soil", file: "client-mysoil.png" },
  ],
};

export const SERVICES_INTRO = {
  eyebrow: "What we create",
  heading: ["Ideas that", "get noticed."],
  blurb:
    "Six connected disciplines, one studio. We combine strategy, story, design and technology to create work that gets noticed — and campaigns that grow real business.",
};

export const SERVICES = [
  {
    title: "Digital Marketing",
    text: "Social media strategy, content planning, brand communication and digital growth.",
    image: "service-digital-marketing.jpg",
    tags: ["Strategy", "Social Media", "Content Planning", "Brand"],
  },
  {
    title: "Performance Marketing",
    text: "Data-driven advertising focused on leads, conversions and measurable growth.",
    image: "service-performance.jpg",
    tags: ["Meta Ads", "Google Ads", "Lead Gen", "ROAS"],
  },
  {
    title: "Video Production & Shoot",
    text: "Professional shoots, corporate videos, promotional videos and branded content.",
    image: "service-video-production.jpg",
    tags: ["Shoots", "Brand Films", "Corporate", "Promos"],
  },
  {
    title: "Video Editing & AI Content",
    text: "Reels, short-form videos, editing, AI videos and motion graphics.",
    image: "service-editing-ai.jpg",
    tags: ["Reels", "AI Video", "Motion", "Post-production"],
  },
  {
    title: "Graphic Design",
    text: "Social media creatives, banners, campaign designs and promotional graphics.",
    image: "service-graphic-design.jpg",
    tags: ["Creatives", "Campaigns", "Banners", "Brand Posts"],
  },
  {
    title: "Website Design & Development",
    text: "Modern, responsive websites and digital experiences that convert.",
    image: "service-website.jpg",
    tags: ["UI/UX", "Next.js", "Responsive", "CMS"],
  },
] as const;

export const SERVICE_TITLES = SERVICES.map((s) => s.title);

export const WORK_INTRO = {
  eyebrow: "Our Work",
  heading: ["A selection of", "creative work."],
  blurb:
    "A selection of creative work, digital campaigns and websites created by HY Tech Media Hub.",
};

export type Platform = "YouTube" | "Instagram";

export type WorkItem = {
  title: string;
  href: string;
  platform: Platform;
  /** YouTube video id or Instagram shortcode/path — used to build the thumbnail */
  thumb: string;
  note?: string;
};

export type WorkCategory = {
  id: string;
  label: string;
  kicker: string;
  tag: string;
  color: string;
  items: WorkItem[];
};

const yt = (title: string, id: string, href: string, note?: string): WorkItem => ({
  title,
  href,
  platform: "YouTube",
  thumb: `https://img.youtube.com/vi/${id}/maxresdefault.jpg`,
  note,
});

const igReel = (title: string, code: string): WorkItem => ({
  title,
  href: `https://www.instagram.com/reel/${code}/`,
  platform: "Instagram",
  thumb: `/api/thumb?url=${encodeURIComponent(`https://www.instagram.com/reel/${code}/`)}`,
});

const igPost = (title: string, code: string): WorkItem => ({
  title,
  href: `https://www.instagram.com/p/${code}/`,
  platform: "Instagram",
  thumb: `/api/thumb?url=${encodeURIComponent(`https://www.instagram.com/p/${code}/`)}`,
});

export const WORK_CATEGORIES: WorkCategory[] = [
  {
    id: "ai",
    label: "AI Videos",
    kicker: "AI-driven reels & creative video",
    tag: "AI",
    color: "#7C3AED",
    items: [
      yt(
        "SunEdge Digital Soil Health Card — A New Revolution for Farmers",
        "b9NGrQ-uL9c",
        "https://youtu.be/b9NGrQ-uL9c?si=BUhcfT2skxgf9pLN",
      ),
      igReel("AI Reel — Concept 02", "DcI710PDTS8"),
      igReel("AI Reel — Concept 03", "DcI3biIDFZt"),
      igReel("AI Reel — Concept 04", "DcIwUStE3ZY"),
      igReel("AI Reel — Concept 05", "DcFSXclFI04"),
      igReel("AI Reel — Concept 06", "DcXT77-go76"),
    ],
  },
  {
    id: "reels",
    label: "Reels",
    kicker: "Short-form content that stops the scroll",
    tag: "Reels",
    color: "#0EA5E9",
    items: [
      igReel("Reel 01", "Dap49mgMEyH"),
      igReel("Reel 02", "DcTnZveIGMu"),
      igReel("Reel 03", "Da5cdCnlp-i"),
      igReel("Reel 04", "DanYqN9spUo"),
      igReel("Reel 05", "DavAXeCsaZY"),
      igReel("Reel 06", "DcN_xrdCMj_"),
      igReel("Reel 07", "DcQ4f6YAbVl"),
    ],
  },
  {
    id: "video",
    label: "Video Production",
    kicker: "Films, brand videos, corporate stories",
    tag: "Video",
    color: "#2563EB",
    items: [
      yt("SunEdge Leadership Summit 2026", "K5sUXcm02IA", "https://youtu.be/K5sUXcm02IA"),
      yt(
        "SunEdge's National Honor in Delhi — Viksit Bharat Leadership Conclave 2026",
        "UbHlZ-MXn0s",
        "https://youtu.be/UbHlZ-MXn0s",
      ),
      yt(
        "SunEdge Leader Performs “Zaii Hauchhum – Zoram Hmangaihtu” (Live)",
        "NBiul02tero",
        "https://youtu.be/NBiul02tero",
      ),
      yt(
        "Hernioplasty Surgery Documentation",
        "JonOx3xT3WE",
        "https://youtu.be/JonOx3xT3WE",
        "This project contains medical / surgical footage. Viewer discretion advised.",
      ),
    ],
  },
  {
    id: "interviews",
    label: "Interviews & Podcasts",
    kicker: "Founder conversations & guest interviews",
    tag: "Interview",
    color: "#0D9488",
    items: [
      yt(
        "Sharad Pawar Interview — ft. Vaishali Danve",
        "nW045-M7Zhw",
        "https://youtu.be/nW045-M7Zhw?si=7hzT6k2klYoEhK2K",
      ),
    ],
  },
  {
    id: "design",
    label: "Graphic Design",
    kicker: "Campaign design, motion & brand posts",
    tag: "Design",
    color: "#EC4899",
    items: [
      igPost("Campaign Design 01", "DcKwg-ROV0W"),
      igPost("Campaign Design 02", "DcFzJVoMT37"),
      igReel("Motion Design", "Db8VQIoutJ5"),
      igPost("Brand Post 01", "Db8VA2VP6K0"),
      igReel("Reel Design", "DbSeLmvzXmc"),
      igPost("Brand Post 02", "Db3O9_5s6Fj"),
      igPost("Brand Post 03", "DbdzeJHF9eD"),
    ],
  },
  {
    id: "ads",
    label: "Advertising",
    kicker: "Performance-ready ads & shorts",
    tag: "Advertising",
    color: "#F59E0B",
    items: [
      yt("Map My Crop — Disease Advisory Feature", "BXiPyfk4Azg", "https://youtube.com/shorts/BXiPyfk4Azg"),
      yt("Map My Crop — Microgreen Garden Hacks & Tips", "NzEFw5YDecM", "https://youtube.com/shorts/NzEFw5YDecM"),
      igReel("Ad Reel", "CrgHgxfg9wZ"),
    ],
  },
];

export const WEB_CATEGORY = {
  id: "web",
  label: "Websites",
  kicker: "Modern responsive websites",
  color: "#059669",
  caseStudy: {
    tag: "Web · Case Study",
    name: "Photo Pixel®",
    role: "Website Design & Development",
    text: "A modern, conversion-focused website for a print, gifts and photo-framing studio. Built to showcase premium visual storytelling and drive enquiries.",
    liveUrl: "https://photopixel.co.in/",
    instagramUrl: "https://www.instagram.com/photopixel.co.in/",
    screenshot: "https://s.wordpress.com/mshots/v1/https%3A%2F%2Fphotopixel.co.in%2F?w=1200&h=750",
  },
};

export const WHY = {
  eyebrow: "Why HY Tech",
  heading: ["Built to", "grow brands."],
  blurb:
    "One team, one workflow — strategy, creative and marketing operating together so every campaign feels considered, connected and measurable.",
  points: [
    {
      title: "AI-Powered Creativity",
      text: "We use AI to accelerate creative output without losing the human touch.",
    },
    {
      title: "End-to-End Creative Production",
      text: "From concept to camera to campaign — handled under one roof.",
    },
    {
      title: "Strategic Thinking",
      text: "Every creative decision starts with a clear brand objective.",
    },
    {
      title: "Premium Visual Execution",
      text: "Considered, cinematic craft on every deliverable.",
    },
    {
      title: "Built for Digital Growth",
      text: "Creative work with commercial intent — measurable, repeatable growth.",
    },
  ],
};

export const TEAM = {
  eyebrow: "Meet the team",
  heading: ["The people behind", "HY Tech."],
  blurb:
    "A close-knit team of strategists, filmmakers, editors, designers and marketers — building creative that works.",
  members: [
    { name: "Yogiraj Davane", role: "Founder", image: "team-yogiraj.jpg" },
    { name: "Harshada Jondhale", role: "HR Manager", image: "team-harshada.webp", pos: "center 15%" },
    { name: "Yogita Davane", role: "Accountant", image: "team-yogita.jpg" },
    { name: "Sandeep Ambesange", role: "Operation Manager", image: "team-sandeep.jpg" },
    { name: "Shubhangi Karale", role: "Graphic Designer", image: "team-shubhangi.jpg" },
    { name: "Abhishek Khillare", role: "Videographer & Video Editor", image: "team-abhijit.jpg" },
    { name: "Aniket Koli", role: "Video Editor", image: "team-aniket.jpg" },
    { name: "Akash Kamble", role: "Graphic Designer", image: "team-akash.jpeg", pos: "center 20%" },
  ],
};

/** Real counts pulled from the content above — shown as the hero stat strip. */
const TOTAL_PROJECTS = WORK_CATEGORIES.reduce((sum, c) => sum + c.items.length, 0);

export const STATS = [
  { value: String(SERVICES.length).padStart(2, "0"), label: "Core Services" },
  { value: `${TOTAL_PROJECTS}+`, label: "Projects Delivered" },
  { value: `${CLIENTS.logos.length}+`, label: "Partner Brands" },
  { value: String(TEAM.members.length).padStart(2, "0"), label: "Studio Team" },
] as const;

export const CTA = {
  eyebrow: "Let’s build something",
  heading: ["Ready to grow", "your brand?"],
  text: "Let’s turn your next idea into digital impact.",
};

export const CONTACT = {
  eyebrow: "Contact",
  heading: "Let’s talk.",
  text: "Pitch us your idea, brand or growth goal — we’ll reply within one working day.",
};

/** Every file the site expects inside /public/assets — used by scripts/fetch-assets.mjs */
export const ASSET_FILES = [
  "hy-logo.png",
  "hy-logo-dark.webp",
  ...SERVICES.map((s) => s.image),
  ...TEAM.members.map((m) => m.image),
  ...CLIENTS.logos.map((c) => c.file),
];
