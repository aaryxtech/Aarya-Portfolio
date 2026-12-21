import React, { useRef, useState } from "react";
import { ArrowRight, Box, Clock, Star } from "lucide-react";
import { motion } from "framer-motion";
import { BrickWord, YellowBrickBurst } from "./BrickWord";
import { CornerBricks } from "./CornerBricks";

interface HeroSectionProps {
  onSeeProjects: () => void;
  onPlayGame: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onSeeProjects,
  onPlayGame,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [imgFailed, setImgFailed] = useState(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -py * 12,
      rotateY: px * 12,
    });
  };

  const resetTilt = () => setTilt({ rotateX: 0, rotateY: 0 });

  return (
    <section
      id="home"
      className="relative min-h-[calc(100svh-4rem)] sm:min-h-[calc(100svh-5rem)] flex flex-col justify-center overflow-x-clip pt-4 pb-24 sm:pb-28 lg:pb-20 px-4 sm:px-8 lg:px-10"
    >
      <div className="relative z-20 mx-auto w-full max-w-[1220px]">
        {/* Monumental 3D Red Brick Title: PORTFOLIO flanked by yellow brick bursts */}
        <div className="relative flex items-center justify-center gap-2 sm:gap-5 md:gap-7 mb-8 sm:mb-10 lg:mb-4">
          <YellowBrickBurst
            side="left"
            className="hidden sm:flex shrink-0 -mr-1 scale-75 md:scale-95 lg:scale-105"
          />
          <div className="w-full max-w-[960px]">
            <h1 className="sr-only">Aarya Raj — AI Developer Portfolio</h1>
            <BrickWord text="PORTFOLIO" variant="hero" letterGap={1.0} />
          </div>
          <YellowBrickBurst
            side="right"
            className="hidden sm:flex shrink-0 -ml-1 scale-75 md:scale-95 lg:scale-105"
          />
        </div>

        {/* 3-Column Hero Content matching Screenshot 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-6">
          {/* Left column: Role kicker, bold AARYA., glossy red CTA button */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1 relative"
          >
            <div className="flex items-center gap-2.5 text-xs sm:text-[13px] font-bold tracking-[0.14em] text-[var(--ink-muted)] mb-2">
              <span className="h-[2px] w-7 bg-[#7a3f35] dark:bg-[#ff7f75] inline-block" aria-hidden="true" />
              <span>AI DEVELOPER</span>
            </div>

            <div className="font-display text-[3.4rem] sm:text-[4.6rem] xl:text-[5.2rem] leading-[0.92] font-black tracking-[-0.03em] text-[var(--ink)] flex items-baseline">
              <span>AARYA</span>
              <span
                className="inline-block w-3 h-3 sm:w-4 sm:h-4 bg-[#D91E18] ml-1.5 mb-2 rounded-[2px] shadow-[0_2px_0_#7d0a0a]"
                aria-hidden="true"
              />
            </div>

            <button
              type="button"
              onClick={onSeeProjects}
              className="group brick-cta mt-6 sm:mt-7 inline-flex items-center gap-3.5 rounded-full pl-6 sm:pl-7 pr-2 py-2 text-[15px] font-bold text-white cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D91E18]"
            >
              <span>See projects</span>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#21120e] shadow-sm transition-transform duration-150 group-hover:translate-x-0.5">
                <ArrowRight className="h-4 w-4" strokeWidth={2.6} />
              </span>
            </button>

            {/* Small floating yellow brick burst near the Polaroid on desktop */}
            <YellowBrickBurst
              side="left"
              className="hidden xl:flex absolute -right-4 top-1/2 -translate-y-1/2 scale-75 rotate-[14deg]"
            />
          </motion.div>

          {/* Center column: Tilted taped Polaroid frame with crisp anime portrait */}
          <div className="lg:col-span-4 flex justify-center order-1 lg:order-2 lg:-mt-8 z-20">
            <motion.div
              ref={cardRef}
              onPointerMove={handlePointerMove}
              onPointerLeave={resetTilt}
              initial={{ opacity: 0, y: 26, rotate: -11, scale: 0.92 }}
              animate={{
                opacity: 1,
                y: 0,
                rotate: -6.5,
                scale: 1,
              }}
              transition={{ type: "spring", stiffness: 210, damping: 18, delay: 0.12 }}
              style={{ perspective: 900 }}
              className="relative group cursor-grab active:cursor-grabbing"
            >
              <motion.div
                animate={{
                  rotateX: tilt.rotateX,
                  rotateY: tilt.rotateY,
                }}
                whileHover={{ scale: 1.035 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="relative w-[240px] sm:w-[278px] md:w-[300px] bg-[#fffdf8] p-3.5 sm:p-4 pb-8 sm:pb-10 rounded-[4px] shadow-[0_24px_48px_-14px_rgba(62,32,12,0.34),0_4px_12px_rgba(62,32,12,0.12)]"
              >
                {/* Top-left tan masking tape strip */}
                <span
                  aria-hidden="true"
                  className="masking-tape absolute -top-3.5 -left-5 w-16 sm:w-20 h-6 sm:h-7 -rotate-[34deg] z-20 rounded-[1px]"
                />
                {/* Top-right tan masking tape strip */}
                <span
                  aria-hidden="true"
                  className="masking-tape absolute -top-3 -right-5 w-16 sm:w-20 h-6 sm:h-7 rotate-[34deg] z-20 rounded-[1px]"
                />

                {/* Portrait photo */}
                <div className="aspect-[564/584] w-full overflow-hidden bg-[#f9efe0] relative">
                  {!imgFailed ? (
                    <img
                      src="/assets/portfolio/aarya-portrait.jpg"
                      alt="Illustrated portrait of Aarya Raj wearing a cream cable-knit sweater"
                      referrerPolicy="no-referrer"
                      onError={() => setImgFailed(true)}
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                      draggable={false}
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#f8ebd5] to-[#e9d3b0] font-display text-5xl font-black text-[#21120E]">
                      AR
                    </div>
                  )}
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Right column: 3 raised cream disc stat rows matching Screenshot 1 */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 0.22 }}
            className="lg:col-span-4 flex flex-col gap-5 sm:gap-6 items-start sm:items-center lg:items-start lg:pl-8 xl:pl-12 order-3"
          >
            {/* Stat 1: 1.5 YEARS */}
            <div className="flex items-center gap-4 group">
              <div className="stud-disc h-14 w-14 rounded-full flex items-center justify-center shrink-0 text-[var(--ink)] transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-6">
                <Clock className="h-6 w-6" strokeWidth={2.2} />
              </div>
              <div>
                <div className="font-display text-2xl font-extrabold tracking-tight text-[#C61515] dark:text-[#ff6a60] leading-none font-mono-num">
                  1.5 YEARS
                </div>
                <p className="text-sm font-medium text-[var(--ink-muted)] mt-1">
                  making websites, apps &amp; AI builds
                </p>
              </div>
            </div>

            {/* Stat 2: 15 PROJECTS (clickable shortcut to Doors) */}
            <button
              type="button"
              onClick={onSeeProjects}
              className="flex items-center gap-4 text-left group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D91E18] rounded-xl pr-2"
            >
              <div className="stud-disc h-14 w-14 rounded-full flex items-center justify-center shrink-0 text-[var(--ink)] transition-transform duration-200 group-hover:scale-105 group-hover:rotate-6">
                <Box className="h-6 w-6" strokeWidth={2.2} />
              </div>
              <div>
                <div className="font-display text-2xl font-extrabold tracking-tight text-[#C61515] dark:text-[#ff6a60] leading-none font-mono-num group-hover:underline underline-offset-4">
                  15 PROJECTS
                </div>
                <p className="text-sm font-medium text-[var(--ink-muted)] mt-1">
                  shipped and in use
                </p>
              </div>
            </button>

            {/* Stat 3: 1 GAME (launches playable mini-game!) */}
            <button
              type="button"
              onClick={onPlayGame}
              className="flex items-center gap-4 text-left group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D91E18] rounded-xl pr-2"
            >
              <div className="stud-disc h-14 w-14 rounded-full flex items-center justify-center shrink-0 text-[var(--ink)] transition-transform duration-200 group-hover:scale-105 group-hover:rotate-12">
                <Star className="h-6 w-6" strokeWidth={2.2} />
              </div>
              <div>
                <div className="font-display text-2xl font-extrabold tracking-tight text-[#C61515] dark:text-[#ff6a60] leading-none font-mono-num group-hover:underline underline-offset-4">
                  1 GAME
                </div>
                <p className="text-sm font-medium text-[var(--ink-muted)] mt-1">
                  running today — click to play
                </p>
              </div>
            </button>
          </motion.div>
        </div>
      </div>

      {/* Glossy stacked 3D LEGO bricks in bottom-left and bottom-right corners */}
      <CornerBricks position="section" />
    </section>
  );
};
