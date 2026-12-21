import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Play, X } from "lucide-react";
import { DOORS_DATA, type DoorCategory, type DoorId } from "../data/portfolioData";
import { YellowBrickBurst } from "./BrickWord";
import { CornerBricks } from "./CornerBricks";

interface ProjectDoorsSectionProps {
  onPlayGame: () => void;
}

/**
 * Generates radial arch stud dots along the outer curve of the white brick frame
 * to match the exact arched brick blocks in Screenshot 4.
 */
const ARCH_FRAME_STUDS = [
  { cx: 64, cy: 13 },
  { cx: 43, cy: 20 },
  { cx: 85, cy: 20 },
  { cx: 25, cy: 36 },
  { cx: 103, cy: 36 },
  { cx: 13, cy: 61 },
  { cx: 115, cy: 61 },
];

export const ProjectDoorsSection: React.FC<ProjectDoorsSectionProps> = ({
  onPlayGame,
}) => {
  const [hoveredDoor, setHoveredDoor] = useState<DoorId | null>(null);
  const [swingingDoor, setSwingingDoor] = useState<DoorId | null>(null);
  const [selectedDoorId, setSelectedDoorId] = useState<DoorId | null>(null);

  const selectedDoor: DoorCategory | undefined = DOORS_DATA.find(
    (d) => d.id === selectedDoorId
  );

  const handleOpenDoor = (id: DoorId) => {
    setSwingingDoor(id);
    window.setTimeout(() => {
      setSelectedDoorId(id);
    }, 280);
  };

  const handleCloseModal = () => {
    setSelectedDoorId(null);
    window.setTimeout(() => setSwingingDoor(null), 180);
  };

  return (
    <section
      id="projects"
      className="relative min-h-[92svh] flex flex-col justify-between overflow-x-clip pt-20 sm:pt-24"
    >
      {/* Headline block matching Screenshot 4 */}
      <div className="relative z-20 mx-auto w-full max-w-[1180px] px-4 sm:px-8 lg:px-10 text-center">
        <div className="inline-flex items-center justify-center gap-3 sm:gap-5">
          <YellowBrickBurst
            side="left"
            className="hidden sm:flex shrink-0 scale-75 md:scale-95"
          />
          <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.85rem] font-black tracking-[-0.025em] text-[#45130f] dark:text-[#fbf2e1] leading-[1.06] text-balance drop-shadow-[0_4px_10px_rgba(95,38,18,0.12)]">
            Magic happens behind the doors
          </h2>
          <YellowBrickBurst
            side="right"
            className="hidden sm:flex shrink-0 scale-75 md:scale-95"
          />
        </div>
      </div>

      {/* Doors Stage + Exact Horizontal Baseboard Plinth + True 3D Perspective Stud Floor */}
      <div className="relative z-20 mt-10 sm:mt-14 w-full">
        {/* Continuous white brick baseboard/skirting running behind the base of all 4 doors */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 right-0 bottom-[66px] sm:bottom-[86px] h-7 sm:h-9 bg-gradient-to-b from-[#fffdf7] to-[#e9dec8] dark:from-[#3a2e27] dark:to-[#271d18] border-t border-b border-[#d9ccb2] dark:border-white/10 shadow-[0_3px_10px_rgba(65,38,16,0.12)] z-0"
        />

        {/* 2 Arched Fluted Doors */}
        <div className="relative z-10 mx-auto max-w-[560px] px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-2 gap-5 sm:gap-10 md:gap-12 items-end justify-items-center">
            {DOORS_DATA.map((door) => {
              const isOpen = swingingDoor === door.id || selectedDoorId === door.id;
              const isHovered = hoveredDoor === door.id;

              return (
                <button
                  key={door.id}
                  type="button"
                  onClick={() => handleOpenDoor(door.id)}
                  onMouseEnter={() => setHoveredDoor(door.id)}
                  onMouseLeave={() => setHoveredDoor(null)}
                  onFocus={() => setHoveredDoor(door.id)}
                  onBlur={() => setHoveredDoor(null)}
                  aria-label={`Open ${door.fullTitle} door to view ${door.projects.length} projects`}
                  className="group relative w-full max-w-[218px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D91E18] focus-visible:ring-offset-4 rounded-t-full"
                >
                  {/* Segmented White Arched LEGO Brick Frame */}
                  <div className="relative p-[13px] sm:p-[16px] pb-0 rounded-t-[999px] bg-gradient-to-b from-[#fffdf9] via-[#f4ebda] to-[#dfd1b7] dark:from-[#f0e5d2] dark:via-[#dfd1ba] dark:to-[#c2b195] shadow-[0_14px_26px_-8px_rgba(55,32,12,0.34),inset_0_2px_2px_rgba(255,255,255,0.92)]">
                    {/* Crisp SVG brick segment lines + embossed arch studs */}
                    <svg
                      viewBox="0 0 128 240"
                      className="pointer-events-none absolute inset-0 w-full h-full z-10"
                      aria-hidden="true"
                    >
                      {/* Side vertical brick mortar joints */}
                      <line x1="0" y1="104" x2="14" y2="104" stroke="#c8b799" strokeWidth="1" strokeOpacity="0.65" />
                      <line x1="0" y1="156" x2="14" y2="156" stroke="#c8b799" strokeWidth="1" strokeOpacity="0.65" />
                      <line x1="0" y1="204" x2="14" y2="204" stroke="#c8b799" strokeWidth="1" strokeOpacity="0.65" />
                      <line x1="114" y1="104" x2="128" y2="104" stroke="#c8b799" strokeWidth="1" strokeOpacity="0.65" />
                      <line x1="114" y1="156" x2="128" y2="156" stroke="#c8b799" strokeWidth="1" strokeOpacity="0.65" />
                      <line x1="114" y1="204" x2="128" y2="204" stroke="#c8b799" strokeWidth="1" strokeOpacity="0.65" />

                      {/* Radial keystone arch block seams */}
                      <line x1="64" y1="0" x2="64" y2="12" stroke="#c8b799" strokeWidth="0.9" strokeOpacity="0.55" />
                      <line x1="36" y1="8" x2="42" y2="18" stroke="#c8b799" strokeWidth="0.9" strokeOpacity="0.55" />
                      <line x1="92" y1="8" x2="86" y2="18" stroke="#c8b799" strokeWidth="0.9" strokeOpacity="0.55" />
                      <line x1="12" y1="30" x2="22" y2="38" stroke="#c8b799" strokeWidth="0.9" strokeOpacity="0.55" />
                      <line x1="116" y1="30" x2="106" y2="38" stroke="#c8b799" strokeWidth="0.9" strokeOpacity="0.55" />

                      {/* Raised round studs on top arch */}
                      {ARCH_FRAME_STUDS.map((st, idx) => (
                        <g key={idx}>
                          <circle cx={st.cx} cy={st.cy + 1} r="4.2" fill="#c5b293" fillOpacity="0.55" />
                          <circle
                            cx={st.cx}
                            cy={st.cy}
                            r="4"
                            fill="#fffbf2"
                            stroke="#d4c4a8"
                            strokeWidth="0.8"
                          />
                        </g>
                      ))}

                      {/* Side column embossed round studs */}
                      {[88, 128, 178].map((sy) => (
                        <g key={sy}>
                          <circle cx="6.5" cy={sy + 1} r="3.6" fill="#c5b293" fillOpacity="0.5" />
                          <circle cx="6.5" cy={sy} r="3.4" fill="#fffbf2" stroke="#d4c4a8" strokeWidth="0.7" />
                          <circle cx="121.5" cy={sy + 1} r="3.6" fill="#c5b293" fillOpacity="0.5" />
                          <circle cx="121.5" cy={sy} r="3.4" fill="#fffbf2" stroke="#d4c4a8" strokeWidth="0.7" />
                        </g>
                      ))}
                    </svg>

                    {/* Recessed Doorway Opening */}
                    <div
                      className="relative aspect-[1/2.02] w-full rounded-t-[999px] overflow-hidden shadow-[inset_0_8px_16px_rgba(0,0,0,0.62)]"
                      style={{
                        perspective: "1100px",
                        background: `radial-gradient(circle at 55% 48%, #fff6dc 0%, ${door.glowColor} 46%, #1c1310 95%)`,
                      }}
                    >
                      {/* Warm room peek text when door swings/cracks open */}
                      <div className="absolute inset-0 flex flex-col items-center justify-center px-3 text-center">
                        <span className="font-mono-num text-xs font-bold tracking-[0.08em] text-[#21120E]/90">
                          {door.projects.length} BUILDS
                        </span>
                        <span className="mt-1 font-display text-xs font-extrabold text-[#21120E]">
                          Open →
                        </span>
                      </div>

                      {/* 3D Swinging Fluted Vertical-Plank Door Leaf */}
                      <motion.div
                        animate={{
                          rotateY: isOpen ? -74 : isHovered ? -16 : 0,
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 200,
                          damping: 20,
                        }}
                        style={{
                          transformOrigin: "left center",
                          backgroundColor: door.doorColor,
                          boxShadow: `inset -10px 0 18px ${door.doorShade}, inset 4px 0 8px rgba(255,255,255,0.12)`,
                        }}
                        className="absolute inset-0 rounded-t-[999px] door-flutes flex flex-col items-center"
                      >
                        {/* Dark recessed arch inner groove & plank cross seams matching Screenshot 4 */}
                        <div className="pointer-events-none absolute inset-0 rounded-t-[999px] shadow-[inset_0_10px_14px_rgba(0,0,0,0.34)]" />
                        <div className="pointer-events-none absolute inset-x-0 top-[24%] h-px bg-black/15" />
                        <div className="pointer-events-none absolute inset-x-0 top-[52%] h-px bg-black/12" />
                        <div className="pointer-events-none absolute inset-x-0 top-[76%] h-px bg-black/15" />

                        {/* Gold / Brass Beveled Nameplate with 4 corner round studs */}
                        <div className="brass-plate relative mt-[40%] w-[86%] px-2 py-2.5 sm:py-3 rounded-[3px] text-center z-10">
                          <span className="absolute left-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-[#9b7427]/75 shadow-inner" aria-hidden="true" />
                          <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-[#9b7427]/75 shadow-inner" aria-hidden="true" />
                          <span className="absolute left-1.5 bottom-1.5 h-1.5 w-1.5 rounded-full bg-[#9b7427]/75 shadow-inner" aria-hidden="true" />
                          <span className="absolute right-1.5 bottom-1.5 h-1.5 w-1.5 rounded-full bg-[#9b7427]/75 shadow-inner" aria-hidden="true" />
                          <div className="font-display text-[11px] sm:text-[13px] font-extrabold leading-[1.12] tracking-[0.04em] text-[#21120e]">
                            <div>{door.labelLine1}</div>
                            <div>{door.labelLine2}</div>
                          </div>
                        </div>

                        {/* Horizontal Brushed Brass Lever Handle + Escutcheon Keyhole */}
                        <div className="absolute right-2 sm:right-3 top-[66%] flex flex-col items-center gap-2 z-10">
                          <motion.div
                            animate={{ rotate: isHovered ? -14 : 0 }}
                            transition={{ type: "spring", stiffness: 360, damping: 16 }}
                            style={{ transformOrigin: "82% 50%" }}
                            className="relative flex items-center"
                          >
                            <div className="h-2.5 sm:h-3 w-9 sm:w-11 rounded-full bg-gradient-to-b from-[#f8e6ae] via-[#d8b159] to-[#987225] shadow-[0_3px_5px_rgba(0,0,0,0.45)]" />
                            <div className="-ml-2.5 h-5 w-5 rounded-full bg-gradient-to-br from-[#f8e6ae] to-[#987225] shadow-[0_2px_4px_rgba(0,0,0,0.42)] border border-[#7c5c1f]/45" />
                          </motion.div>

                          {/* Keyhole plate */}
                          <div className="h-5 w-4 rounded-full bg-gradient-to-b from-[#f0d894] to-[#9d772c] shadow-[0_2px_4px_rgba(0,0,0,0.42)] flex items-center justify-center">
                            <span className="h-2.5 w-1 rounded-full bg-[#1a0f08]" aria-hidden="true" />
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* TRUE 3D Perspective Cream Studded LEGO Baseplate Floor (matches Screenshot 4!) */}
        <div
          aria-hidden="true"
          className="relative w-full h-[68px] sm:h-[88px] overflow-hidden border-t border-[#cbb896] dark:border-white/15 bg-gradient-to-b from-[#dfd0b4] via-[#ede2cb] to-[#f8f1e2] dark:from-[#211814] dark:via-[#2a1f19] dark:to-[#1e1714]"
          style={{ perspective: "360px" }}
        >
          <div
            className="absolute -left-[25%] -right-[25%] -top-10 h-[280px]"
            style={{
              transform: "rotateX(62deg)",
              transformOrigin: "center top",
            }}
          >
            <div className="door-floor-grid w-full h-full" />
          </div>
          {/* Soft ambient occlusion shadow right along the door base line */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-[#5d4323]/22 to-transparent" />
        </div>
      </div>

      {/* Bottom corner LEGO stacks framing the floor edges */}
      <CornerBricks position="section" />

      {/* Interactive Project Showcase Modal */}
      <AnimatePresence>
        {selectedDoor && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseModal}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-3 sm:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`${selectedDoor.fullTitle} projects`}
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[880px] max-h-[88svh] flex flex-col overflow-hidden rounded-3xl border border-[var(--surface-border)] bg-[var(--wall-bg)] shadow-[0_32px_70px_-16px_rgba(20,10,4,0.55)]"
            >
              <div
                className="flex items-start justify-between gap-4 px-6 sm:px-8 py-5 sm:py-6 text-white"
                style={{
                  background: `linear-gradient(135deg, ${selectedDoor.doorColor} 0%, ${selectedDoor.doorShade} 100%)`,
                }}
              >
                <div>
                  <p className="font-mono-num text-xs tracking-[0.1em] text-white/80">
                    Behind the door · {selectedDoor.projects.length} builds
                  </p>
                  <h3 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
                    {selectedDoor.fullTitle}
                  </h3>
                  <p className="mt-1.5 text-sm text-white/85 max-w-xl">
                    {selectedDoor.tagline}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleCloseModal}
                  aria-label="Close project showcase"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto px-6 sm:px-8 py-3 border-b border-[var(--surface-border)] bg-[var(--surface)]/70">
                {DOORS_DATA.map((d) => {
                  const active = d.id === selectedDoor.id;
                  return (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => {
                        setSwingingDoor(d.id);
                        setSelectedDoorId(d.id);
                      }}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-all ${
                        active
                          ? "text-white shadow-sm"
                          : "text-[var(--ink-muted)] hover:bg-black/5 dark:hover:bg-white/5"
                      }`}
                      style={active ? { backgroundColor: d.doorColor } : undefined}
                    >
                      {d.fullTitle}
                    </button>
                  );
                })}
              </div>

              <div className="overflow-y-auto p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-5">
                {selectedDoor.projects.map((project, pi) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: pi * 0.05 }}
                    className="flex flex-col justify-between rounded-2xl border border-[var(--surface-border)] bg-[var(--surface)] p-5 shadow-[0_8px_22px_-14px_rgba(60,35,15,0.22)]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs font-mono-num text-[var(--ink-soft)]">
                        <span>
                          {project.type} · {project.year}
                        </span>
                      </div>

                      <h4 className="mt-1.5 font-display text-xl font-extrabold text-[var(--ink)]">
                        {project.title}
                      </h4>

                      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                        {project.summary}
                      </p>

                      <ul className="mt-3.5 space-y-1.5 text-xs sm:text-[13px] text-[var(--ink-muted)]">
                        {project.highlights.map((h, hi) => (
                          <li key={hi} className="flex items-start gap-2">
                            <CheckCircle2
                              className="h-4 w-4 shrink-0 mt-0.5"
                              style={{ color: project.accent }}
                            />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 pt-3.5 border-t border-[var(--surface-border)] flex items-center justify-between gap-3">
                      <span className="text-xs font-medium text-[var(--ink-soft)] truncate">
                        {project.stack.join(" · ")}
                      </span>

                      {project.isGame ? (
                        <button
                          type="button"
                          onClick={() => {
                            handleCloseModal();
                            onPlayGame();
                          }}
                          className="brick-cta inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold text-white cursor-pointer whitespace-nowrap shrink-0"
                        >
                          <Play className="h-3 w-3 fill-white" />
                          <span>Play now</span>
                        </button>
                      ) : (
                        <a
                          href="#contact"
                          onClick={handleCloseModal}
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#C61515] dark:text-[#ff786e] hover:underline whitespace-nowrap shrink-0"
                        >
                          <span>Ask about this</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
