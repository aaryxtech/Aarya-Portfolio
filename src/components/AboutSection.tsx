import React from "react";
import { motion } from "framer-motion";
import { ABOUT_PARAGRAPHS } from "../data/portfolioData";
import { BrickWord, YellowBrickBurst } from "./BrickWord";
import { CornerBricks } from "./CornerBricks";

interface AboutSectionProps {
  onContact: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onContact }) => {
  return (
    <section
      id="about"
      className="relative min-h-[92svh] flex flex-col justify-center overflow-x-clip py-24 sm:py-28 pb-32 sm:pb-36 px-4 sm:px-8 lg:px-10"
    >
      <div className="relative z-20 mx-auto w-full max-w-[980px] text-center">
        {/* Giant red brick ABOUT ME headline flanked by yellow brick bursts */}
        <div className="flex items-center justify-center gap-2 sm:gap-5 md:gap-7 mb-10 sm:mb-12">
          <YellowBrickBurst
            side="left"
            className="hidden sm:flex shrink-0 scale-75 md:scale-95"
          />
          <div className="w-full max-w-[820px]">
            <h2 className="sr-only">About Me</h2>
            <BrickWord text="ABOUT ME" variant="hero" letterGap={0.95} />
          </div>
          <YellowBrickBurst
            side="right"
            className="hidden sm:flex shrink-0 scale-75 md:scale-95"
          />
        </div>

        {/* Exact editorial paragraphs from Screenshot 2 */}
        <div className="mx-auto max-w-[780px] space-y-6 sm:space-y-7 text-[15px] sm:text-[18px] leading-[1.68] font-medium text-[var(--ink)]">
          {ABOUT_PARAGRAPHS.map((paragraph, index) => (
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{
                duration: 0.45,
                ease: [0.16, 1, 0.3, 1],
                delay: index * 0.08,
              }}
            >
              {paragraph}
            </motion.p>
          ))}
        </div>

        {/* Red uppercase motto */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.4, delay: 0.25 }}
          className="mt-9 sm:mt-11 font-display text-xs sm:text-[15px] font-bold tracking-[0.11em] text-[#B31919] dark:text-[#ff786e] uppercase text-balance"
        >
          STUDENT BY ACADEMICS. BUILDER BY CURIOSITY. INNOVATOR BY AMBITION.
        </motion.p>

        {/* Glossy red pill CTA */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="mt-8 sm:mt-10"
        >
          <button
            type="button"
            onClick={onContact}
            className="brick-cta inline-flex items-center justify-center rounded-full px-9 sm:px-11 py-3.5 sm:py-4 font-display text-sm sm:text-[15px] font-extrabold tracking-[0.08em] text-white cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D91E18]"
          >
            CONTACT ME
          </button>
        </motion.div>
      </div>

      <CornerBricks position="section" />
    </section>
  );
};
