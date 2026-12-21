import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { DOORS_DATA, type DoorCategory, type DoorId } from "../data/portfolioData";
import { YellowBrickBurst } from "./BrickWord";
import { CornerBricks } from "./CornerBricks";
import { DoorRoomShowcase } from "./DoorRoomShowcase";

interface ProjectDoorsSectionProps {
  onPlayGame: () => void;
}

export const ProjectDoorsSection: React.FC<ProjectDoorsSectionProps> = ({
  onPlayGame,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const doorRefs = useRef<Partial<Record<DoorId, HTMLButtonElement | null>>>({});
  const timeoutsRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timeoutsRef.current.forEach((id) => window.clearTimeout(id));
    timeoutsRef.current = [];
  }, []);

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timeoutsRef.current.push(id);
    return id;
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const [hoveredDoor, setHoveredDoor] = useState<DoorId | null>(null);
  const [phase, setPhase] = useState<"idle" | "zooming" | "open">("idle");
  const [activeDoorId, setActiveDoorId] = useState<DoorId | null>(null);
  const [zoomOrigin, setZoomOrigin] = useState<string>("50% 50%");

  const activeDoor: DoorCategory | undefined = DOORS_DATA.find(
    (d) => d.id === activeDoorId
  );

  const handleOpenDoor = (id: DoorId) => {
    if (phase !== "idle") return;
    clearTimers();

    // Lock zoom origin right onto the clicked doorway opening center
    const stageEl = stageRef.current;
    const doorEl = doorRefs.current[id];
    if (stageEl && doorEl) {
      const sRect = stageEl.getBoundingClientRect();
      const dRect = doorEl.getBoundingClientRect();
      const ox = ((dRect.left + dRect.width / 2 - sRect.left) / sRect.width) * 100;
      const oy = ((dRect.top + dRect.height * 0.52 - sRect.top) / sRect.height) * 100;
      setZoomOrigin(`${ox}% ${oy}%`);
    } else {
      setZoomOrigin("50% 50%");
    }

    setActiveDoorId(id);
    setPhase("zooming");

    // Launch full-screen room showcase right as the camera flies through the open doorway
    schedule(() => {
      setPhase("open");
    }, 540);
  };

  const handleBackToDoors = useCallback(() => {
    clearTimers();
    setPhase("zooming");
    schedule(() => {
      setPhase("idle");
      schedule(() => {
        setActiveDoorId(null);
      }, 320);
    }, 240);
  }, [clearTimers, schedule]);

  const isZoomed = phase === "zooming" || phase === "open";

  return (
    <section
      id="projects"
      className="relative min-h-[92svh] flex flex-col justify-between overflow-x-clip pt-20 sm:pt-24"
    >
      {/* Headline block */}
      <motion.div
        animate={{
          opacity: isZoomed ? 0 : 1,
          y: isZoomed ? -28 : 0,
        }}
        transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 mx-auto w-full max-w-[1180px] px-4 sm:px-8 lg:px-10 text-center"
      >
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
      </motion.div>

      {/* Camera-Zoomable Doors Stage */}
      <motion.div
        ref={stageRef}
        animate={{
          scale: isZoomed ? 4.1 : 1,
          opacity: phase === "open" ? 0 : 1,
        }}
        transition={{
          duration: phase === "zooming" ? 0.64 : 0.46,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{ transformOrigin: zoomOrigin }}
        className="relative z-20 mt-10 sm:mt-14 w-full will-change-transform"
      >
        {/* Continuous white brick baseboard/skirting running behind the base of both doors */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 right-0 bottom-[66px] sm:bottom-[86px] h-7 sm:h-9 bg-gradient-to-b from-[#fffdf7] to-[#e9dec8] dark:from-[#3a2e27] dark:to-[#271d18] border-t border-b border-[#d9ccb2] dark:border-white/10 shadow-[0_3px_10px_rgba(65,38,16,0.12)] z-0"
        />

        {/* 2 Arched Fluted Doors */}
        <div className="relative z-10 mx-auto max-w-[500px] px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-2 gap-6 sm:gap-10 md:gap-12 items-end justify-items-center">
            {DOORS_DATA.map((door) => {
              const isOpen = activeDoorId === door.id && isZoomed;
              const isHovered = hoveredDoor === door.id && phase === "idle";

              return (
                <button
                  key={door.id}
                  ref={(el) => {
                    doorRefs.current[door.id] = el;
                  }}
                  type="button"
                  onClick={() => handleOpenDoor(door.id)}
                  onMouseEnter={() => setHoveredDoor(door.id)}
                  onMouseLeave={() => setHoveredDoor(null)}
                  onFocus={() => setHoveredDoor(door.id)}
                  onBlur={() => setHoveredDoor(null)}
                  aria-label={`Open ${door.fullTitle} door`}
                  className="group relative w-full max-w-[178px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D91E18] focus-visible:ring-offset-4 rounded-t-full"
                >
                  {/* Smooth White Arched Frame (no studs/bulbs) */}
                  <div className="relative p-[11px] sm:p-[13px] pb-0 rounded-t-[999px] bg-gradient-to-b from-[#fffdf9] via-[#f4ebda] to-[#dfd1b7] dark:from-[#f0e5d2] dark:via-[#dfd1ba] dark:to-[#c2b195] shadow-[0_14px_26px_-8px_rgba(55,32,12,0.34),inset_0_2px_2px_rgba(255,255,255,0.92)]">
                    <svg
                      viewBox="0 0 128 280"
                      className="pointer-events-none absolute inset-0 w-full h-full z-10"
                      aria-hidden="true"
                    >
                      <line x1="0" y1="112" x2="12" y2="112" stroke="#c8b799" strokeWidth="1" strokeOpacity="0.65" />
                      <line x1="0" y1="170" x2="12" y2="170" stroke="#c8b799" strokeWidth="1" strokeOpacity="0.65" />
                      <line x1="0" y1="226" x2="12" y2="226" stroke="#c8b799" strokeWidth="1" strokeOpacity="0.65" />
                      <line x1="116" y1="112" x2="128" y2="112" stroke="#c8b799" strokeWidth="1" strokeOpacity="0.65" />
                      <line x1="116" y1="170" x2="128" y2="170" stroke="#c8b799" strokeWidth="1" strokeOpacity="0.65" />
                      <line x1="116" y1="226" x2="128" y2="226" stroke="#c8b799" strokeWidth="1" strokeOpacity="0.65" />
                      <line x1="64" y1="0" x2="64" y2="11" stroke="#c8b799" strokeWidth="0.9" strokeOpacity="0.55" />
                      <line x1="36" y1="8" x2="42" y2="17" stroke="#c8b799" strokeWidth="0.9" strokeOpacity="0.55" />
                      <line x1="92" y1="8" x2="86" y2="17" stroke="#c8b799" strokeWidth="0.9" strokeOpacity="0.55" />
                      <line x1="12" y1="30" x2="22" y2="38" stroke="#c8b799" strokeWidth="0.9" strokeOpacity="0.55" />
                      <line x1="116" y1="30" x2="106" y2="38" stroke="#c8b799" strokeWidth="0.9" strokeOpacity="0.55" />
                    </svg>

                    {/* Recessed Doorway Opening */}
                    <div
                      className="relative aspect-[1/2.48] w-full rounded-t-[999px] overflow-hidden shadow-[inset_0_8px_16px_rgba(0,0,0,0.62)]"
                      style={{
                        perspective: "1000px",
                        background: isOpen
                          ? "radial-gradient(circle at 50% 50%, #fffdf7 0%, #fbf6ea 65%, #eedfbc 100%)"
                          : `radial-gradient(circle at 55% 48%, #fff6dc 0%, ${door.glowColor} 46%, #1c1310 95%)`,
                      }}
                    >
                      {/* Warm cream portal light inside the opened door */}
                      <motion.div
                        animate={{ opacity: isOpen ? 1 : 0.25 }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-0 flex flex-col items-center justify-center px-3 text-center"
                      >
                        <span className="font-mono-num text-[10px] font-bold tracking-[0.1em] text-[#21120E]/75">
                          ENTER
                        </span>
                      </motion.div>

                      {/* 3D Swinging Fluted Vertical-Plank Door Leaf */}
                      <motion.div
                        animate={{
                          rotateY: isOpen ? -92 : isHovered ? -18 : 0,
                        }}
                        transition={{
                          duration: isOpen ? 0.46 : 0.28,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        style={{
                          transformOrigin: "left center",
                          backgroundColor: door.doorColor,
                          boxShadow: `inset -10px 0 18px ${door.doorShade}, inset 4px 0 8px rgba(255,255,255,0.12)`,
                        }}
                        className="absolute inset-0 rounded-t-[999px] door-flutes flex flex-col items-center"
                      >
                        <div className="pointer-events-none absolute inset-0 rounded-t-[999px] shadow-[inset_0_10px_14px_rgba(0,0,0,0.34)]" />
                        <div className="pointer-events-none absolute inset-x-0 top-[24%] h-px bg-black/15" />
                        <div className="pointer-events-none absolute inset-x-0 top-[52%] h-px bg-black/12" />
                        <div className="pointer-events-none absolute inset-x-0 top-[76%] h-px bg-black/15" />

                        {/* Brass Nameplate */}
                        <div className="brass-plate relative mt-[42%] w-[92%] px-2 py-2.5 sm:py-3 rounded-[3px] text-center z-10">
                          <div className="font-display text-[8.5px] sm:text-[9.5px] font-extrabold leading-[1.2] tracking-[0.015em] text-[#21120e] whitespace-nowrap">
                            <div>{door.labelLine1}</div>
                            <div>{door.labelLine2}</div>
                          </div>
                        </div>

                        {/* Horizontal Brushed Brass Lever Handle + Keyhole */}
                        <div className="absolute right-2 sm:right-3 top-[66%] flex flex-col items-center gap-2 z-10">
                          <motion.div
                            animate={{ rotate: isOpen ? -24 : isHovered ? -14 : 0 }}
                            transition={{ type: "spring", stiffness: 360, damping: 16 }}
                            style={{ transformOrigin: "82% 50%" }}
                            className="relative flex items-center"
                          >
                            <div className="h-2.5 sm:h-3 w-9 sm:w-11 rounded-full bg-gradient-to-b from-[#f8e6ae] via-[#d8b159] to-[#987225] shadow-[0_3px_5px_rgba(0,0,0,0.45)]" />
                            <div className="-ml-2.5 h-5 w-5 rounded-full bg-gradient-to-br from-[#f8e6ae] to-[#987225] shadow-[0_2px_4px_rgba(0,0,0,0.42)] border border-[#7c5c1f]/45" />
                          </motion.div>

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

        {/* True 3D Perspective Cream Studded LEGO Baseplate Floor */}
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
          <div className="pointer-events-none absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-[#5d4323]/22 to-transparent" />
        </div>
      </motion.div>

      <CornerBricks position="section" />

      {/* Warm cream flash portal bridge during peak camera fly-through */}
      <AnimatePresence>
        {phase === "zooming" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.92 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.36 }}
            className="fixed inset-0 z-40 pointer-events-none bg-[var(--wall-bg)]"
          />
        )}
      </AnimatePresence>

      {/* Full-Screen Room Showcase Page (exact attached layout) */}
      <AnimatePresence>
        {phase === "open" && activeDoor && (
          <DoorRoomShowcase
            door={activeDoor}
            onBack={handleBackToDoors}
            onPlayGame={() => {
              handleBackToDoors();
              schedule(onPlayGame, 220);
            }}
          />
        )}
      </AnimatePresence>
    </section>
  );
};
