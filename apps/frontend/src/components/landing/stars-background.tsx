"use client";

/* Static star positions (spread across viewport, seeded for consistency) */
const STAR_POSITIONS = [
  [5, 8], [12, 22], [18, 5], [25, 35], [33, 12], [42, 28], [48, 7], [55, 42],
  [62, 18], [70, 33], [78, 9], [85, 25], [92, 15], [8, 45], [22, 52], [38, 58],
  [52, 48], [68, 55], [82, 62], [15, 72], [28, 78], [45, 68], [58, 82], [72, 75],
  [88, 70], [6, 88], [35, 92], [65, 88], [95, 82], [10, 65], [50, 38], [75, 50],
  [20, 40], [40, 18], [60, 60], [80, 35], [30, 85], [55, 72], [90, 45], [14, 55],
  [44, 8], [64, 42], [86, 58], [24, 62], [56, 25], [76, 68], [2, 30], [96, 52],
  [36, 48], [66, 12], [94, 22], [16, 35], [46, 65], [74, 42], [26, 18], [54, 78],
  [84, 38], [4, 58], [34, 28], [64, 72], [98, 65], [12, 78], [48, 42], [78, 18],
  [22, 12], [58, 55], [88, 48], [8, 42], [42, 72], [72, 28], [28, 48], [62, 8],
];

const SHOOTING_STAR_COUNT = 3;

export function StarsBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden
    >
      {/* Static twinkling stars */}
      <svg
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
      >
        {STAR_POSITIONS.map(([x, y], i) => (
          <circle
            key={`${x}-${y}-${i}`}
            cx={`${x}%`}
            cy={`${y}%`}
            r={i % 3 === 0 ? 1.2 : i % 3 === 1 ? 0.8 : 0.6}
            className="fill-current text-foreground/50 stars-twinkle"
            style={{
              animationDelay: `${(i * 0.12) % 2.5}s`,
            }}
          />
        ))}
      </svg>

      {/* Shooting stars */}
      {Array.from({ length: SHOOTING_STAR_COUNT }).map((_, i) => (
        <div
          key={i}
          className="stars-shooting-star absolute h-px w-24 origin-left bg-linear-to-r from-transparent via-foreground/60 to-transparent sm:w-32"
          style={{
            top: `${15 + i * 28}%`,
            left: `${-20 + i * 15}%`,
            animation: "shooting-star 4s ease-in-out infinite",
            animationDelay: `${i * 2.8}s`,
          }}
        />
      ))}
    </div>
  );
}

export default StarsBackground;
