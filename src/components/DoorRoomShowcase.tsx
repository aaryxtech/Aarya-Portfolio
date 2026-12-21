import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Play, Wind } from "lucide-react";
import { type DoorCategory, type ProjectItem } from "../data/portfolioData";
import { YellowBrickBurst } from "./BrickWord";
import { CornerBricks } from "./CornerBricks";

interface DoorRoomShowcaseProps {
  door: DoorCategory;
  onBack: () => void;
  onPlayGame: () => void;
}

/**
 * Zero-flicker glossy red 3D studded display title matching the attached
 * "App Development" showcase screenshot without SVG bounding-box jumps.
 */
const StuddedRoomTitle: React.FC<{ text: string }> = ({ text }) => {
  return (
    <h1 className="relative inline-block max-w-full font-display font-black tracking-[-0.025em] leading-[1.08] text-[2rem] sm:text-[2.75rem] md:text-[3.25rem] lg:text-[3.9rem] select-text">
      {/* Extruded 3D dark-red brick depth layer */}
      <span className="studded-brick-depth block text-[#b0100f]">
        {text}
      </span>
      {/* Glossy red LEGO stud-patterned face */}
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
 * Right-side peeking dark device mockup cropped cleanly at the card's bottom edge,
 * tailored to each door's projects.
 */
const ProjectDeviceMockup: React.FC<{
  project: ProjectItem;
  onPlayGame: () => void;
}> = ({ project, onPlayGame }) => {
  if (project.mockup === "windwards") {
    return (
      <div className="relative h-full min-h-[230px] lg:min-h-[300px] flex items-end justify-center lg:justify-end px-5 lg:pr-10 pt-6 overflow-hidden">
        <div className="w-full max-w-[295px] translate-y-4 rotate-[-1.5deg] rounded-t-[20px] border-[5px] border-b-0 border-[#1b1b1e] bg-[#16181c] shadow-[0_24px_45px_-12px_rgba(20,15,10,0.45)] overflow-hidden">
          <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-white/10 bg-[#1f2127]">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-white/25" />
              <span className="h-2 w-2 rounded-full bg-white/25" />
              <span className="h-2 w-2 rounded-full bg-white/25" />
            </div>
            <span className="font-mono-num text-[9px] text-white/50">
              browser game · 2026
            </span>
          </div>
          <div className="h-[225px] bg-gradient-to-b from-[#1e262b] via-[#263437] to-[#1a2224] flex flex-col items-center justify-center px-5 text-center">
            <div className="h-11 w-11 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center text-[#c7e2cf] mb-3">
              <Wind className="h-5 w-5" strokeWidth={1.8} />
            </div>
            <div className="font-display text-2xl font-black tracking-[0.06em] text-white">
              WINDWARDS
            </div>
            <div className="mt-1.5 font-mono-num text-[10px] tracking-[0.08em] text-white/55 uppercase">
              Browser Game
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.mockup === "brick-stack") {
    return (
      <div className="relative h-full min-h-[240px] lg:min-h-[300px] flex items-end justify-center lg:justify-end px-5 lg:pr-10 pt-6 overflow-hidden">
        <button
          type="button"
          onClick={onPlayGame}
          aria-label="Play Brick Stack Studio"
          className="group/phone text-left cursor-pointer w-[224px] sm:w-[240px] translate-y-4 rotate-[-1.8deg] rounded-t-[36px] border-[6px] border-b-0 border-[#1c1c1e] bg-[#141416] shadow-[0_24px_45px_-12px_rgba(20,15,10,0.48)] overflow-hidden transition-transform duration-300 hover:translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D91E18]"
        >
          <div className="flex items-center justify-between px-4 pt-2.5 pb-1 text-[9px] font-semibold text-white/75">
            <span>9:41</span>
            <span className="h-3.5 w-14 rounded-full bg-black" />
            <span>5G</span>
          </div>
          <div className="px-4 pt-2 pb-6">
            <div className="text-[10px] font-semibold text-[#ff7f75]">LIVE GAME</div>
            <div className="font-display text-sm font-extrabold text-white">
              Brick Stack
            </div>
            <div className="mt-4 h-[155px] rounded-xl bg-[#1f1b19] border border-white/10 p-3 flex flex-col justify-end items-center gap-1 relative overflow-hidden">
              <div className="h-4 w-16 rounded-[3px] bg-[#2fa34b] self-end mr-3 opacity-90 transition-transform duration-300 group-hover/phone:-translate-x-2" />
              <div className="h-4 w-24 rounded-[3px] bg-[#ffbe0b]" />
              <div className="h-4 w-28 rounded-[3px] bg-[#203F6E]" />
              <div className="h-4 w-32 rounded-[3px] bg-[#D91E18]" />
              <div className="h-4 w-36 rounded-[3px] bg-[#be7326]" />
            </div>
          </div>
        </button>
      </div>
    );
  }

  const isEstate = project.mockup === "web-estate";
  const isFolio = project.mockup === "folio";

  return (
    <div className="relative h-full min-h-[240px] lg:min-h-[300px] flex items-end justify-center lg:justify-end px-5 lg:pr-10 pt-6 overflow-hidden">
      <div className="w-[224px] sm:w-[242px] translate-y-5 rotate-[-1.8deg] rounded-t-[36px] border-[6px] border-b-0 border-[#1c1c1e] bg-[#161618] shadow-[0_24px_45px_-12px_rgba(20,15,10,0.48)] overflow-hidden">
        <div className="flex items-center justify-between px-4 pt-2.5 pb-1.5 text-[9px] font-semibold text-white/80">
          <span>9:41</span>
          <span className="h-3.5 w-14 rounded-full bg-black" />
          <span className="inline-flex gap-0.5" aria-hidden="true">
            <span className="h-1.5 w-2.5 rounded-[1px] bg-white/75" />
          </span>
        </div>

        <div className="flex items-center justify-between px-4 py-1 text-[9px] text-white/60">
          <span>Cancel</span>
          <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-white/90 font-semibold">
            Save
          </span>
        </div>

        <div className="px-4 pt-1 pb-6 space-y-2.5 text-white">
          <div className="font-display text-sm font-bold tracking-tight">
            {isEstate
              ? "Property View"
              : isFolio
              ? "Studio Theme"
              : "Study Chapter"}
          </div>

          <div className="grid grid-cols-2 gap-1.5 p-1 rounded-full bg-white/10 text-[8.5px] font-semibold text-center">
            <span className="rounded-full bg-white/20 py-1 text-white">
              {isEstate ? "Overview" : isFolio ? "Daylight" : "Notes"}
            </span>
            <span className="py-1 text-white/55">
              {isEstate ? "Plans" : isFolio ? "Evening" : "Recall"}
            </span>
          </div>

          <div className="space-y-1.5 pt-1 text-[8.5px] text-white/50">
            <div className="text-[8px] uppercase tracking-wider text-white/40">
              {isEstate ? "Listing details" : isFolio ? "Active palette" : "Topic summary"}
            </div>
            <div className="rounded-lg bg-white/[0.06] px-2.5 py-2 text-white/85">
              {isEstate
                ? "North Wing · 3 BHK"
                : isFolio
                ? "Cream Stud Baseplate"
                : "Cell Division & Mitosis"}
            </div>
            <div className="rounded-lg bg-white/[0.06] px-2.5 py-2 flex items-center justify-between text-white/75">
              <span>{isEstate ? "Floor Area" : isFolio ? "Brick Accent" : "Status"}</span>
              <span className="text-white/95 font-mono-num">
                {isEstate ? "1,840 sq ft" : isFolio ? "#D91E18" : "In Review"}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-1 pt-2 opacity-65">
            {["1", "2", "3", "4", "5", "6"].map((n) => (
              <div
                key={n}
                className="rounded-md bg-white/10 py-1.5 text-center font-mono-num text-[9px] text-white/85"
              >
                {n}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Dedicated full-page room showcase view rendered cleanly at the top level of App.tsx
 * (no navbar bleed-through, no nested scroll container, zero body overflow lock glitches).
 */
export const DoorRoomShowcase: React.FC<DoorRoomShowcaseProps> = ({
  door,
  onBack,
  onPlayGame,
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onBack();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [door.id, onBack]);

  return (
    <motion.div
      key={door.id}
      initial={{ opacity: 0, scale: 0.96, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98, y: -12 }}
      transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-20 min-h-screen flex flex-col justify-between"
    >
      {/* Main Room Page Content */}
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-10 lg:px-12 pt-10 sm:pt-14 md:pt-16 pb-32 sm:pb-36 pr-12 sm:pr-16">
        {/* Title Row: Red 3D Studded Headline flanked tightly by Yellow 1x2 Bricks */}
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1], delay: 0.06 }}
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

          <p className="mt-3 sm:mt-4 sm:pl-14 max-w-[580px] text-[15px] sm:text-[17px] leading-[1.6] font-medium text-[var(--ink-muted)]">
            {door.roomIntro}
          </p>
        </motion.header>

        {/* Sleek Rounded Cream Showcase Cards */}
        <div className="mt-10 sm:mt-12 space-y-8 sm:space-y-10">
          {door.projects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                ease: [0.16, 1, 0.3, 1],
                delay: 0.14 + idx * 0.07,
              }}
              className="relative rounded-[26px] sm:rounded-[30px] border border-[#ddd1bc]/85 dark:border-white/14 bg-[#fcfaf4] dark:bg-[#28201b] shadow-[0_22px_50px_-20px_rgba(72,44,18,0.22)] overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                {/* Left Content Column */}
                <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
                  <div className="flex items-center gap-3.5">
                    <span
                      className="inline-flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl font-display text-xl font-black text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.3),0_4px_10px_-3px_rgba(0,0,0,0.3)]"
                      style={{ backgroundColor: project.accent }}
                      aria-hidden="true"
                    >
                      {project.iconLabel}
                    </span>
                    <span className="font-mono-num text-[11px] sm:text-xs font-semibold tracking-[0.1em] text-[var(--ink-muted)] uppercase">
                      {project.kicker}
                    </span>
                  </div>

                  <h2 className="mt-6 font-display text-3xl sm:text-[2.65rem] font-black tracking-[-0.028em] text-[var(--ink)] leading-[1.06]">
                    {project.title}
                  </h2>

                  <p className="mt-2 text-sm sm:text-[15.5px] font-medium text-[var(--ink-soft)]">
                    {project.subtitle}
                  </p>

                  <p className="mt-5 text-[15px] sm:text-[16px] leading-[1.68] text-[var(--ink-muted)] max-w-[52ch]">
                    {project.summary}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    {project.isGame && (
                      <button
                        type="button"
                        onClick={onPlayGame}
                        className="brick-cta inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-display text-xs sm:text-sm font-extrabold text-white cursor-pointer"
                      >
                        <Play className="h-3.5 w-3.5 fill-white" />
                        <span>Play now</span>
                      </button>
                    )}
                    <span className="font-mono-num text-xs text-[var(--ink-soft)]">
                      {project.stack.join(" · ")}
                    </span>
                  </div>
                </div>

                {/* Right Peeking Device Mockup Column */}
                <div className="lg:col-span-5 relative flex items-end justify-center lg:justify-end">
                  <ProjectDeviceMockup project={project} onPlayGame={onPlayGame} />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Bottom Corner LEGO Brick Stacks */}
      <CornerBricks position="fixed" />

      {/* Bottom-left Floating White Pill Back Button */}
      <motion.button
        type="button"
        onClick={onBack}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.3 }}
        className="fixed bottom-5 left-5 sm:bottom-6 sm:left-6 z-40 inline-flex items-center gap-2 rounded-full border border-[var(--surface-border)] bg-[var(--surface)] px-5 py-2.5 font-display text-sm font-bold text-[var(--ink)] shadow-[0_10px_24px_-6px_rgba(45,25,10,0.28)] hover:-translate-y-0.5 hover:border-[#D91E18]/50 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D91E18]"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={2.5} />
        <span>Back to the doors</span>
      </motion.button>
    </motion.div>
  );
};
