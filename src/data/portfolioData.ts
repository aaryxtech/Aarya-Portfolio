export type SectionId = "home" | "about" | "journey" | "projects" | "contact";

export type DoorId = "web" | "uiux";

export interface JourneyItem {
  id: string;
  index: string;
  year: string;
  period: string;
  title: string;
  org: string;
  bullets: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  year: string;
  type: string;
  summary: string;
  highlights: string[];
  stack: string[];
  accent: string;
  isGame?: boolean;
  liveLabel?: string;
}

export interface DoorCategory {
  id: DoorId;
  labelLine1: string;
  labelLine2: string;
  fullTitle: string;
  doorColor: string;
  doorShade: string;
  glowColor: string;
  tagline: string;
  projects: ProjectItem[];
}

export const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: "home", label: "HOME" },
  { id: "about", label: "ABOUT" },
  { id: "journey", label: "JOURNEY" },
  { id: "projects", label: "PROJECTS" },
  { id: "contact", label: "CONTACT" },
];

export const ABOUT_PARAGRAPHS: string[] = [
  "Hi, I'm Aarya Raj — a 12th-grade PCB student with a strong interest in Artificial Intelligence, technology, and innovation.",
  "Although my academic background is rooted in Biology, my curiosity goes beyond traditional boundaries. I'm passionate about exploring AI, software development, web technologies, and bioinformatics, bringing together ideas from different fields.",
  "I enjoy turning ideas into practical digital experiences, building independent projects, experimenting with emerging technologies, and continuously expanding my knowledge. I believe that learning should never be limited by academic streams or conventional boundaries.",
  "My goal is to explore the intersection of AI, technology, and life sciences while building meaningful solutions that can make a difference.",
];

export const JOURNEY_ITEMS: JourneyItem[] = [
  {
    id: "freelance",
    index: "01",
    year: "2026",
    period: "OCT 2026 – NOW",
    title: "Independent freelancer",
    org: "Working for myself, remote-first",
    bullets: [
      "Websites, iOS apps, interfaces and brand creatives, carried from the first sketch to launch.",
      "Working directly with clients, wherever they are.",
    ],
  },
  {
    id: "himspring",
    index: "02",
    year: "2026",
    period: "JUL 2026 – SEP 2026",
    title: "Graphic designer",
    org: "Himspring LLC",
    bullets: [
      "Managed visual content across social media handles for real estate, luxury water bottle and clothing brands.",
      "Designed social media creatives, stories and carousels in Adobe Illustrator, keeping every brand consistent across platforms.",
    ],
  },
  {
    id: "bio-ai",
    index: "03",
    year: "2025",
    period: "NOV 2025 – JUN 2026",
    title: "AI & bioinformatics builder",
    org: "Independent research & student labs",
    bullets: [
      "Built web-based study aids connecting PCB biology concepts with clean interactive visuals and AI workflows.",
      "Experimented with sequence lookup interfaces, flashcard generators, and lightweight React apps.",
    ],
  },
  {
    id: "first-game",
    index: "04",
    year: "2025",
    period: "APR 2025 – OCT 2025",
    title: "Shipped first browser game",
    org: "Brick Stack Studio",
    bullets: [
      "Designed, tuned, and launched a responsive reflex stacking game played across desktop and mobile browsers.",
      "Iterated on tactile motion curves, score streaks, and instant-restart feel.",
    ],
  },
  {
    id: "first-build",
    index: "05",
    year: "2024",
    period: "SEP 2024 – MAR 2025",
    title: "Started building on the web",
    org: "Self-taught, late nights after school",
    bullets: [
      "Went from first HTML page to full responsive interfaces, micro-animations, and reusable UI systems.",
      "Turned curiosity into 15 shipped websites, apps, interfaces, and brand packs.",
    ],
  },
];

export const DOORS_DATA: DoorCategory[] = [
  {
    id: "web",
    labelLine1: "WEB",
    labelLine2: "DEVELOPER",
    fullTitle: "Web Developer",
    doorColor: "#203F6E",
    doorShade: "#142A4B",
    glowColor: "rgba(116, 178, 255, 0.52)",
    tagline: "Fast, tactile websites, AI tools, and interactive web builds shipped for real users.",
    projects: [
      {
        id: "brick-stack-game",
        title: "Brick Stack Studio",
        year: "2025",
        type: "Live Game",
        summary:
          "The 1 game running today — a precision timing block-stacker with tactile sound cues, streak combos, and local high-score tracking.",
        highlights: [
          "Instant keyboard (Space) and touch tap controls",
          "Smooth combo trim physics and golden perfect-drop bonuses",
          "Responsive canvas layout tuned for desktop tabs & mobile",
        ],
        stack: ["React", "TypeScript", "Web Audio", "Framer Motion"],
        accent: "#D91E18",
        isGame: true,
        liveLabel: "Play now",
      },
      {
        id: "biofold-notes",
        title: "BioFold Study Lab",
        year: "2026",
        type: "AI Web Tool",
        summary:
          "Interactive revision companion built for PCB students to turn dense biology chapters into crisp concept maps and quick recall cards.",
        highlights: [
          "Clean zero-clutter reading view with instant topic jumps",
          "Progress tracker stored locally across study sessions",
        ],
        stack: ["React", "Tailwind CSS", "TypeScript"],
        accent: "#203F6E",
      },
      {
        id: "pulse-estate",
        title: "Crestline Residences",
        year: "2026",
        type: "Client Website",
        summary:
          "Editorial property showcase site with smooth gallery reveals, floor-plan inspection tabs, and direct viewing inquiries.",
        highlights: [
          "Sub-second first paint with responsive image framing",
          "Mobile-first inquiry flow and clear contact handoff",
        ],
        stack: ["React", "Vite", "Tailwind CSS"],
        accent: "#203F6E",
      },
      {
        id: "aarya-brick-folio",
        title: "Brick Portfolio v2",
        year: "2026",
        type: "Personal Build",
        summary:
          "Tactile cream baseplate portfolio featuring custom 3D voxel brick typography, interactive swinging doors, and pull-cord studio lighting.",
        highlights: [
          "Custom voxel brick renderer with hover depression physics",
          "Cozy evening lamp mode toggled via the hanging pull cord",
        ],
        stack: ["React", "Framer Motion", "SVG", "Tailwind v4"],
        accent: "#D91E18",
      },
    ],
  },
  {
    id: "uiux",
    labelLine1: "UI/UX",
    labelLine2: "DESIGNER",
    fullTitle: "UI/UX Designer",
    doorColor: "#6C8C63",
    doorShade: "#4B6444",
    glowColor: "rgba(182, 240, 166, 0.45)",
    tagline: "Clear user flows, calm hierarchy, and playful tactile interfaces built to feel effortless.",
    projects: [
      {
        id: "med-triage-ux",
        title: "VitalPath Patient Flow",
        year: "2026",
        type: "UX Case Study",
        summary:
          "Reimagined clinic booking and symptom pre-check interface designed to cut hesitation and keep critical steps crystal clear.",
        highlights: [
          "Reduced 7-step intake down to 3 calm progressive cards",
          "High-contrast accessible typography tested across phone sizes",
        ],
        stack: ["Figma", "Prototyping", "Design Systems"],
        accent: "#6C8C63",
      },
      {
        id: "brick-kit-ui",
        title: "StudKit Component Library",
        year: "2026",
        type: "Design System",
        summary:
          "Reusable token system for buttons, raised discs, recessed inputs, and modal frames crafted for playful product sites.",
        highlights: [
          "Light daylight & cozy lamp-mode token parity",
          "Strict spacing rhythm and tabular numeral styling",
        ],
        stack: ["Figma", "CSS Variables", "Tokens"],
        accent: "#6C8C63",
      },
      {
        id: "aqua-lux-ux",
        title: "Verve Spring Shop UX",
        year: "2026",
        type: "E-Commerce Flow",
        summary:
          "Editorial product detail and checkout concept for a luxury spring water bottle label balancing clarity with refined pacing.",
        highlights: [
          "One-screen bottle specification comparison",
          "Frictionless cart drawer with clear shipping steps",
        ],
        stack: ["Figma", "Wireframing", "Motion Specs"],
        accent: "#6C8C63",
      },
      {
        id: "quiz-calm",
        title: "RecallDeck Study UX",
        year: "2025",
        type: "EdTech Redesign",
        summary:
          "Calm flashcard interaction language replacing cluttered gamification noise with confident progress feedback.",
        highlights: [
          "Thumb-zone swipe controls for mobile study sessions",
          "Clear typographic hierarchy for formulas and definitions",
        ],
        stack: ["Figma", "User Flows"],
        accent: "#6C8C63",
      },
    ],
  },
];

export const CONTACT_INFO = {
  email: "aaryaraj01234@gmail.com",
  phone: "+91 9955397654",
  phoneHref: "tel:+919955397654",
  instagram: "@aarya00456",
  instagramBadge: "@AARYA00456",
  instagramUrl: "https://instagram.com/aarya00456",
};
