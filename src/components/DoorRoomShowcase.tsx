import React, { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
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
 * Title-case 3D glossy red studded brick headline matching the attached
 * "App Development" showcase screenshot exactly.
 */
const StuddedRoomTitle: React.FC<{ text: string }> = ({ text }) => {
  const uid = useId().replace(/:/g, "");
  const textRef = useRef<SVGTextElement>(null);
  const [viewBox, setViewBox] = useState<string>(
    `0 0 ${Math.max(text.length * 42 + 24, 480)} 104`
  );

  useLayoutEffect(() => {
    const measure = () => {
      const el = textRef.current;
      if (!el) return;
      try {
        const bbox = el.getBBox();
        if (bbox.width > 0) {
          const padX = 12;
          const width = Math.ceil(bbox.width + padX * 2 + 8);
          setViewBox(`${Math.floor(bbox.x - padX)} 4 ${width} 102`);
        }
      } catch {
        // Fallback keeps estimated viewBox
      }
    };

    measure();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measure);
    }
  }, [text]);

  return (
    <div className="inline-block max-w-full" role="heading" aria-level={2}>
      <svg
        viewBox={viewBox}
        className="h-10 sm:h-14 md:h-[4.35rem] lg:h-[5rem] w-auto max-w-full overflow-visible block"
        aria-label={text}
      >
        <defs>
          <pattern
            id={`stud-pat-${uid}`}
            width="15"
            height="15"
            patternUnits="userSpaceOnUse"
          >
            <rect width="15" height="15" fill="#d31b16" />
            <circle cx="8.2" cy="8.8" r="4.5" fill="#8f0c0a" fillOpacity="0.68" />
            <circle
              cx="7.5"
              cy="7.5"
              r="4.3"
              fill="#eb2d24"
              stroke="#ff857b"
              strokeWidth="0.65"
              strokeOpacity="0.55"
            />
            <circle cx="6.1" cy="6.1" r="1.7" fill="#ffb8b1" fillOpacity="0.42" />
          </pattern>
          <filter id={`title-sh-${uid}`} x="-8%" y="-15%" width="120%" height="145%">
            <feDropShadow dx="3" dy="8" stdDeviation="3.8" floodColor="#69120b" floodOpacity="0.28" />
          </filter>
        </defs>

        <g filter={`url(#title-sh-${uid})`}>
          {/* Extruded dark-red 3D depth layers */}
          <text
            x="6"
            y="82"
            fontFamily="Outfit, ui-sans-serif, system-ui, sans-serif"
            fontSize="74"
            fontWeight="900"
            letterSpacing="-1.4"
            fill="#7f0909"
          >
            {text}
          </text>
          <text
            x="3"
            y="79"
            fontFamily="Outfit, ui-sans-serif, system-ui, sans-serif"
            fontSize="74"
            fontWeight="900"
            letterSpacing="-1.4"
            fill="#a50e0d"
          >
            {text}
          </text>
          {/* Main red LEGO stud-patterned face */}
          <text
            ref={textRef}
            x="0"
            y="76"
            fontFamily="Outfit, ui-sans-serif, system-ui, sans-serif"
            fontSize="74"
            fontWeight="900"
            letterSpacing="-1.4"
            fill={`url(#stud-pat-${uid})`}
            stroke="#b61210"
            strokeWidth="1.2"
          >
            {text}
          </text>
        </g>
      </svg>
    </div>
  );
};

/**
 * Right-side peeking dark device mockup matching the tilted iPhone frame
 * cropped cleanly along the bottom of the card in the reference screenshot.
 */
const ProjectDeviceMockup: React.FC<{
  project: ProjectItem;
  onPlayGame: () => void;
}> = ({ project, onPlayGame }) => {
  if (project.mockup === "windwards") {
    return (
      <div className="relative h-full min-h-[220px] flex items-end justify-center lg:justify-end pr-2 sm:pr-6 pt-6 overflow-hidden">
        <div className="w-[240px] sm:w-[290px] translate-y-4 rotate-[-1.5deg] rounded-t-[20px] border-[5px] border-b-0 border-[#1b1b1e] bg-[#16181c] shadow-[0_24px_45px_-12px_rgba(20,15,10,0.45)] overflow-hidden">
          {/* Minimal browser chrome */}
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
          {/* Clean minimal browser-game viewport */}
          <div className="h-[220px] bg-gradient-to-b from-[#1e262b] via-[#263437] to-[#1a2224] flex flex-col items-center justify-center px-5 text-center">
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
      <div className="relative h-full min-h-[220px] flex items-end justify-center lg:justify-end pr-2 sm:pr-6 pt-6 overflow-hidden">
        <div
          onClick={onPlayGame}
          role="button"
          tabIndex={0}
          aria-label="Play Brick Stack Studio"
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onPlayGame();
            }
          }}
          className="group/phone cursor-pointer w-[212px] sm:w-[228px] translate-y-4 rotate-[-1.5deg] rounded-t-[34px] border-[6px] border-b-0 border-[#1c1c1e] bg-[#141416] shadow-[0_24px_45px_-12px_rgba(20,15,10,0.48)] overflow-hidden transition-transform duration-300 hover:translate-y-1"
        >
          {/* Phone status bar + dynamic island */}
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
            {/* Mini brick tower visual */}
            <div className="mt-4 h-[140px] rounded-xl bg-[#1f1b19] border border-white/10 p-3 flex flex-col justify-end items-center gap-1 relative overflow-hidden">
              <div className="h-4 w-16 rounded-[3px] bg-[#2fa34b] self-end mr-3 opacity-90 transition-transform duration-300 group-hover/phone:-translate-x-2" />
              <div className="h-4 w-24 rounded-[3px] bg-[#ffbe0b]" />
              <div className="h-4 w-28 rounded-[3px] bg-[#203F6E]" />
              <div className="h-4 w-32 rounded-[3px] bg-[#D91E18]" />
              <div className="h-4 w-36 rounded-[3px] bg-[#be7326]" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Dark iPhone mockup closely matching the attached screenshot composition
  const isEstate = project.mockup === "web-estate";
  const isFolio = project.mockup === "folio";

  return (
    <div className="relative h-full min-h-[220px] flex items-end justify-center lg:justify-end pr-2 sm:pr-6 pt-6 overflow-hidden">
      <div className="w-[214px] sm:w-[232px] translate-y-5 rotate-[-1.8deg] rounded-t-[36px] border-[6px] border-b-0 border-[#1c1c1e] bg-[#161618] shadow-[0_24px_45px_-12px_rgba(20,15,10,0.48)] overflow-hidden">
        {/* Status bar */}
        <div className="flex items-center justify-between px-4 pt-2.5 pb-1.5 text-[9px] font-semibold text-white/80">
          <span>9:41</span>
          <span className="h-3.5 w-14 rounded-full bg-black" />
          <span className="inline-flex gap-0.5">
            <span className="h-1.5 w-2.5 rounded-[1px] bg-white/75" />
          </span>
        </div>

        {/* App chrome header */}
        <div className="flex items-center justify-between px-4 py-1 text-[9px] text-white/60">
          <span>Back</span>
          <span className="rounded-full bg-white/10 px-2 py-0.5 text-white/90 font-semibold">
            Save
          </span>
        </div>

        {/* Authentic screen preview inside dark phone */}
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

          {/* Subtle dark keypad strip echoing the attached screenshot bottom */}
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

export const DoorRoomShowcase: React.FC<DoorRoomShowcaseProps> = ({
  door,
  onBack,
  onPlayGame,
}) => {
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onBack();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onBack]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${door.fullTitle} showcase`}
      initial={{ opacity: 0, scale: 0.72 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.84 }}
      transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 overflow-y-auto overflow-x-clip brick-wall text-[var(--ink)]"
    >
      {/* Continuous cream studded LEGO baseplate overlay matching the attached screenshot */}
      <div
        aria-hidden="true"
        className="brick-wall-studs fixed inset-0 pointer-events-none z-0 opacity-95"
      />

      {/* Main Room Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1140px] px-5 sm:px-10 lg:px-12 pt-12 sm:pt-16 pb-28 sm:pb-32">
        {/* Title Row: Red 3D Studded Headline flanked by Yellow 1x2 Bricks */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
        >
          <div className="flex items-center gap-2.5 sm:gap-4">
            <YellowBrickBurst
              side="left"
              className="hidden sm:flex shrink-0 scale-75 md:scale-90"
            />
            <div className="min-w-0">
              <StuddedRoomTitle text={door.fullTitle} />
            </div>
            <YellowBrickBurst
              side="right"
              className="hidden sm:flex shrink-0 scale-75 md:scale-90"
            />
          </div>

          <p className="mt-3 sm:mt-4 sm:pl-14 max-w-[560px] text-[15px] sm:text-[17px] leading-[1.6] font-medium text-[var(--ink-muted)]">
            {door.roomIntro}
          </p>
        </motion.div>

        {/* Large Sleek Rounded Showcase Cards matching the attached screenshot */}
        <div className="mt-10 sm:mt-12 space-y-8 sm:space-y-10">
          {door.projects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.48,
                ease: [0.16, 1, 0.3, 1],
                delay: 0.18 + idx * 0.08,
              }}
              className="relative rounded-[26px] sm:rounded-[30px] border border-[#ddd1bc]/85 dark:border-white/14 bg-[#fcfaf4] dark:bg-[#28201b] shadow-[0_22px_50px_-20px_rgba(72,44,18,0.22)] overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                {/* Left Content Column */}
                <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
                  {/* Small rounded-square icon + clean unboxed kicker */}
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

                  <h3 className="mt-6 font-display text-3xl sm:text-[2.65rem] font-black tracking-[-0.028em] text-[var(--ink)] leading-[1.06]">
                    {project.title}
                  </h3>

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

                {/* Right Peeking Device / Browser Mockup Column */}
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

      {/* Bottom-left Floating White Pill Back Button matching Screenshot */}
      <motion.button
        type="button"
        onClick={onBack}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.3 }}
        className="fixed bottom-5 left-5 sm:bottom-6 sm:left-6 z-40 inline-flex items-center gap-2 rounded-full border border-[var(--surface-border)] bg-[var(--surface)] px-5 py-2.5 font-display text-sm font-bold text-[var(--ink)] shadow-[0_10px_24px_-6px_rgba(45,25,10,0.28)] hover:-translate-y-0.5 hover:border-[#D91E18]/50 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D91E18]"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={2.5} />
        <span>Back to the doors</span>
      </motion.button>
    </motion.div>
  );
};
