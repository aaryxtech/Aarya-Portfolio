export type SectionId = "home" | "about" | "journey" | "projects" | "contact";

export type DoorId = "web" | "uiux";

export interface JourneyItem {
  id: string;
  index: string;
  year: string;
  date: string;
  shortDate: string;
  title: string;
  description: string;
  phase: string;
  projectHighlight?: {
    name: string;
    category: string;
    year: string;
  };
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  kicker: string;
  year: string;
  type: string;
  summary: string;
  highlights: string[];
  stack: string[];
  accent: string;
  iconLabel: string;
  mockup: "ai-study" | "web-estate" | "folio" | "windwards" | "brick-stack";
  isGame?: boolean;
  liveLabel?: string;
}

export interface DoorCategory {
  id: DoorId;
  labelLine1: string;
  labelLine2: string;
  fullTitle: string;
  roomIntro: string;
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

export const JOURNEY_META = {
  kicker: "My 1.5 Years in Tech",
  title: "From Curiosity to Creation.",
  subtitle:
    "An evolving journey of exploring technology, learning through challenges, and turning ideas into real products.",
  closingTitle: "Still learning. Still experimenting. Still building.",
  closingText:
    "This is not the story of someone who knew everything from the beginning. It is the story of someone who started with curiosity, learned through struggles, and kept turning ideas into reality.",
};

export const JOURNEY_ITEMS: JourneyItem[] = [
  {
    id: "beginning-of-curiosity",
    index: "01",
    year: "2025",
    date: "JANUARY 2025",
    shortDate: "Jan 2025",
    title: "The Beginning of Curiosity",
    description:
      "I first started discovering the world of Artificial Intelligence and technology. I explored what AI could do, learned about emerging technologies, and became increasingly curious about how digital products and software actually work.",
    phase: "DISCOVERY",
  },
  {
    id: "exploring-to-building",
    index: "02",
    year: "2025",
    date: "AUGUST 2025",
    shortDate: "Aug 2025",
    title: "From Exploring to Building",
    description:
      "I decided to move beyond simply exploring technology and started learning how to build things myself. I began experimenting with development tools, AI platforms, coding concepts and different technologies. The journey wasn't easy. I faced errors, confusion, failed attempts and countless learning moments, but every challenge taught me something new.",
    phase: "LEARNING & EXPERIMENTATION",
  },
  {
    id: "first-project",
    index: "03",
    year: "2025",
    date: "DECEMBER 2025",
    shortDate: "Dec 2025",
    title: "My First Project",
    description:
      "After months of exploring and experimenting, I finally created my first project. It was an important turning point. I went from being someone curious about technology to someone who could actually turn an idea into something functional. It wasn't perfect, but it gave me the confidence to keep building.",
    phase: "FIRST CREATION",
  },
  {
    id: "ideas-to-products",
    index: "04",
    year: "2026",
    date: "DECEMBER 2026",
    shortDate: "Dec 2026",
    title: "From Ideas to Real Products",
    description:
      "One year later, I have explored new technologies, developed multiple projects and gained experience building different kinds of digital products. I continued experimenting, solving problems and improving my development skills. One of my latest creations is WINDWARDS — a simple browser-based game that represents another step in my journey of building things independently.",
    phase: "BUILDING & EVOLVING",
    projectHighlight: {
      name: "WINDWARDS",
      category: "Browser Game",
      year: "2026",
    },
  },
];

export const DOORS_DATA: DoorCategory[] = [
  {
    id: "web",
    labelLine1: "AI & FULL-STACK",
    labelLine2: "DEVELOPER",
    fullTitle: "AI & Full-Stack Developer",
    roomIntro:
      "AI tools and full-stack web apps, designed and built end to end: from the first architecture sketch and interface details to practical products built for real use.",
    doorColor: "#203F6E",
    doorShade: "#142A4B",
    glowColor: "rgba(116, 178, 255, 0.6)",
    tagline: "AI tools, full-stack websites, and interactive web builds shipped for real users.",
    projects: [
      {
        id: "biofold-notes",
        title: "BioFold Study Lab",
        subtitle: "Biology revision, organised with AI clarity",
        kicker: "WEB APP · AI STUDY TOOL",
        year: "2026",
        type: "AI Web Tool",
        summary:
          "Dense PCB biology chapters are grouped into clean concept notes and quick recall cards. Jump between topics in seconds, track revision progress locally, and focus on what matters without clutter.",
        highlights: [
          "Clean zero-clutter reading view with instant topic jumps",
          "Progress tracker stored locally across study sessions",
        ],
        stack: ["React", "Tailwind CSS", "TypeScript"],
        accent: "#29529F",
        iconLabel: "B",
        mockup: "ai-study",
      },
      {
        id: "pulse-estate",
        title: "Crestline Residences",
        subtitle: "Modern property showcase built end to end",
        kicker: "FULL-STACK · WEB PLATFORM",
        year: "2026",
        type: "Client Website",
        summary:
          "Editorial property listing experience with structured floor-plan browsing, fast responsive framing, and a direct viewing inquiry flow built cleanly for desktop and mobile visitors.",
        highlights: [
          "Fast first paint with responsive image framing",
          "Mobile-first inquiry flow and clear contact handoff",
        ],
        stack: ["React", "Vite", "Tailwind CSS"],
        accent: "#1F5D4A",
        iconLabel: "C",
        mockup: "web-estate",
      },
      {
        id: "aarya-brick-folio",
        title: "Brick Portfolio v2",
        subtitle: "Interactive 3D brick personal site",
        kicker: "CREATIVE BUILD · FRONTEND",
        year: "2026",
        type: "Personal Build",
        summary:
          "Tactile cream baseplate portfolio featuring custom 3D voxel brick typography, interactive swinging doors with zoom-in transitions, and pull-cord studio evening lighting.",
        highlights: [
          "Custom voxel brick renderer with tactile hover depth",
          "Evening lamp mode toggled via the hanging pull cord",
        ],
        stack: ["React", "Framer Motion", "SVG", "Tailwind v4"],
        accent: "#C61515",
        iconLabel: "A",
        mockup: "folio",
      },
    ],
  },
  {
    id: "uiux",
    labelLine1: "GAME",
    labelLine2: "DEVELOPMENT",
    fullTitle: "Game Development",
    roomIntro:
      "Browser-based games and interactive builds, crafted independently: from responsive controls and tactile motion to simple experiences that feel fun right in your browser.",
    doorColor: "#6C8C63",
    doorShade: "#4B6444",
    glowColor: "rgba(182, 240, 166, 0.58)",
    tagline: "Independent browser games and playful interactive experiments.",
    projects: [
      {
        id: "windwards-game",
        title: "WINDWARDS",
        subtitle: "Independent browser-based game",
        kicker: "BROWSER GAME · 2026",
        year: "2026",
        type: "Browser Game",
        summary:
          "One of my latest creations — a simple browser-based game that represents another step in my journey of designing, experimenting, and building interactive experiences independently.",
        highlights: [
          "Built as a lightweight browser-first experience",
          "Part of an ongoing journey into game design and code",
        ],
        stack: ["Browser", "Web Tech"],
        accent: "#3F6F4E",
        iconLabel: "W",
        mockup: "windwards",
      },
      {
        id: "brick-stack-game",
        title: "Brick Stack Studio",
        subtitle: "Precision timing block-stacker",
        kicker: "LIVE GAME · PLAYABLE",
        year: "2025",
        type: "Live Game",
        summary:
          "A fast reflex block-stacking game right in your browser. Drop each moving brick cleanly over the stack, chase perfect-snap combos, and beat your personal best stored locally.",
        highlights: [
          "Instant keyboard (Space) and touch tap controls",
          "Smooth combo trim physics and perfect-drop feedback",
        ],
        stack: ["React", "TypeScript", "Web Audio", "Framer Motion"],
        accent: "#D91E18",
        iconLabel: "S",
        mockup: "brick-stack",
        isGame: true,
        liveLabel: "Play now",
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
