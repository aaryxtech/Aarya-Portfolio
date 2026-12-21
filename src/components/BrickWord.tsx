import React, { useId } from "react";
import { motion } from "framer-motion";

/**
 * Authentic 2-stud-thick 3D LEGO voxel glyphs matching the exact chunky
 * brick typography in the reference screenshots (PORTFOLIO, ABOUT ME,
 * 2026/2025/2024, SEND A MESSAGE).
 */
const GLYPHS: Record<string, string[]> = {
  A: [
    ".####.",
    "######",
    "##..##",
    "##..##",
    "######",
    "######",
    "##..##",
    "##..##",
    "##..##",
  ],
  B: [
    "#####.",
    "######",
    "##..##",
    "##..##",
    "#####.",
    "##..##",
    "##..##",
    "######",
    "#####.",
  ],
  D: [
    "#####.",
    "######",
    "##..##",
    "##..##",
    "##..##",
    "##..##",
    "##..##",
    "######",
    "#####.",
  ],
  E: [
    "######",
    "######",
    "##....",
    "##....",
    "#####.",
    "##....",
    "##....",
    "######",
    "######",
  ],
  F: [
    "######",
    "######",
    "##....",
    "##....",
    "#####.",
    "##....",
    "##....",
    "##....",
    "##....",
  ],
  G: [
    ".#####",
    "######",
    "##....",
    "##....",
    "##.###",
    "##..##",
    "##..##",
    "######",
    ".#####",
  ],
  I: [
    "####",
    "####",
    ".##.",
    ".##.",
    ".##.",
    ".##.",
    ".##.",
    "####",
    "####",
  ],
  L: [
    "##....",
    "##....",
    "##....",
    "##....",
    "##....",
    "##....",
    "##....",
    "######",
    "######",
  ],
  M: [
    "##...##",
    "###.###",
    "#######",
    "##.#.##",
    "##...##",
    "##...##",
    "##...##",
    "##...##",
    "##...##",
  ],
  N: [
    "##..##",
    "###.##",
    "###.##",
    "######",
    "##.###",
    "##.###",
    "##..##",
    "##..##",
    "##..##",
  ],
  O: [
    ".####.",
    "######",
    "##..##",
    "##..##",
    "##..##",
    "##..##",
    "##..##",
    "######",
    ".####.",
  ],
  P: [
    "#####.",
    "######",
    "##..##",
    "##..##",
    "######",
    "#####.",
    "##....",
    "##....",
    "##....",
  ],
  R: [
    "#####.",
    "######",
    "##..##",
    "##..##",
    "######",
    "#####.",
    "##.##.",
    "##..##",
    "##..##",
  ],
  S: [
    ".#####",
    "######",
    "##....",
    "##....",
    ".####.",
    "....##",
    "....##",
    "######",
    "#####.",
  ],
  T: [
    "######",
    "######",
    "..##..",
    "..##..",
    "..##..",
    "..##..",
    "..##..",
    "..##..",
    "..##..",
  ],
  U: [
    "##..##",
    "##..##",
    "##..##",
    "##..##",
    "##..##",
    "##..##",
    "##..##",
    "######",
    ".####.",
  ],
  "0": [
    ".####.",
    "######",
    "##..##",
    "##..##",
    "##..##",
    "##..##",
    "##..##",
    "######",
    ".####.",
  ],
  "2": [
    ".####.",
    "######",
    "....##",
    "...###",
    ".####.",
    "###...",
    "##....",
    "######",
    "######",
  ],
  "4": [
    "##..##",
    "##..##",
    "##..##",
    "##..##",
    "######",
    "######",
    "....##",
    "....##",
    "....##",
  ],
  "5": [
    "######",
    "######",
    "##....",
    "#####.",
    "######",
    "....##",
    "....##",
    "######",
    "#####.",
  ],
  "6": [
    ".####.",
    "######",
    "##....",
    "##....",
    "#####.",
    "######",
    "##..##",
    "######",
    ".####.",
  ],
  " ": [
    "...",
    "...",
    "...",
    "...",
    "...",
    "...",
    "...",
    "...",
    "...",
  ],
};

interface BrickWordProps {
  text: string;
  className?: string;
  ariaLabel?: string;
  letterGap?: number;
  variant?: "hero" | "year" | "contact";
}

/**
 * Guaranteed-visible 3D extruded red LEGO voxel typography.
 * NEVER uses whileInView inside SVG <g> so text is always crisp and visible
 * across every browser, device, and iframe viewport.
 */
export const BrickWord: React.FC<BrickWordProps> = ({
  text,
  className = "",
  ariaLabel,
  letterGap = 1.05,
  variant = "hero",
}) => {
  const uid = useId().replace(/:/g, "");
  const upper = text.toUpperCase();
  const unit = 14; // SVG units per stud
  const depthX = variant === "contact" ? 3.4 : 4.8;
  const depthY = variant === "contact" ? 4.4 : 6.6;

  let cursorX = 0;
  const letters: {
    char: string;
    offsetX: number;
    cells: { x: number; y: number }[];
    width: number;
  }[] = [];

  for (let i = 0; i < upper.length; i++) {
    const ch = upper[i];
    const grid = GLYPHS[ch] ?? GLYPHS[" "];
    const cols = grid[0].length;
    const cells: { x: number; y: number }[] = [];

    for (let r = 0; r < grid.length; r++) {
      for (let c = 0; c < cols; c++) {
        if (grid[r][c] === "#") {
          cells.push({
            x: c * unit,
            y: r * unit,
          });
        }
      }
    }

    letters.push({
      char: ch,
      offsetX: cursorX,
      cells,
      width: cols * unit,
    });

    cursorX += cols * unit + (ch === " " ? unit * 0.65 : unit * letterGap);
  }

  const rows = 9;
  const totalWidth = Math.max(cursorX - unit * letterGap + depthX + 14, 60);
  const totalHeight = rows * unit + depthY + 18;
  const gradPrefix = `bw-${uid}`;

  return (
    <motion.div
      initial={{ opacity: 0.92, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 280, damping: 24 }}
      className={`select-none block w-full ${className}`}
      role="img"
      aria-label={ariaLabel ?? text}
    >
      <svg
        viewBox={`-6 -6 ${totalWidth + 10} ${totalHeight + 6}`}
        className="w-full h-auto overflow-visible block"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`${gradPrefix}-face`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f02d22" />
            <stop offset="50%" stopColor="#d11614" />
            <stop offset="100%" stopColor="#ab0c0c" />
          </linearGradient>
          <linearGradient id={`${gradPrefix}-stud`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ff5b50" />
            <stop offset="48%" stopColor="#e21e18" />
            <stop offset="100%" stopColor="#990909" />
          </linearGradient>
          <linearGradient id={`${gradPrefix}-side`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8d0909" />
            <stop offset="100%" stopColor="#5e0404" />
          </linearGradient>
          <linearGradient id={`${gradPrefix}-bottom`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#9b0c0c" />
            <stop offset="100%" stopColor="#600404" />
          </linearGradient>
          <filter id={`${gradPrefix}-shadow`} x="-10%" y="-10%" width="130%" height="145%">
            <feDropShadow dx="4" dy="9" stdDeviation="4.5" floodColor="#551008" floodOpacity="0.28" />
          </filter>
        </defs>

        <g filter={`url(#${gradPrefix}-shadow)`}>
          {letters.map((letter, li) => {
            if (letter.char === " ") return null;
            return (
              <g
                key={`${letter.char}-${li}`}
                transform={`translate(${letter.offsetX}, 0)`}
                className="transition-transform duration-150 ease-out hover:translate-y-[3px]"
                style={{ cursor: "pointer" }}
              >
                {/* Layer 1: Extruded 3D bottom & right red brick walls */}
                {letter.cells.map((cell, ci) => {
                  const x = cell.x;
                  const y = cell.y;
                  const s = unit + 0.4;
                  return (
                    <g key={`ext-${ci}`}>
                      <polygon
                        points={`${x + s},${y} ${x + s + depthX},${y + depthY} ${x + s + depthX},${y + s + depthY} ${x + s},${y + s}`}
                        fill={`url(#${gradPrefix}-side)`}
                      />
                      <polygon
                        points={`${x},${y + s} ${x + s},${y + s} ${x + s + depthX},${y + s + depthY} ${x + depthX},${y + s + depthY}`}
                        fill={`url(#${gradPrefix}-bottom)`}
                      />
                    </g>
                  );
                })}

                {/* Layer 2: Glossy front brick tiles + cylindrical raised studs */}
                {letter.cells.map((cell, ci) => (
                  <g key={`face-${ci}`}>
                    <rect
                      x={cell.x}
                      y={cell.y}
                      width={unit + 0.35}
                      height={unit + 0.35}
                      rx={1.2}
                      fill={`url(#${gradPrefix}-face)`}
                      stroke="#ff7c70"
                      strokeOpacity={0.26}
                      strokeWidth={0.5}
                    />
                    <line
                      x1={cell.x + 1}
                      y1={cell.y + 0.8}
                      x2={cell.x + unit - 1}
                      y2={cell.y + 0.8}
                      stroke="#ff9e94"
                      strokeOpacity={0.38}
                      strokeWidth={0.8}
                    />
                    {/* Stud drop shadow */}
                    <circle
                      cx={cell.x + unit / 2 + 0.8}
                      cy={cell.y + unit / 2 + 1.4}
                      r={unit * 0.31}
                      fill="#6e0505"
                      fillOpacity={0.55}
                    />
                    {/* Raised cylindrical brick stud */}
                    <circle
                      cx={cell.x + unit / 2}
                      cy={cell.y + unit / 2}
                      r={unit * 0.3}
                      fill={`url(#${gradPrefix}-stud)`}
                      stroke="#a20b0b"
                      strokeWidth={0.55}
                    />
                    {/* Glossy specular dot */}
                    <circle
                      cx={cell.x + unit / 2 - 1}
                      cy={cell.y + unit / 2 - 1.1}
                      r={unit * 0.14}
                      fill="#ffb4ac"
                      fillOpacity={0.42}
                    />
                  </g>
                ))}
              </g>
            );
          })}
        </g>
      </svg>
    </motion.div>
  );
};

interface YellowBrickBurstProps {
  side?: "left" | "right" | "single";
  className?: string;
}

/**
 * Glossy tilted 1x2 yellow LEGO accent brick bursts — always visible.
 */
export const YellowBrickBurst: React.FC<YellowBrickBurstProps> = ({
  side = "left",
  className = "",
}) => {
  const isRight = side === "right";
  const uid = useId().replace(/:/g, "");
  const topGradId = `yb-top-${uid}`;
  const sideGradId = `yb-side-${uid}`;

  return (
    <div
      className={`pointer-events-none select-none flex flex-col gap-2.5 ${
        isRight ? "items-start" : "items-end"
      } ${className}`}
      aria-hidden="true"
    >
      <svg
        width="54"
        height="34"
        viewBox="0 0 60 38"
        style={{ transform: `rotate(${isRight ? -30 : 32}deg)` }}
        className="drop-shadow-[0_6px_8px_rgba(148,96,0,0.28)]"
      >
        <defs>
          <linearGradient id={topGradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffe156" />
            <stop offset="100%" stopColor="#f5bc0a" />
          </linearGradient>
          <linearGradient id={sideGradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e5a200" />
            <stop offset="100%" stopColor="#be7c00" />
          </linearGradient>
        </defs>
        <rect x="6" y="16" width="48" height="16" rx="2.5" fill={`url(#${sideGradId})`} />
        <rect x="6" y="9" width="48" height="14" rx="2.5" fill={`url(#${topGradId})`} />
        <ellipse cx="19" cy="12" rx="6.5" ry="4" fill="#d99400" />
        <ellipse cx="19" cy="9.5" rx="6.5" ry="3.8" fill="#ffe66d" stroke="#f0ae00" strokeWidth="0.6" />
        <ellipse cx="41" cy="12" rx="6.5" ry="4" fill="#d99400" />
        <ellipse cx="41" cy="9.5" rx="6.5" ry="3.8" fill="#ffe66d" stroke="#f0ae00" strokeWidth="0.6" />
      </svg>

      {side !== "single" && (
        <svg
          width="52"
          height="32"
          viewBox="0 0 60 38"
          style={{ transform: `rotate(${isRight ? 18 : -16}deg)` }}
          className={`drop-shadow-[0_6px_8px_rgba(148,96,0,0.28)] ${
            isRight ? "ml-2" : "mr-2"
          }`}
        >
          <rect x="6" y="16" width="48" height="16" rx="2.5" fill={`url(#${sideGradId})`} />
          <rect x="6" y="9" width="48" height="14" rx="2.5" fill={`url(#${topGradId})`} />
          <ellipse cx="19" cy="12" rx="6.5" ry="4" fill="#d99400" />
          <ellipse cx="19" cy="9.5" rx="6.5" ry="3.8" fill="#ffe66d" stroke="#f0ae00" strokeWidth="0.6" />
          <ellipse cx="41" cy="12" rx="6.5" ry="4" fill="#d99400" />
          <ellipse cx="41" cy="9.5" rx="6.5" ry="3.8" fill="#ffe66d" stroke="#f0ae00" strokeWidth="0.6" />
        </svg>
      )}
    </div>
  );
};
