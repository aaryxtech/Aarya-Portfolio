import React, { useState } from "react";
import { motion } from "framer-motion";

interface PullCordLampProps {
  isDark: boolean;
  onToggle: () => void;
}

/** Synthesize a soft tactile wooden pull-chain click via Web Audio API */
function playCordClick(turnDark: boolean) {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(turnDark ? 360 : 520, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(turnDark ? 180 : 280, ctx.currentTime + 0.055);
    gain.gain.setValueAtTime(0.11, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.07);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.075);
  } catch {
    // Gracefully skip audio when blocked
  }
}

/**
 * Iconic dangling rope & turned wooden pull-cord lamp switch on the right edge.
 * Clicking or tapping pulls the knob down with spring physics and toggles
 * warm studio lamp mode across the entire portfolio.
 */
export const PullCordLamp: React.FC<PullCordLampProps> = ({ isDark, onToggle }) => {
  const [pulled, setPulled] = useState(false);

  const handlePull = () => {
    setPulled(true);
    playCordClick(!isDark);
    onToggle();
    window.setTimeout(() => setPulled(false), 320);
  };

  return (
    <div
      className="fixed top-0 right-3 sm:right-5 md:right-7 lg:right-9 z-[60] select-none pointer-events-none"
      aria-live="polite"
    >
      <div className="cord-sway">
        <motion.button
          type="button"
          onClick={handlePull}
          aria-label={isDark ? "Switch to bright studio daylight mode" : "Pull cord to switch to warm evening lamp mode"}
          title={isDark ? "Pull cord: Daylight mode" : "Pull cord: Evening lamp mode"}
          animate={{ y: pulled ? 26 : 0 }}
          whileHover={{ y: 8 }}
          whileTap={{ y: 30 }}
          transition={{ type: "spring", stiffness: 420, damping: 16 }}
          className="pointer-events-auto group flex flex-col items-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D91E18] focus-visible:ring-offset-4 rounded-b-full -mt-1"
        >
          {/* Braided rope */}
          <svg
            width="28"
            height="170"
            viewBox="0 0 28 210"
            className="w-6 sm:w-7 h-32 sm:h-44 md:h-48 lg:h-52 overflow-visible drop-shadow-[2px_4px_6px_rgba(40,22,12,0.22)]"
          >
            <defs>
              <linearGradient id="rope-grad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#8b6b4f" />
                <stop offset="50%" stopColor="#c4a684" />
                <stop offset="100%" stopColor="#6f5239" />
              </linearGradient>
              <radialGradient id="wood-knob" cx="38%" cy="35%" r="65%">
                <stop offset="0%" stopColor={isDark ? "#f6c97f" : "#a97349"} />
                <stop offset="58%" stopColor={isDark ? "#b87a3d" : "#6c4223"} />
                <stop offset="100%" stopColor={isDark ? "#5e3818" : "#3a200e"} />
              </radialGradient>
            </defs>
            {/* Cord string extending up above viewport */}
            <rect x="12.2" y="-32" width="3.6" height="196" fill="url(#rope-grad)" rx="1.8" />
            {/* Tiny subtle rope knot collar */}
            <ellipse cx="14" cy="162" rx="4.2" ry="3" fill="#6b4b32" />
            {/* Turned wooden teardrop knob */}
            <path
              d="M14 161 C18.5 161 24.5 176 24.5 186 C24.5 193.5 19.8 199 14 199 C8.2 199 3.5 193.5 3.5 186 C3.5 176 9.5 161 14 161 Z"
              fill="url(#wood-knob)"
            />
            {/* Specular wood highlight */}
            <ellipse
              cx="10.2"
              cy="183"
              rx="2.3"
              ry="7"
              transform="rotate(-10 10.2 183)"
              fill="#fff3df"
              fillOpacity={isDark ? 0.42 : 0.24}
            />
            {/* Tiny warm glow ring when lamp is ON */}
            {isDark && (
              <circle
                cx="14"
                cy="185"
                r="17"
                fill="none"
                stroke="#ffce75"
                strokeOpacity="0.45"
                strokeWidth="2"
              />
            )}
          </svg>
        </motion.button>
      </div>
    </div>
  );
};
