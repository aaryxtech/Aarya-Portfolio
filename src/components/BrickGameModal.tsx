import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RotateCcw, Trophy, Volume2, VolumeX, X } from "lucide-react";

interface BrickGameModalProps {
  open: boolean;
  onClose: () => void;
}

interface PlacedBrick {
  x: number;
  width: number;
  color: string;
  perfect?: boolean;
}

const BRICK_COLORS = ["#D91E18", "#FFBE0B", "#203F6E", "#23883D", "#662946", "#BE7326"];
const BOARD_WIDTH = 320;
const START_WIDTH = 138;
const BRICK_HEIGHT = 24;
const BEST_KEY = "aarya-brick-stack-best";

function playSnapTone(combo: number, muted: boolean, gameOver = false) {
  if (muted) return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = gameOver ? "sawtooth" : "triangle";
    const baseFreq = gameOver ? 160 : 280 + Math.min(combo, 10) * 42;
    osc.frequency.setValueAtTime(baseFreq, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(
      gameOver ? 90 : baseFreq * 1.28,
      ctx.currentTime + 0.08
    );
    gain.gain.setValueAtTime(0.09, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + (gameOver ? 0.25 : 0.09));
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + (gameOver ? 0.26 : 0.1));
  } catch {
    // Skip silently if blocked
  }
}

export const BrickGameModal: React.FC<BrickGameModalProps> = ({ open, onClose }) => {
  const [stack, setStack] = useState<PlacedBrick[]>([
    { x: (BOARD_WIDTH - START_WIDTH) / 2, width: START_WIDTH, color: "#D91E18" },
  ]);
  const [moverX, setMoverX] = useState(0);
  const [moverWidth, setMoverWidth] = useState(START_WIDTH);
  const [combo, setCombo] = useState(0);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(() => {
    try {
      return Number(localStorage.getItem(BEST_KEY) || "0");
    } catch {
      return 0;
    }
  });
  const [gameOver, setGameOver] = useState(false);
  const [statusFlash, setStatusFlash] = useState<string | null>(null);
  const [muted, setMuted] = useState(false);

  const dirRef = useRef<1 | -1>(1);
  const xRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  const resetGame = useCallback(() => {
    xRef.current = 0;
    dirRef.current = 1;
    lastTimeRef.current = null;
    setStack([
      { x: (BOARD_WIDTH - START_WIDTH) / 2, width: START_WIDTH, color: "#D91E18" },
    ]);
    setMoverX(0);
    setMoverWidth(START_WIDTH);
    setScore(0);
    setCombo(0);
    setGameOver(false);
    setStatusFlash(null);
  }, []);

  useEffect(() => {
    if (!open || gameOver) return;

    const speed = Math.min(135 + score * 8, 320);

    const step = (time: number) => {
      if (lastTimeRef.current === null) lastTimeRef.current = time;
      const dt = Math.min((time - lastTimeRef.current) / 1000, 0.05);
      lastTimeRef.current = time;

      let nextX = xRef.current + dirRef.current * speed * dt;
      if (nextX <= 0) {
        nextX = 0;
        dirRef.current = 1;
      } else if (nextX + moverWidth >= BOARD_WIDTH) {
        nextX = BOARD_WIDTH - moverWidth;
        dirRef.current = -1;
      }
      xRef.current = nextX;
      setMoverX(nextX);
      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      lastTimeRef.current = null;
    };
  }, [open, gameOver, score, moverWidth]);

  const dropBrick = useCallback(() => {
    if (gameOver) {
      resetGame();
      return;
    }

    const top = stack[stack.length - 1];
    const currX = xRef.current;
    const overlapLeft = Math.max(top.x, currX);
    const overlapRight = Math.min(top.x + top.width, currX + moverWidth);
    const overlap = overlapRight - overlapLeft;

    if (overlap <= 4) {
      setGameOver(true);
      playSnapTone(0, muted, true);
      setStatusFlash("Missed the stack!");
      return;
    }

    const isPerfect = Math.abs(currX - top.x) <= 6;
    const finalX = isPerfect ? top.x : overlapLeft;
    const finalWidth = isPerfect ? top.width : overlap;
    const nextCombo = isPerfect ? combo + 1 : 0;
    const nextScore = score + 1 + (isPerfect ? Math.min(nextCombo, 3) : 0);
    const nextColor = BRICK_COLORS[stack.length % BRICK_COLORS.length];

    playSnapTone(nextCombo, muted);
    setStack((prev) => [
      ...prev,
      { x: finalX, width: finalWidth, color: nextColor, perfect: isPerfect },
    ]);
    setScore(nextScore);
    setCombo(nextCombo);
    setMoverWidth(finalWidth);

    if (isPerfect) {
      setStatusFlash(nextCombo >= 2 ? `Perfect x${nextCombo}` : "Perfect snap!");
      window.setTimeout(() => setStatusFlash(null), 700);
    } else {
      setStatusFlash(null);
    }

    if (nextScore > best) {
      setBest(nextScore);
      try {
        localStorage.setItem(BEST_KEY, String(nextScore));
      } catch {
        // Ignore storage error
      }
    }
  }, [gameOver, resetGame, stack, moverWidth, combo, score, best, muted]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Escape") onClose();
      if (e.code === "Space" || e.code === "Enter") {
        e.preventDefault();
        dropBrick();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, dropBrick, onClose]);

  // Keep camera focused smoothly on the top 10 bricks
  const visibleCount = 10;
  const startIdx = Math.max(0, stack.length - visibleCount);
  const visibleStack = stack.slice(startIdx);
  const activeColor = BRICK_COLORS[stack.length % BRICK_COLORS.length];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/65 backdrop-blur-sm p-4"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Brick Stack Studio playable game"
            initial={{ opacity: 0, scale: 0.92, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[400px] rounded-3xl border border-[var(--surface-border)] bg-[var(--wall-bg)] overflow-hidden shadow-[0_32px_70px_-14px_rgba(0,0,0,0.6)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--surface-border)] bg-[var(--surface)]">
              <div>
                <p className="font-mono-num text-[11px] font-bold tracking-[0.08em] text-[#C61515] dark:text-[#ff786e]">
                  LIVE GAME
                </p>
                <h3 className="font-display text-lg font-extrabold text-[var(--ink)]">
                  Brick Stack Studio
                </h3>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setMuted((m) => !m)}
                  aria-label={muted ? "Unmute sound effects" : "Mute sound effects"}
                  className="h-9 w-9 inline-flex items-center justify-center rounded-full border border-[var(--surface-border)] text-[var(--ink)] hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer"
                >
                  {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close game"
                  className="h-9 w-9 inline-flex items-center justify-center rounded-full border border-[var(--surface-border)] text-[var(--ink)] hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Score bar */}
            <div className="flex items-center justify-between px-5 py-3 text-sm font-mono-num">
              <div>
                <span className="text-[var(--ink-soft)] text-xs mr-1.5">SCORE</span>
                <strong className="text-xl text-[var(--ink)]">{score}</strong>
              </div>
              <div className="flex items-center gap-1.5 text-[var(--ink-muted)]">
                <Trophy className="h-4 w-4 text-[#d49600]" />
                <span className="text-xs">BEST</span>
                <strong className="text-base text-[var(--ink)]">{best}</strong>
              </div>
            </div>

            {/* Playable Board */}
            <div className="px-5 pb-5">
              <div
                onClick={dropBrick}
                role="button"
                tabIndex={0}
                aria-label={gameOver ? "Restart game" : "Drop moving brick"}
                className="relative mx-auto brick-wall rounded-2xl border border-[var(--surface-border)] overflow-hidden select-none cursor-pointer shadow-inner"
                style={{ width: BOARD_WIDTH, height: 310 }}
              >
                {/* Flash feedback */}
                <AnimatePresence>
                  {statusFlash && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute top-3 left-1/2 -translate-x-1/2 z-20 rounded-full bg-[#21120e] px-3.5 py-1 font-display text-xs font-bold text-[#ffdf6d] shadow-md whitespace-nowrap"
                    >
                      {statusFlash}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Moving brick waiting to drop */}
                {!gameOver && (
                  <div
                    className="absolute rounded-[4px] shadow-[0_6px_12px_rgba(0,0,0,0.24)]"
                    style={{
                      left: moverX,
                      bottom: visibleStack.length * BRICK_HEIGHT + 24,
                      width: moverWidth,
                      height: BRICK_HEIGHT - 2,
                      backgroundColor: activeColor,
                      boxShadow:
                        "inset 0 2px 1px rgba(255,255,255,0.35), inset 0 -3px 2px rgba(0,0,0,0.28)",
                    }}
                  />
                )}

                {/* Stacked bricks */}
                {visibleStack.map((brick, idx) => {
                  const studCount = Math.max(1, Math.floor(brick.width / 22));
                  return (
                    <motion.div
                      key={`${startIdx + idx}-${brick.width}`}
                      initial={{ scaleY: 1.15 }}
                      animate={{ scaleY: 1 }}
                      transition={{ type: "spring", stiffness: 520, damping: 24 }}
                      className="absolute rounded-[4px] flex items-start justify-around px-1"
                      style={{
                        left: brick.x,
                        bottom: idx * BRICK_HEIGHT + 12,
                        width: brick.width,
                        height: BRICK_HEIGHT - 1,
                        backgroundColor: brick.color,
                        boxShadow: brick.perfect
                          ? "inset 0 2px 2px rgba(255,255,255,0.55), 0 0 12px rgba(255,212,64,0.65)"
                          : "inset 0 2px 1px rgba(255,255,255,0.3), inset 0 -3px 2px rgba(0,0,0,0.28)",
                      }}
                    >
                      {Array.from({ length: studCount }).map((_, si) => (
                        <span
                          key={si}
                          className="h-1.5 w-3 -mt-1.5 rounded-t-[2px]"
                          style={{ backgroundColor: brick.color }}
                          aria-hidden="true"
                        />
                      ))}
                    </motion.div>
                  );
                })}

                {/* Game over overlay */}
                {gameOver && (
                  <div className="absolute inset-0 bg-[#1a100c]/55 backdrop-blur-[2px] flex flex-col items-center justify-center text-white p-4 text-center">
                    <p className="font-display text-2xl font-black">Tower topped out</p>
                    <p className="mt-1 text-sm text-white/85">
                      You stacked <strong className="font-mono-num">{score}</strong> bricks
                    </p>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        resetGame();
                      }}
                      className="brick-cta mt-4 inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold text-white cursor-pointer"
                    >
                      <RotateCcw className="h-4 w-4" />
                      <span>Play again</span>
                    </button>
                  </div>
                )}
              </div>

              <p className="mt-3 text-center text-xs font-medium text-[var(--ink-soft)]">
                Tap the board or press <strong className="font-mono-num text-[var(--ink)]">SPACE</strong> to snap each brick on top.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
