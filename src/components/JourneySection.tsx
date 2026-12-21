import React, { useState } from "react";
import { ChevronLeft, ChevronRight, History } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { JOURNEY_ITEMS } from "../data/portfolioData";
import { BrickWord, YellowBrickBurst } from "./BrickWord";
import { CornerBricks } from "./CornerBricks";

export const JourneySection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = JOURNEY_ITEMS[activeIndex];
  const progressPct = ((activeIndex + 1) / JOURNEY_ITEMS.length) * 100;

  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + JOURNEY_ITEMS.length) % JOURNEY_ITEMS.length);
  const goNext = () =>
    setActiveIndex((prev) => (prev + 1) % JOURNEY_ITEMS.length);

  return (
    <section
      id="journey"
      className="relative min-h-[92svh] flex flex-col justify-center overflow-x-clip py-24 sm:py-28 pb-32 sm:pb-36 px-4 sm:px-8 lg:px-10"
    >
      <div className="relative z-20 mx-auto w-full max-w-[1200px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left column: Sticky-feel story title + animated 3D red brick year + 01 / 05 progress */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="flex items-center gap-2 text-sm font-bold text-[#7c352c] dark:text-[#ff9c92] mb-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#C61515]" aria-hidden="true" />
              <span>My story</span>
            </div>

            <h2 className="font-display text-3xl sm:text-5xl font-black tracking-[-0.025em] text-[var(--ink)] leading-[1.06] text-balance">
              Let&apos;s go back in time.
            </h2>

            {/* Dynamic 3D Red Brick Year Display */}
            <div className="relative mt-7 sm:mt-9 pr-10 sm:pr-14 min-h-[92px] sm:min-h-[120px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.year}
                  initial={{ opacity: 0, y: 18, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -16, scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 310, damping: 24 }}
                  className="w-full max-w-[400px]"
                >
                  <BrickWord
                    text={active.year}
                    variant="year"
                    letterGap={0.85}
                  />
                </motion.div>
              </AnimatePresence>

              {/* Floating yellow 1x2 accent brick at top-right of year */}
              <YellowBrickBurst
                side="single"
                className="hidden sm:flex absolute right-0 -top-2 rotate-[18deg] scale-90"
              />
            </div>

            {/* Date label + 01 / 05 counter + interactive progress bar */}
            <div className="mt-6 sm:mt-8">
              <AnimatePresence mode="wait">
                <motion.p
                  key={active.period}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="font-mono-num text-sm font-semibold tracking-[0.06em] text-[var(--ink)]"
                >
                  {active.period}
                </motion.p>
              </AnimatePresence>

              <div className="mt-3.5 flex items-center gap-3">
                <span className="inline-flex items-center gap-2 font-mono-num text-sm font-semibold text-[var(--ink-muted)] whitespace-nowrap">
                  <History className="h-4 w-4 text-[var(--ink)]" strokeWidth={2.2} />
                  <span>
                    <strong className="text-[var(--ink)]">{active.index}</strong> / 0{JOURNEY_ITEMS.length}
                  </span>
                </span>

                {/* Interactive progress track */}
                <div
                  className="relative h-1.5 flex-1 max-w-[180px] rounded-full bg-[#dfd3be] dark:bg-white/15 overflow-hidden"
                  role="progressbar"
                  aria-valuenow={activeIndex + 1}
                  aria-valuemin={1}
                  aria-valuemax={JOURNEY_ITEMS.length}
                >
                  <motion.div
                    className="absolute inset-y-0 left-0 rounded-full bg-[#21120e] dark:bg-[#ff7266]"
                    animate={{ width: `${progressPct}%` }}
                    transition={{ type: "spring", stiffness: 280, damping: 28 }}
                  />
                </div>

                {/* Prev / Next tactile controls */}
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous journey milestone"
                    className="stud-disc h-8 w-8 rounded-full flex items-center justify-center text-[var(--ink)] hover:text-[#C61515] cursor-pointer transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D91E18]"
                  >
                    <ChevronLeft className="h-4 w-4" strokeWidth={2.5} />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next journey milestone"
                    className="stud-disc h-8 w-8 rounded-full flex items-center justify-center text-[var(--ink)] hover:text-[#C61515] cursor-pointer transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D91E18]"
                  >
                    <ChevronRight className="h-4 w-4" strokeWidth={2.5} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right column: Vertical hairline track + gliding green 3D round stud + clickable timeline entries */}
          <div className="lg:col-span-7 relative pl-8 sm:pl-11">
            {/* Soft warm cream backing panel on desktop to echo Screenshot 3 legibility */}
            <div className="relative space-y-8 sm:space-y-10">
              {/* Vertical track line */}
              <div
                aria-hidden="true"
                className="absolute -left-5 sm:-left-7 top-3 bottom-3 w-[1.5px] bg-[#c9baa0] dark:bg-white/20"
              />

              {JOURNEY_ITEMS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <motion.article
                    key={item.id}
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.4, delay: Math.min(idx * 0.06, 0.24) }}
                    className={`relative rounded-2xl p-4 sm:p-5 -ml-2 transition-all duration-250 cursor-pointer ${
                      isActive
                        ? "bg-[var(--wall-bg)]/85 shadow-[0_10px_28px_-14px_rgba(65,38,18,0.18)]"
                        : "opacity-65 hover:opacity-95"
                    }`}
                  >
                    {/* Active gliding green 3D LEGO stud marker matching Screenshot 3 */}
                    {isActive && (
                      <motion.span
                        layoutId="journey-green-stud"
                        transition={{ type: "spring", stiffness: 360, damping: 26 }}
                        aria-hidden="true"
                        className="absolute -left-[21px] sm:-left-[29px] top-7 h-5 w-5 rounded-full bg-gradient-to-br from-[#3cb857] via-[#228b3b] to-[#135c24] shadow-[0_4px_8px_rgba(18,86,32,0.4),inset_0_2px_2px_rgba(255,255,255,0.45)] ring-2 ring-[#fffdf7]/60"
                      />
                    )}
                    {!isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute -left-[16px] sm:-left-[24px] top-[33px] h-2.5 w-2.5 rounded-full bg-[#cbbba0] dark:bg-white/30"
                      />
                    )}

                    <div className="font-mono-num text-xs sm:text-[13px] font-bold tracking-[0.06em] text-[#7a352c] dark:text-[#ff9c92]">
                      {item.period}
                    </div>

                    <h3
                      className={`mt-1 font-display text-2xl sm:text-[1.75rem] font-extrabold tracking-tight transition-colors ${
                        isActive ? "text-[var(--ink)]" : "text-[var(--ink-muted)]"
                      }`}
                    >
                      {item.title}
                    </h3>

                    <p className="text-sm sm:text-[15px] font-semibold text-[var(--ink-muted)] mt-0.5">
                      {item.org}
                    </p>

                    <ul className="mt-3.5 space-y-2 text-[14.5px] sm:text-[15.5px] leading-[1.58] text-[var(--ink-muted)]">
                      {item.bullets.map((bullet, bi) => (
                        <li key={bi} className="flex items-start gap-2.5">
                          <span
                            className="mt-2.5 h-[1.5px] w-2.5 shrink-0 bg-[var(--ink-soft)]"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <CornerBricks position="section" />
    </section>
  );
};
