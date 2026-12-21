import React from "react";

interface IsoBrickProps {
  x: number;
  y: number;
  w?: number;
  h?: number;
  d?: number;
  studsX?: number;
  studsY?: number;
  color: "red" | "yellow" | "cream" | "green";
}

const PALETTES = {
  red: {
    top: "#eb2f24",
    front: "#d01914",
    side: "#9e0e0b",
    studTop: "#f6463b",
    studSide: "#b5120f",
    hi: "#ff8c82",
  },
  yellow: {
    top: "#ffe144",
    front: "#ffbe0b",
    side: "#de9800",
    studTop: "#ffeb70",
    studSide: "#e6a200",
    hi: "#fff7b8",
  },
  cream: {
    top: "#fffcf5",
    front: "#f2e8d4",
    side: "#dcd0b8",
    studTop: "#ffffff",
    studSide: "#e2d6be",
    hi: "#ffffff",
  },
  green: {
    top: "#2fa34b",
    front: "#22823a",
    side: "#145c26",
    studTop: "#44ba60",
    studSide: "#1b6e30",
    hi: "#83e39a",
  },
};

/**
 * Crisp 3D isometric glossy plastic brick — guaranteed immediately visible
 * without relying on SVG child IntersectionObserver triggers.
 */
const IsoBrick: React.FC<IsoBrickProps> = ({
  x,
  y,
  w = 68,
  h = 46,
  d = 26,
  studsX = 2,
  studsY = 2,
  color,
}) => {
  const p = PALETTES[color];
  const dx = d * 0.72;
  const dy = d * 0.42;

  const studs: { cx: number; cy: number }[] = [];
  for (let sy = 0; sy < studsY; sy++) {
    for (let sx = 0; sx < studsX; sx++) {
      const fx = (sx + 0.5) / studsX;
      const fy = (sy + 0.5) / studsY;
      studs.push({
        cx: x + fx * w + (1 - fy) * dx,
        cy: y - (1 - fy) * dy,
      });
    }
  }

  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={p.front} />
      <polygon
        points={`${x + w},${y} ${x + w + dx},${y - dy} ${x + w + dx},${y + h - dy} ${x + w},${y + h}`}
        fill={p.side}
      />
      <polygon
        points={`${x},${y} ${x + dx},${y - dy} ${x + w + dx},${y - dy} ${x + w},${y}`}
        fill={p.top}
      />
      <line x1={x} y1={y + 0.8} x2={x + w} y2={y + 0.8} stroke={p.hi} strokeOpacity="0.65" strokeWidth="1.2" />
      <line x1={x + w} y1={y} x2={x + w} y2={y + h} stroke="#000000" strokeOpacity="0.14" strokeWidth="1" />

      {studs.map((st, idx) => (
        <g key={idx}>
          <rect x={st.cx - 8.5} y={st.cy - 8.5} width={17} height={8.5} fill={p.studSide} />
          <ellipse cx={st.cx} cy={st.cy} rx={8.5} ry={4.2} fill={p.studSide} />
          <ellipse
            cx={st.cx}
            cy={st.cy - 8.5}
            rx={8.5}
            ry={4.2}
            fill={p.studTop}
            stroke={p.hi}
            strokeOpacity="0.48"
            strokeWidth="0.6"
          />
        </g>
      ))}
    </g>
  );
};

interface CornerBricksProps {
  position?: "section" | "fixed";
}

/**
 * Glossy red, yellow, cream, and green stacked LEGO corner piles matching all 5 screenshots.
 */
export const CornerBricks: React.FC<CornerBricksProps> = ({
  position = "section",
}) => {
  const posClass =
    position === "fixed"
      ? "fixed bottom-0 pointer-events-none z-20 select-none"
      : "absolute bottom-0 pointer-events-none z-10 select-none";

  return (
    <>
      <svg
        viewBox="0 0 265 180"
        className={`${posClass} left-0 w-36 sm:w-48 md:w-60 lg:w-64 h-auto drop-shadow-[0_12px_20px_rgba(65,30,12,0.18)]`}
        aria-hidden="true"
      >
        <IsoBrick x={-18} y={62} w={60} h={120} d={32} studsX={2} studsY={2} color="red" />
        <IsoBrick x={26} y={92} w={74} h={90} d={34} studsX={2} studsY={2} color="yellow" />
        <IsoBrick x={-26} y={118} w={56} h={68} d={28} studsX={2} studsY={2} color="red" />
        <IsoBrick x={98} y={122} w={58} h={64} d={28} studsX={2} studsY={2} color="cream" />
        <IsoBrick x={32} y={142} w={72} h={46} d={26} studsX={2} studsY={2} color="cream" />
        <IsoBrick x={162} y={148} w={50} h={40} d={22} studsX={2} studsY={1} color="yellow" />
        <IsoBrick x={136} y={168} w={36} h={22} d={16} studsX={1} studsY={1} color="red" />
      </svg>

      <svg
        viewBox="0 0 275 180"
        className={`${posClass} right-0 w-36 sm:w-48 md:w-60 lg:w-64 h-auto drop-shadow-[0_12px_20px_rgba(65,30,12,0.18)]`}
        aria-hidden="true"
      >
        <IsoBrick x={212} y={54} w={66} h={132} d={30} studsX={2} studsY={2} color="green" />
        <IsoBrick x={162} y={92} w={82} h={94} d={32} studsX={2} studsY={2} color="red" />
        <IsoBrick x={122} y={116} w={56} h={70} d={26} studsX={2} studsY={2} color="yellow" />
        <IsoBrick x={72} y={134} w={48} h={52} d={22} studsX={2} studsY={1} color="red" />
        <IsoBrick x={24} y={146} w={56} h={42} d={24} studsX={2} studsY={2} color="cream" />
        <IsoBrick x={166} y={146} w={58} h={42} d={22} studsX={2} studsY={1} color="green" />
        <IsoBrick x={228} y={140} w={58} h={48} d={22} studsX={2} studsY={1} color="cream" />
      </svg>
    </>
  );
};
