import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { JOURNEY_ITEMS, JOURNEY_META } from "../data/portfolioData";
import { BrickWord } from "./BrickWord";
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
      <div className="relative z-20 mx-auto w-full max-w-[1160px]">
        {/* Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-start">
          {/* Left Sticky Summary Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="font-mono-num text-xs font-semibold tracking-[0.12em] uppercase text-[#7a352c] dark:text-[#ff9c92]">
              {JOURNEY_META.kicker}
            </p>

            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-black tracking-[-0.03em] text-[var(--ink)] leading-[1.06] text-balance">
              {JOURNEY_META.title}
            </h2>

            <p className="mt-4 text-[15px] sm:text-[16.5px] leading-[1.65] text-[var(--ink-muted)] max-w-[44ch]">
              {JOURNEY_META.subtitle}
            </p>

            {/* Active 3D Brick Year Display (matches portfolio identity cleanly) */}
            <div className="mt-8 sm:mt-10 max-w-[260px] sm:max-w-[290px] min-h-[76px] sm:min-h-[88px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.year}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                >
                  <BrickWord
                    text={active.year}
                    variant="year"
                    letterGap={0.85}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Interactive Milestone Counter & Controls */}
            <div className="mt-6 flex items-center gap-3">
              <span className="font-mono-num text-xs sm:text-sm font-semibold text-[var(--ink-muted)] whitespace-nowrap">
                <strong className="text-[var(--ink)]">{active.index}</strong> / 0{JOURNEY_ITEMS.length}
              </span>

              <div
                className="relative h-[3px] flex-1 max-w-[160px] rounded-full bg-[#dcd0ba] dark:bg-white/15 overflow-hidden"
                role="progressbar"
                aria-valuenow={activeIndex + 1}
                aria-valuemin={1}
                aria-valuemax={JOURNEY_ITEMS.length}
                aria-label="Timeline progress"
              >
                <motion.div
                  className="absolute inset-y-0 left-0 rounded-full bg-[#21120e] dark:bg-[#ff7266]"
                  animate={{ width: `${progressPct}%` }}
                  transition={{ type: "spring", stiffness: 280, damping: 30 }}
                />
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous milestone"
                  className="h-8 w-8 rounded-full border border-[var(--surface-border)] bg-[var(--surface)] inline-flex items-center justify-center text-[var(--ink)] hover:border-[#C61515] hover:text-[#C61515] dark:hover:text-[#ff786e] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D91E18]"
                >
                  <ChevronLeft className="h-4 w-4" strokeWidth={2.2} />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next milestone"
                  className="h-8 w-8 rounded-full border border-[var(--surface-border)] bg-[var(--surface)] inline-flex items-center justify-center text-[var(--ink)] hover:border-[#C61515] hover:text-[#C61515] dark:hover:text-[#ff786e] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D91E18]"
                >
                  <ChevronRight className="h-4 w-4" strokeWidth={2.2} />
                </button>
              </div>
            </div>

            {/* Quiet Horizontal Chapter Selector for desktop & tablet */}
            <nav
              aria-label="Jump to milestone"
              className="mt-7 pt-5 border-t border-[#d8cab1]/75 dark:border-white/12 grid grid-cols-2 gap-x-4 gap-y-2.5"
            >
              {JOURNEY_ITEMS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`text-left py-1 text-xs font-mono-num transition-colors cursor-pointer whitespace-nowrap truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D91E18] rounded ${
                      isActive
                        ? "font-bold text-[#B31919] dark:text-[#ff7e75]"
                        : "text-[var(--ink-soft)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {item.index} · {item.shortDate}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Right Connected Vertical Timeline — Exactly 4 Major Milestones */}
          <div className="lg:col-span-7 relative pl-9 sm:pl-12">
            {/* Continuous vertical timeline rail */}
            <div
              aria-hidden="true"
              className="absolute left-[11px] sm:left-[15px] top-6 bottom-8 w-px bg-[#cfc0a6] dark:bg-white/20"
            />

            <div className="space-y-8 sm:space-y-10">
              {JOURNEY_ITEMS.map((item, idx) => {
                const isActive = idx === activeIndex;

                return (
                  <motion.article
                    key={item.id}
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      duration: 0.45,
                      ease: [0.16, 1, 0.3, 1],
                      delay: idx * 0.06,
                    }}
                    className={`relative rounded-2xl border p-5 sm:p-7 transition-all duration-250 cursor-pointer ${
                      isActive
                        ? "border-[#c7b392] dark:border-white/22 bg-[var(--surface)] shadow-[0_14px_34px_-18px_rgba(62,36,16,0.2)]"
                        : "border-transparent bg-[var(--wall-bg)]/70 hover:bg-[var(--surface)]/80 hover:border-[var(--surface-border)]"
                    }`}
                  >
                    {/* Connected Milestone Marker on the vertical rail */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[34px] sm:-left-[42px] top-6 h-5 w-5 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                        isActive
                          ? "bg-[#C61515] border-[#C61515] scale-110"
                          : "bg-[var(--wall-bg)] border-[#b9a788] dark:border-white/35"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full transition-colors ${
                          isActive ? "bg-white" : "bg-[#b9a788] dark:bg-white/40"
                        }`}
                      />
                    </span>

                    {/* Clean unboxed editorial metadata */}
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono-num text-[11.5px] sm:text-xs font-semibold tracking-[0.06em]">
                      <span className="text-[var(--ink)]">
                        {item.index} — {item.date}
                      </span>
                      <span aria-hidden="true" className="text-[var(--ink-soft)]">
                        ·
                      </span>
                      <span className="text-[#9e1d1d] dark:text-[#ff8a82]">
                        {item.phase}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-2xl sm:text-[1.75rem] font-extrabold tracking-[-0.02em] text-[var(--ink)] leading-[1.2]">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-[15px] sm:text-[15.5px] leading-[1.72] text-[var(--ink-muted)] max-w-[62ch]">
                      {item.description}
                    </p>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>

        {/* Closing Editorial Statement */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 sm:mt-20 pt-10 sm:pt-12 border-t border-[#d8cab1]/85 dark:border-white/15 max-w-[740px] mx-auto text-center"
        >
          <p className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[var(--ink)] text-balance">
            {JOURNEY_META.closingTitle}
          </p>
          <p className="mt-3.5 text-[15px] sm:text-[16.5px] leading-[1.72] text-[var(--ink-muted)]">
            {JOURNEY_META.closingText}
          </p>
        </motion.div>
      </div>

      <CornerBricks position="section" />
    </section>
  );
};
