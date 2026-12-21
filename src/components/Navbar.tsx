import React, { useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_ITEMS, type SectionId } from "../data/portfolioData";

interface NavbarProps {
  activeSection: SectionId;
  onNavigate: (id: SectionId) => void;
  scrolled: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  scrolled,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (id: SectionId) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`sticky top-0 z-30 w-full transition-all duration-300 ${
        scrolled
          ? "bg-[var(--wall-bg)]/90 backdrop-blur-md shadow-[0_1px_0_rgba(180,158,122,0.28)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 sm:gap-8 px-4 sm:px-8 lg:px-10 h-16 sm:h-20 pr-12 sm:pr-16 lg:pr-20">
        {/* Zone 1: Brand mark (red 3D 'A' brick + AARYA) */}
        <button
          type="button"
          onClick={() => handleLinkClick("home")}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D91E18] rounded-md"
          aria-label="Go to top — Aarya"
        >
          <span className="logo-brick inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-[7px] font-display text-sm sm:text-base font-extrabold text-white transition-transform duration-150 group-hover:-translate-y-0.5 group-active:translate-y-0.5">
            A
          </span>
          <span className="font-display text-base sm:text-lg font-extrabold tracking-[0.06em] text-[var(--ink)]">
            AARYA
          </span>
        </button>

        {/* Zone 2: 5 clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-5 lg:gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className={`relative py-1 font-display text-xs lg:text-[13px] font-bold tracking-[0.08em] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D91E18] rounded ${
                  isActive
                    ? "text-[#C61515] dark:text-[#ff6b61]"
                    : "text-[var(--ink)] hover:text-[#C61515] dark:hover:text-[#ff6b61]"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute left-0 right-0 -bottom-0.5 h-[2.5px] rounded-full bg-[#D91E18]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action button + mobile menu trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick("contact")}
            className="hidden sm:inline-flex items-center gap-2.5 rounded-full border border-[var(--surface-border)] bg-[var(--surface)] pl-4 pr-1.5 py-1.5 text-[13px] font-bold text-[var(--ink)] shadow-[0_6px_14px_-6px_rgba(90,56,30,0.22)] hover:-translate-y-0.5 hover:border-[#D91E18]/50 transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D91E18]"
          >
            <span>Let&apos;s talk</span>
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-b from-[#d8231d] to-[#9b0c0c] text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.35)]">
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.6} />
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-xl border border-[var(--surface-border)] bg-[var(--surface)] text-[var(--ink)] shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D91E18]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Mobile navigation"
            className="md:hidden absolute left-4 right-4 top-[calc(100%+4px)] rounded-2xl border border-[var(--surface-border)] bg-[var(--surface)] p-3 shadow-[0_18px_40px_-12px_rgba(40,20,10,0.28)] z-50"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleLinkClick(item.id)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-left font-display text-sm font-bold tracking-[0.08em] cursor-pointer transition-colors ${
                      isActive
                        ? "bg-[#D91E18]/10 text-[#C61515] dark:text-[#ff7870]"
                        : "text-[var(--ink)] hover:bg-black/5 dark:hover:bg-white/5"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-2 w-2 rounded-sm bg-[#D91E18]" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => handleLinkClick("contact")}
                className="brick-cta mt-2 flex items-center justify-center gap-2 rounded-full py-3 text-sm font-bold text-white cursor-pointer"
              >
                <span>Let&apos;s talk</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2.6} />
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
