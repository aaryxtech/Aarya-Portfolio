/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import {
  DOORS_DATA,
  NAV_ITEMS,
  type DoorId,
  type SectionId,
} from "./data/portfolioData";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { AboutSection } from "./components/AboutSection";
import { JourneySection } from "./components/JourneySection";
import { ProjectDoorsSection } from "./components/ProjectDoorsSection";
import { ContactSection } from "./components/ContactSection";
import { PullCordLamp } from "./components/PullCordLamp";
import { BrickGameModal } from "./components/BrickGameModal";
import { DoorRoomShowcase } from "./components/DoorRoomShowcase";

const LAMP_STORAGE_KEY = "aarya-lamp-dark";

const DOOR_HASH_MAP: Record<DoorId, string> = {
  web: "#/ai-full-stack-developer",
  uiux: "#/game-development",
};

function readDoorFromHash(): DoorId | null {
  const hash = window.location.hash;
  if (hash === DOOR_HASH_MAP.web) return "web";
  if (hash === DOOR_HASH_MAP.uiux) return "uiux";
  return null;
}

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>("home");
  const [scrolled, setScrolled] = useState(false);
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [gameOpen, setGameOpen] = useState(false);
  const [activeDoorPage, setActiveDoorPage] = useState<DoorId | null>(() =>
    readDoorFromHash()
  );
  const [pendingScrollToDoors, setPendingScrollToDoors] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    try {
      return localStorage.getItem(LAMP_STORAGE_KEY) === "true";
    } catch {
      return false;
    }
  });

  // Sync Tailwind v4 .dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try {
      localStorage.setItem(LAMP_STORAGE_KEY, String(isDark));
    } catch {
      // Ignore storage failures
    }
  }, [isDark]);

  // Sync separate door page with browser Back / Forward buttons
  useEffect(() => {
    const syncFromUrl = () => {
      const next = readDoorFromHash();
      setActiveDoorPage((prev) => {
        if (prev !== null && next === null) {
          setPendingScrollToDoors(true);
        }
        return next;
      });
    };
    window.addEventListener("popstate", syncFromUrl);
    window.addEventListener("hashchange", syncFromUrl);
    return () => {
      window.removeEventListener("popstate", syncFromUrl);
      window.removeEventListener("hashchange", syncFromUrl);
    };
  }, []);

  // Scroll back neatly to the doors section whenever returning from a door page
  useEffect(() => {
    if (activeDoorPage === null && pendingScrollToDoors) {
      setPendingScrollToDoors(false);
      window.requestAnimationFrame(() => {
        const el = document.getElementById("projects");
        if (el) {
          el.scrollIntoView({ behavior: "instant", block: "start" });
          setActiveSection("projects");
        }
      });
    }
  }, [activeDoorPage, pendingScrollToDoors]);

  // Smooth scroll-spy tracking active section & header elevation (only on main page)
  useEffect(() => {
    if (activeDoorPage !== null) {
      setShowTopBtn(false);
      return;
    }

    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setShowTopBtn(y > 420);

      const mid = y + window.innerHeight * 0.36;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= mid) {
          setActiveSection(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [activeDoorPage]);

  const scrollToSection = (id: SectionId) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSection(id);
    }
  };

  const handleEnterDoor = useCallback((id: DoorId) => {
    if (window.location.hash !== DOOR_HASH_MAP[id]) {
      window.history.pushState(null, "", DOOR_HASH_MAP[id]);
    }
    setActiveDoorPage(id);
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  const handleBackToDoors = useCallback(() => {
    if (readDoorFromHash() !== null) {
      window.history.pushState(null, "", window.location.pathname + window.location.search);
    }
    setPendingScrollToDoors(true);
    setActiveDoorPage(null);
  }, []);

  const activeDoorData = DOORS_DATA.find((d) => d.id === activeDoorPage) ?? null;

  return (
    <MotionConfig reducedMotion="user">
      <div className="brick-wall min-h-screen relative text-[var(--ink)]">
        {/* Continuous embossed LEGO stud plate overlay spanning every page */}
        <div
          aria-hidden="true"
          className="brick-wall-studs fixed inset-0 pointer-events-none z-0 opacity-95"
        />

        {/* Warm overhead studio lamp glow when evening cord is pulled */}
        <AnimatePresence>
          {isDark && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              aria-hidden="true"
              className="lamp-glow fixed inset-0 z-10 pointer-events-none"
            />
          )}
        </AnimatePresence>

        {/* Interactive wooden hanging pull-cord switch visible on all pages */}
        <PullCordLamp isDark={isDark} onToggle={() => setIsDark((d) => !d)} />

        {activeDoorData ? (
          /* Dedicated separate full page for the opened door */
          <AnimatePresence mode="wait">
            <DoorRoomShowcase
              key={activeDoorData.id}
              door={activeDoorData}
              onBack={handleBackToDoors}
              onPlayGame={() => setGameOpen(true)}
            />
          </AnimatePresence>
        ) : (
          <>
            {/* Single-row sticky top navigation bar */}
            <Navbar
              activeSection={activeSection}
              onNavigate={scrollToSection}
              scrolled={scrolled}
            />

            {/* Main portfolio flow */}
            <main className="relative z-10">
              <HeroSection
                onSeeProjects={() => scrollToSection("projects")}
                onPlayGame={() => setGameOpen(true)}
              />
              <AboutSection onContact={() => scrollToSection("contact")} />
              <JourneySection />
              <ProjectDoorsSection onEnterDoor={handleEnterDoor} />
              <ContactSection onNavigate={scrollToSection} />
            </main>

            {/* Floating glossy red scroll-to-top button */}
            <AnimatePresence>
              {showTopBtn && (
                <motion.button
                  type="button"
                  onClick={() => scrollToSection("home")}
                  aria-label="Scroll back to top"
                  initial={{ opacity: 0, scale: 0.7, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.7, y: 12 }}
                  transition={{ type: "spring", stiffness: 360, damping: 24 }}
                  className="brick-cta fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 h-12 w-12 rounded-full flex items-center justify-center text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D91E18]"
                >
                  <ArrowUp className="h-5 w-5" strokeWidth={2.6} />
                </motion.button>
              )}
            </AnimatePresence>
          </>
        )}

        {/* Live playable mini-game modal (works from Hero AND Game Development page) */}
        <BrickGameModal open={gameOpen} onClose={() => setGameOpen(false)} />
      </div>
    </MotionConfig>
  );
}
