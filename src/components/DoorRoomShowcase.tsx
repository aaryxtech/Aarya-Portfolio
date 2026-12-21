import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Compass, Wind } from "lucide-react";
import {
  FEATURED_GAME,
  PROJECT_FILTERS,
  PROJECTS_DATA,
  type DoorCategory,
  type ProjectFilterId,
  type ProjectItem,
} from "../data/portfolioData";
import { YellowBrickBurst } from "./BrickWord";
import { CornerBricks } from "./CornerBricks";

interface DoorRoomShowcaseProps {
  door: DoorCategory;
  onBack: () => void;
}

/**
 * Zero-flicker glossy red 3D studded display title matching the portfolio's
 * signature brick typography across desktop, tablet, and mobile.
 */
const StuddedRoomTitle: React.FC<{ text: string }> = ({ text }) => {
  return (
    <h1 className="relative inline-block max-w-full font-display font-black tracking-[-0.025em] leading-[1.08] text-[1.95rem] sm:text-[2.65rem] md:text-[3.15rem] lg:text-[3.75rem] select-text">
      <span className="studded-brick-depth block text-[#b0100f]">{text}</span>
      <span
        aria-hidden="true"
        className="studded-brick-text pointer-events-none select-none absolute inset-0 block"
      >
        {text}
      </span>
    </h1>
  );
};

/**
 * Minimal, restrained geometric editorial thumbnail tailored to each project's
 * category — avoids fake screenshots, stock photos, or neon/cartoonish visuals.
 */
const ProjectThumbnail: React.FC<{ project: ProjectItem }> = ({ project }) => {
  return (
    <div
      className="relative h-36 w-full overflow-hidden border-b border-[#dfd4c0]/80 dark:border-white/10"
      style={{ backgroundColor: project.surfaceTint }}
    >
      {/* Subtle dark-mode veil so light tints integrate cleanly in evening lamp mode */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-0 dark:opacity-100 bg-[#231b17] transition-opacity duration-300"
      />

      {/* Restrained architectural motif per category */}
      <svg
        viewBox="0 0 360 144"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-55 dark:opacity-25 pointer-events-none"
        aria-hidden="true"
      >
        {project.group === "ai" && (
          <g stroke={project.accent} fill="none" strokeWidth="1.2">
            <circle cx="290" cy="48" r="26" strokeOpacity="0.35" />
            <circle cx="290" cy="48" r="50" strokeOpacity="0.2" strokeDasharray="3 4" />
            <line x1="210" y1="112" x2="350" y2="34" strokeOpacity="0.2" />
            <circle cx="236" cy="96" r="4" fill={project.accent} fillOpacity="0.35" />
            <circle cx="290" cy="48" r="5" fill={project.accent} fillOpacity="0.45" />
            <circle cx="328" cy="92" r="3.5" fill={project.accent} fillOpacity="0.3" />
          </g>
        )}
        {project.group === "software" && (
          <g stroke={project.accent} fill="none" strokeWidth="1.15">
            <rect x="218" y="24" width="118" height="82" rx="6" strokeOpacity="0.32" />
            <line x1="218" y1="42" x2="336" y2="42" strokeOpacity="0.25" />
            <line x1="230" y1="58" x2="294" y2="58" strokeOpacity="0.28" strokeWidth="3" />
            <line x1="230" y1="74" x2="318" y2="74" strokeOpacity="0.18" strokeWidth="3" />
            <line x1="230" y1="90" x2="278" y2="90" strokeOpacity="0.18" strokeWidth="3" />
          </g>
        )}
        {project.group === "bioinformatics" && (
          <g stroke={project.accent} fill="none" strokeWidth="1.4">
            <path
              d="M210 26 C240 26, 250 116, 282 116 C314 116, 324 26, 354 26"
              strokeOpacity="0.38"
            />
            <path
              d="M210 116 C240 116, 250 26, 282 26 C314 26, 324 116, 354 116"
              strokeOpacity="0.28"
            />
            <line x1="230" y1="44" x2="230" y2="98" strokeOpacity="0.22" />
            <line x1="262" y1="68" x2="262" y2="74" strokeOpacity="0.22" />
            <line x1="302" y1="68" x2="302" y2="74" strokeOpacity="0.22" />
            <line x1="334" y1="44" x2="334" y2="98" strokeOpacity="0.22" />
          </g>
        )}
        {project.group === "simulation" && (
          <g stroke={project.accent} fill="none" strokeWidth="1.2">
            <circle cx="292" cy="74" r="44" strokeOpacity="0.28" />
            <ellipse
              cx="292"
              cy="74"
              rx="66"
              ry="18"
              transform="rotate(-14 292 74)"
              strokeOpacity="0.32"
            />
            <circle cx="292" cy="74" r="4.5" fill={project.accent} fillOpacity="0.4" />
            <circle cx="348" cy="60" r="3.5" fill={project.accent} fillOpacity="0.35" />
          </g>
        )}
      </svg>

      {/* Top row: project index & minimal accent monogram */}
      <div className="relative z-10 flex h-full flex-col justify-between p-5">
        <div className="flex items-start justify-between">
          <span
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg font-display text-lg font-black text-white shadow-[0_4px_10px_-3px_rgba(0,0,0,0.28)]"
            style={{ backgroundColor: project.accent }}
            aria-hidden="true"
          >
            {project.iconLabel}
          </span>
          <span className="font-mono-num text-[11px] font-semibold tracking-[0.12em] text-[#5a4238] dark:text-[#d9c7b2]">
            {project.index}
          </span>
        </div>

        <div className="font-mono-num text-[10.5px] tracking-[0.04em] text-[#6a5449] dark:text-[#b9a390] truncate max-w-[85%]">
          {project.hostLabel ?? "URL pending"}
        </div>
      </div>
    </div>
  );
};

/**
 * Distinct, editorial Games & Interactive Experiments showcase featuring WINDWARDS.
 * Kept separate from the 15-project collection per user specification.
 */
const FeaturedGamesSection: React.FC<{ showHeading?: boolean }> = ({
  showHeading = true,
}) => {
  return (
    <section
      aria-labelledby="games-section-heading"
      className={showHeading ? "pt-16 sm:pt-20 border-t border-[#d8cbb5]/80 dark:border-white/12" : ""}
    >
      {showHeading && (
        <div className="mb-8 sm:mb-10 max-w-[640px]">
          <p className="font-mono-num text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-soft)]">
            Independent Section · Not counted in the 15 projects
          </p>
          <h2
            id="games-section-heading"
            className="mt-2 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-black tracking-[-0.025em] text-[var(--ink)] leading-[1.08]"
          >
            Games &amp; Interactive Experiments
          </h2>
          <p className="mt-3 text-[15px] sm:text-[16.5px] leading-[1.65] text-[var(--ink-muted)]">
            Small interactive experiences, experiments and games built through
            curiosity and creativity.
          </p>
        </div>
      )}

      {/* Large distinct featured game card for WINDWARDS */}
      <article className="group relative overflow-hidden rounded-[24px] sm:rounded-[28px] border border-[#2d383b] bg-[#161c1e] text-[#f3f5f4] shadow-[0_24px_56px_-22px_rgba(14,20,22,0.5)] transition-transform duration-300 hover:-translate-y-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Content Column */}
          <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono-num text-[11px] font-semibold uppercase tracking-[0.12em] text-[#a9c2b8]">
                <span>{FEATURED_GAME.category}</span>
                <span aria-hidden="true" className="opacity-45">
                  /
                </span>
                <span>{FEATURED_GAME.year}</span>
              </div>

              <h3 className="mt-5 font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-black tracking-[0.04em] text-white leading-[1.02]">
                {FEATURED_GAME.title}
              </h3>

              <p className="mt-5 text-[15px] sm:text-[16.5px] leading-[1.7] text-[#cbd5d2] max-w-[52ch]">
                {FEATURED_GAME.description}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/10">
              <a
                href={FEATURED_GAME.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#f4efe4] px-6 py-3 font-display text-sm font-extrabold text-[#161c1e] transition-all duration-200 hover:bg-white hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4efe4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#161c1e]"
              >
                <span>Explore Game</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.4} />
              </a>

              <span className="font-mono-num text-xs text-[#91a39f]">
                {FEATURED_GAME.hostLabel}
              </span>
            </div>
          </div>

          {/* Right Refined Editorial Game Thumbnail */}
          <div className="lg:col-span-5 relative min-h-[250px] lg:min-h-[340px] overflow-hidden border-t lg:border-t-0 lg:border-l border-white/10 bg-[#101618] flex items-center justify-center">
            {/* Subtle topographic / wind-stream geometric SVG lines */}
            <svg
              viewBox="0 0 420 340"
              preserveAspectRatio="xMidYMid slice"
              className="absolute inset-0 h-full w-full pointer-events-none"
              aria-hidden="true"
            >
              <g fill="none" stroke="#8fb3a5">
                <path
                  d="M-20 110 C80 72, 180 148, 290 100 C350 74, 395 86, 440 76"
                  strokeOpacity="0.22"
                  strokeWidth="1.2"
                />
                <path
                  d="M-20 154 C90 116, 175 194, 305 142 C360 120, 405 130, 440 122"
                  strokeOpacity="0.3"
                  strokeWidth="1.4"
                />
                <path
                  d="M-20 202 C100 162, 195 236, 320 184 C368 164, 412 174, 440 166"
                  strokeOpacity="0.18"
                  strokeWidth="1.1"
                />
                <path
                  d="M-20 250 C92 214, 192 276, 316 232 C370 214, 410 222, 440 214"
                  strokeOpacity="0.12"
                  strokeWidth="1"
                />
                <circle
                  cx="210"
                  cy="170"
                  r="86"
                  strokeOpacity="0.16"
                  strokeDasharray="4 6"
                  strokeWidth="1"
                />
                <line
                  x1="210"
                  y1="62"
                  x2="210"
                  y2="278"
                  strokeOpacity="0.12"
                  strokeWidth="1"
                />
                <line
                  x1="102"
                  y1="170"
                  x2="318"
                  y2="170"
                  strokeOpacity="0.12"
                  strokeWidth="1"
                />
              </g>
            </svg>

            <div className="relative z-10 flex flex-col items-center text-center px-6 py-10">
              <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-[#8fb3a5]/30 bg-[#1c2528] text-[#c7ddd4]">
                <Wind className="h-7 w-7" strokeWidth={1.6} />
              </div>
              <span className="font-display text-2xl sm:text-3xl font-black tracking-[0.14em] text-white">
                WINDWARDS
              </span>
              <div className="mt-3 inline-flex items-center gap-1.5 font-mono-num text-[11px] uppercase tracking-[0.12em] text-[#9eb5ae]">
                <Compass className="h-3.5 w-3.5" strokeWidth={1.8} />
                <span>Browser Game · Dec 2026</span>
              </div>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
};

/**
 * Dedicated full-page room showcase view rendered cleanly at the top level of App.tsx
 * with zero navbar bleed-through, native scrolling, and working browser history.
 */
export const DoorRoomShowcase: React.FC<DoorRoomShowcaseProps> = ({
  door,
  onBack,
}) => {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterId>("all");

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    setActiveFilter("all");
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onBack();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [door.id, onBack]);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return PROJECTS_DATA;
    return PROJECTS_DATA.filter((p) => p.group === activeFilter);
  }, [activeFilter]);

  const filterCounts = useMemo(() => {
    const counts: Record<ProjectFilterId, number> = {
      all: PROJECTS_DATA.length,
      ai: 0,
      software: 0,
      bioinformatics: 0,
      simulation: 0,
    };
    PROJECTS_DATA.forEach((p) => {
      counts[p.group] += 1;
    });
    return counts;
  }, []);

  const isProjectsPage = door.id === "web";

  return (
    <motion.div
      key={door.id}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-20 min-h-screen flex flex-col justify-between"
    >
      {/* Main Room Page Content */}
      <div className="mx-auto w-full max-w-[1220px] px-5 sm:px-8 lg:px-12 pt-10 sm:pt-14 md:pt-16 pb-32 sm:pb-36 pr-12 sm:pr-16">
        {/* Title Row */}
        <motion.header
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
        >
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 sm:gap-3.5">
            <YellowBrickBurst
              side="left"
              className="hidden sm:flex shrink-0 scale-75 md:scale-90"
            />
            <StuddedRoomTitle text={door.fullTitle} />
            <YellowBrickBurst
              side="right"
              className="hidden sm:flex shrink-0 scale-75 md:scale-90"
            />
          </div>

          <p className="mt-3 sm:mt-4 sm:pl-14 max-w-[640px] text-[15px] sm:text-[17px] leading-[1.65] font-medium text-[var(--ink-muted)]">
            {door.roomIntro}
          </p>
        </motion.header>

        {isProjectsPage ? (
          <div className="mt-10 sm:mt-12 space-y-16 sm:space-y-20">
            {/* Projects Filter Bar + 3-Column Responsive Grid */}
            <section aria-label="Projects showcase">
              {/* Filter Controls */}
              <div
                role="tablist"
                aria-label="Filter projects by category"
                className="flex flex-wrap items-center gap-2 sm:gap-2.5 pb-6 border-b border-[#d8cbb5]/80 dark:border-white/12"
              >
                {PROJECT_FILTERS.map((filter) => {
                  const isActive = activeFilter === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFilter(filter.id)}
                      className={`relative rounded-lg px-3.5 py-2 font-display text-xs sm:text-[13px] font-bold tracking-[0.01em] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D91E18] ${
                        isActive
                          ? "text-white"
                          : "text-[var(--ink-muted)] hover:text-[var(--ink)] bg-[var(--surface)]/75 border border-[var(--surface-border)]"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="active-project-filter"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-lg bg-[#21120e] dark:bg-[#d91e18]"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10 inline-flex items-center gap-1.5">
                        <span>{filter.label}</span>
                        <span
                          className={`font-mono-num text-[11px] ${
                            isActive ? "text-white/75" : "text-[var(--ink-soft)]"
                          }`}
                        >
                          {filterCounts[filter.id]}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Project Count Summary */}
              <div className="mt-5 mb-7 flex items-center justify-between gap-4 text-xs font-mono-num text-[var(--ink-soft)]">
                <span>
                  Showing {filteredProjects.length} of {PROJECTS_DATA.length}{" "}
                  projects
                </span>
                <span className="hidden sm:inline">2026 Collection</span>
              </div>

              {/* Responsive Grid: 3-col desktop, 2-col tablet, 1-col mobile */}
              <motion.div
                layout
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
              >
                <AnimatePresence mode="popLayout">
                  {filteredProjects.map((project) => (
                    <motion.article
                      layout
                      key={project.id}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#ddd1bc]/85 dark:border-white/12 bg-[#fcfaf4] dark:bg-[#28201b] shadow-[0_10px_28px_-18px_rgba(65,38,16,0.26)] transition-all duration-250 hover:-translate-y-1 hover:shadow-[0_18px_36px_-18px_rgba(65,38,16,0.34)] hover:border-[#c8b594] dark:hover:border-white/25"
                    >
                      {/* Clean geometric visual thumbnail */}
                      <ProjectThumbnail project={project} />

                      {/* Card Body */}
                      <div className="flex flex-1 flex-col p-6">
                        <p className="font-mono-num text-[10.5px] font-semibold uppercase tracking-[0.09em] text-[var(--ink-soft)]">
                          {project.category}
                        </p>

                        <h3 className="mt-2 font-display text-xl font-extrabold tracking-[-0.02em] text-[var(--ink)] leading-[1.2]">
                          {project.title}
                        </h3>

                        <p className="mt-3 flex-1 text-[14px] leading-[1.62] text-[var(--ink-muted)]">
                          {project.description}
                        </p>

                        {/* Footer: Year + Working Open Project Button */}
                        <div className="mt-6 flex items-center justify-between gap-3 pt-4 border-t border-[#e5dac6]/85 dark:border-white/10">
                          <span className="font-mono-num text-xs font-medium text-[var(--ink-soft)]">
                            {project.year}
                          </span>

                          {project.url ? (
                            <a
                              href={project.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-lg bg-[#21120e] dark:bg-[#f4efe4] px-3.5 py-2 font-display text-xs font-bold text-white dark:text-[#21120e] transition-all duration-150 hover:bg-[#c61515] dark:hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D91E18]"
                            >
                              <span>Open Project</span>
                              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.4} />
                            </a>
                          ) : (
                            <span className="font-mono-num text-[11px] text-[var(--ink-soft)]">
                              URL not added yet
                            </span>
                          )}
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </AnimatePresence>
              </motion.div>
            </section>

            {/* Independent Separate Games & Interactive Experiments Section */}
            <FeaturedGamesSection showHeading />
          </div>
        ) : (
          /* Dedicated Game Development Door Page */
          <div className="mt-10 sm:mt-12">
            <FeaturedGamesSection showHeading={false} />
          </div>
        )}
      </div>

      {/* Bottom Corner LEGO Brick Stacks */}
      <CornerBricks position="fixed" />

      {/* Bottom-left Floating White Pill Back Button */}
      <motion.button
        type="button"
        onClick={onBack}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.18, duration: 0.28 }}
        className="fixed bottom-5 left-5 sm:bottom-6 sm:left-6 z-40 inline-flex items-center gap-2 rounded-full border border-[var(--surface-border)] bg-[var(--surface)] px-5 py-2.5 font-display text-sm font-bold text-[var(--ink)] shadow-[0_10px_24px_-6px_rgba(45,25,10,0.28)] hover:-translate-y-0.5 hover:border-[#D91E18]/50 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D91E18]"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={2.5} />
        <span>Back to the doors</span>
      </motion.button>
    </motion.div>
  );
};
