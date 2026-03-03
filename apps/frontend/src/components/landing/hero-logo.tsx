"use client";

import { motion } from "framer-motion";

/* OnlyDev logo path (from public/logo.svg) */
const ONLYDEV_PATH =
  "M 171.42 163.339 L 171.372 228.91 L 246.345 273.635 L 320.855 227.645 L 320.815 163.052 L 284.366 140.843 L 249.229 162.948 L 249.21 241.078 L 186.482 202.262 L 228.683 175.691 L 189.345 151.307 L 171.42 163.339 Z";
const ONLYDEV_VIEW_BOX = "168.523 137.835 154.76 138.501";

/* Store icon paths (lucide-store) */
const STORE_PATHS = [
  "M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5",
  "M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244",
  "M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05",
];
const STORE_VIEW_BOX = "0 0 24 24";

/* Colors tuned for hero-bg-dark: purplish-blue haze and blue/purple glow nodes */
const LOGO_COLOR = "rgba(129, 140, 248, 0.9)"; /* violet-400, blends with dark bg */
const GLOW_COLOR = "rgba(99, 102, 241, 0.35)"; /* violet-500 */
const GLOW_COLOR_BLUE = "rgba(59, 130, 246, 0.25)"; /* blue-500 */

const containerTransition = {
  opacity: { duration: 0.6, ease: "easeOut" as const },
  scale: { duration: 0.6, ease: "easeOut" as const },
};

export function HeroLogo() {
  return (
    <motion.div
      className="flex scale-150 items-center justify-center sm:scale-[1.75] lg:scale-[2]"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={containerTransition}
    >
      {/* Store icon with OnlyDev logo inside */}
      <div className="relative flex size-28 items-center justify-center rounded-2xl border border-white/10 bg-background/20 shadow-xl ring-1 ring-white/5 backdrop-blur-sm sm:size-32 lg:size-40">
        {/* Glow inside the frame */}
        <div
          className="absolute inset-0 flex items-center justify-center rounded-2xl"
          aria-hidden
        >
          <div
            className="size-20 rounded-full blur-2xl opacity-50 sm:size-24 lg:size-28"
            style={{
              background: `radial-gradient(circle, ${GLOW_COLOR} 0%, ${GLOW_COLOR_BLUE} 50%, transparent 70%)`,
            }}
          />
        </div>
        {/* Store icon (outer frame) */}
        <motion.svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox={STORE_VIEW_BOX}
          className="relative size-full p-2.5 sm:p-3 lg:p-4"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{
            color: LOGO_COLOR,
            filter: `drop-shadow(0 0 10px ${GLOW_COLOR}) drop-shadow(0 0 20px ${GLOW_COLOR_BLUE})`,
          }}
        >
          {STORE_PATHS.map((d, i) => (
            <motion.path
              key={i}
              d={d}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{
                pathLength: { duration: 0.8, delay: 0.2 + i * 0.1, ease: "easeInOut" },
              }}
            />
          ))}
        </motion.svg>
        {/* OnlyDev logo inside the store roof (upper third) */}
        <motion.svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox={ONLYDEV_VIEW_BOX}
          className="absolute left-1/2 top-[30%] size-7 -translate-x-1/2 -translate-y-1/2 sm:size-5 lg:size-7"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth={1}
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{
            color: LOGO_COLOR,
            filter: `drop-shadow(0 0 8px ${GLOW_COLOR})`,
          }}
        >
          <motion.path
            d={ONLYDEV_PATH}
            initial={{ pathLength: 0, fillOpacity: 0 }}
            animate={{ pathLength: 1, fillOpacity: 1 }}
            transition={{
              pathLength: { duration: 0.8, ease: "easeInOut" },
              fillOpacity: { delay: 0.5, duration: 0.3 },
            }}
          />
        </motion.svg>
      </div>
    </motion.div>
  );
}
