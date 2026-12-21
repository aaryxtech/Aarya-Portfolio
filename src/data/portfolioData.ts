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

export type ProjectFilterId =
  | "all"
  | "ai"
  | "software"
  | "bioinformatics"
  | "simulation";

export const PROJECT_FILTERS: { id: ProjectFilterId; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "ai", label: "AI & Intelligent Applications" },
  { id: "software", label: "Software & Web Development" },
  { id: "bioinformatics", label: "Bioinformatics & Scientific Technology" },
  { id: "simulation", label: "Simulation & Language Technology" },
];

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  group: Exclude<ProjectFilterId, "all">;
  description: string;
  year: string;
  url?: string;
  hostLabel?: string;
  accent: string;
  surfaceTint: string;
  iconLabel: string;
}

export interface FeaturedGameItem {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  url: string;
  hostLabel: string;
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

export const PROJECTS_DATA: ProjectItem[] = [
  // A. AI & Intelligent Applications
  {
    id: "ascenvo-ai",
    index: "01",
    title: "Ascenvo AI",
    category: "AI Assistant / AI Application Development",
    group: "ai",
    description:
      "An AI-powered assistant designed to provide intelligent conversations and multiple AI capabilities.",
    year: "2026",
    url: "https://ascenvoai.vercel.app",
    hostLabel: "ascenvoai.vercel.app",
    accent: "#203F6E",
    surfaceTint: "#eef2f7",
    iconLabel: "A",
  },
  {
    id: "sensyx",
    index: "02",
    title: "Sensyx",
    category: "AI for Accessibility",
    group: "ai",
    description:
      "An accessibility-focused technology project exploring ways to make digital content more accessible.",
    year: "2026",
    url: "https://sensyx.vercel.app",
    hostLabel: "sensyx.vercel.app",
    accent: "#2f4f6f",
    surfaceTint: "#f0f3f6",
    iconLabel: "S",
  },
  {
    id: "sonnixx",
    index: "03",
    title: "Sonnixx",
    category: "AI / Software Application",
    group: "ai",
    description:
      "An independent technology project focused on digital product development.",
    year: "2026",
    url: "https://sonnixx.vercel.app",
    hostLabel: "sonnixx.vercel.app",
    accent: "#5e2a3c",
    surfaceTint: "#f6f0f2",
    iconLabel: "S",
  },
  {
    id: "documinds",
    index: "04",
    title: "Documinds",
    category: "AI / Document Technology",
    group: "ai",
    description:
      "A document-focused technology project designed around intelligent document workflows.",
    year: "2026",
    url: "https://documinds.vercel.app",
    hostLabel: "documinds.vercel.app",
    accent: "#3d3b4e",
    surfaceTint: "#f2f1f5",
    iconLabel: "D",
  },
  {
    id: "roadguard-ai",
    index: "05",
    title: "RoadGuard AI",
    category: "AI for Road Safety / Applied AI",
    group: "ai",
    description:
      "An AI-powered road safety project focused on applying intelligent technology to real-world road safety challenges.",
    year: "2026",
    url: "https://roadguardaii.vercel.app",
    hostLabel: "roadguardaii.vercel.app",
    accent: "#9e241b",
    surfaceTint: "#f8f0ef",
    iconLabel: "R",
  },

  // B. Software & Web Development
  {
    id: "tools-base",
    index: "06",
    title: "Tools Base",
    category: "Developer Tools / Productivity",
    group: "software",
    description:
      "A platform bringing useful digital tools together in one place.",
    year: "2026",
    url: "https://alltoolsbase.vercel.app",
    hostLabel: "alltoolsbase.vercel.app",
    accent: "#4f463c",
    surfaceTint: "#f4f1ec",
    iconLabel: "T",
  },
  {
    id: "the-global-path",
    index: "07",
    title: "The Global Path",
    category: "Web Development / Global Opportunities",
    group: "software",
    description:
      "A digital platform focused on global opportunities and educational exploration.",
    year: "2026",
    url: "https://theglobalpath.vercel.app",
    hostLabel: "theglobalpath.vercel.app",
    accent: "#1f4e5f",
    surfaceTint: "#edf3f5",
    iconLabel: "G",
  },
  {
    id: "universal-expense-tracker",
    index: "08",
    title: "Universal Expense Tracker",
    category: "FinTech / Web Application",
    group: "software",
    description:
      "An expense-tracking application designed to help users organise and monitor their expenses.",
    year: "2026",
    url: "https://universalexpensetracker.vercel.app",
    hostLabel: "universalexpensetracker.vercel.app",
    accent: "#29529f",
    surfaceTint: "#eef2f8",
    iconLabel: "U",
  },
  {
    id: "global-diplomatic-summit",
    index: "09",
    title: "Global Diplomatic Summit",
    category: "Web Development / Diplomacy Technology",
    group: "software",
    description:
      "A digital platform centred around international diplomacy and summit-related experiences.",
    year: "2026",
    url: "https://globaldiplomaticsummit.vercel.app",
    hostLabel: "globaldiplomaticsummit.vercel.app",
    accent: "#6e4e2a",
    surfaceTint: "#f6f2ed",
    iconLabel: "G",
  },
  {
    id: "find-my-stuff",
    index: "10",
    title: "Find My Stuff",
    category: "Full-Stack Development / Utility Application",
    group: "software",
    description:
      "A lost-and-found platform designed to help people report and locate misplaced belongings.",
    year: "2026",
    url: "https://findmystuffapp.base44.app",
    hostLabel: "findmystuffapp.base44.app",
    accent: "#5a4238",
    surfaceTint: "#f5f1ee",
    iconLabel: "F",
  },

  // C. Bioinformatics & Scientific Technology
  {
    id: "helix-lab",
    index: "11",
    title: "Helix Lab",
    category: "Bioinformatics",
    group: "bioinformatics",
    description:
      "A biological sequence analysis platform focused on DNA and protein sequences and mutation exploration.",
    year: "2026",
    url: "https://helixlab.vercel.app",
    hostLabel: "helixlab.vercel.app",
    accent: "#245946",
    surfaceTint: "#eef4f1",
    iconLabel: "H",
  },
  {
    id: "helix-lab-project",
    index: "12",
    title: "Helix Lab Project",
    category: "Bioinformatics / Scientific Software",
    group: "bioinformatics",
    description:
      "A scientific software project exploring biological data and sequence-related functionality.",
    year: "2026",
    url: "https://helixlabproject.vercel.app",
    hostLabel: "helixlabproject.vercel.app",
    accent: "#35664e",
    surfaceTint: "#eff4f1",
    iconLabel: "H",
  },
  {
    id: "biolens-v1",
    index: "13",
    title: "BioLens V1",
    category: "Bioinformatics / Biological Data",
    group: "bioinformatics",
    description:
      "A biological data exploration project focused on real biological information and AI-assisted explanations.",
    year: "2026",
    url: "https://biolensv1.vercel.app",
    hostLabel: "biolensv1.vercel.app",
    accent: "#1e504b",
    surfaceTint: "#edf3f2",
    iconLabel: "B",
  },

  // D. Simulation & Language Technology
  {
    id: "mission-18",
    index: "14",
    title: "Mission 18 – Pack the Supply Pod",
    category: "Simulation / Interactive Application",
    group: "simulation",
    description:
      "An interactive Mars mission resource-management simulation involving supply planning and mission constraints.",
    year: "2026",
    url: "https://mission18.base44.app",
    hostLabel: "mission18.base44.app",
    accent: "#8f3f24",
    surfaceTint: "#f7f1ee",
    iconLabel: "M",
  },
  {
    id: "linguaxx",
    index: "15",
    title: "Linguaxx",
    category: "Language Technology / Web Application",
    group: "simulation",
    description:
      "A language-focused digital product exploring technology-assisted language experiences.",
    year: "2026",
    url: "https://linguaxx.vercel.app",
    hostLabel: "linguaxx.vercel.app",
    accent: "#4c3b63",
    surfaceTint: "#f3f0f6",
    iconLabel: "L",
  },
];

export const FEATURED_GAME: FeaturedGameItem = {
  id: "windwards",
  title: "WINDWARDS",
  category: "Browser Game",
  year: "December 2026",
  description:
    "A browser-based game experiment created in December 2026, representing another step in my journey of exploring interactive experiences and game development.",
  url: "https://windwards.vercel.app",
  hostLabel: "windwards.vercel.app",
};

export const DOORS_DATA: DoorCategory[] = [
  {
    id: "web",
    labelLine1: "AI & FULL-STACK",
    labelLine2: "DEVELOPER",
    fullTitle: "AI & Full-Stack Developer",
    roomIntro:
      "From intelligent AI applications to software platforms and experimental technologies — a collection of ideas I've turned into real products.",
    doorColor: "#203F6E",
    doorShade: "#142A4B",
    glowColor: "rgba(116, 178, 255, 0.6)",
    tagline:
      "15 independent builds spanning AI applications, full-stack software, bioinformatics, and simulation.",
  },
  {
    id: "uiux",
    labelLine1: "GAME",
    labelLine2: "DEVELOPMENT",
    fullTitle: "Games & Interactive Experiments",
    roomIntro:
      "Small interactive experiences, experiments and games built through curiosity and creativity.",
    doorColor: "#6C8C63",
    doorShade: "#4B6444",
    glowColor: "rgba(182, 240, 166, 0.58)",
    tagline: "Featured browser game experiment — WINDWARDS.",
  },
];

export const CONTACT_INFO = {
  email: "aaryaraj01234@gmail.com",
  github: "github.com/aaryxtech",
  githubUrl: "https://github.com/aaryxtech",
  instagram: "@aaryxx.z",
  instagramBadge: "@AARYXX.Z",
  instagramUrl: "https://instagram.com/aaryxx.z",
};
