"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/* Mini bar chart */
function BarChartMini() {
  const heights = [40, 65, 45, 80, 60, 95];
  return (
    <div className="flex items-end gap-1.5 h-14">
      {heights.map((h, i) => (
        <div
          key={i}
          className="w-2.5 rounded-sm bg-foreground/80 min-h-[4px]"
          style={{ height: `${h}%` }}
        />
      ))}
    </div>
  );
}

/* Mini line chart */
function LineChartMini() {
  const points = "0,80 20,60 40,70 60,40 80,55 100,25";
  return (
    <div className="h-14 w-full">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full">
        <polyline
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-foreground/80"
          points={points}
        />
      </svg>
    </div>
  );
}

export type HeroDataCardItem = {
  title: string;
  period: string;
  chart: "bar" | "line";
  value: string;
  change: string;
};

const DEFAULT_LEFT_CARDS: HeroDataCardItem[] = [
  {
    title: "Projects",
    period: "Last month",
    chart: "bar",
    value: "2.4K",
    change: "+18%",
  },
  {
    title: "Downloads",
    period: "Last week",
    chart: "line",
    value: "8.1K",
    change: "+12%",
  },
];

const DEFAULT_RIGHT_CARDS: HeroDataCardItem[] = [
  {
    title: "Creators",
    period: "This year",
    chart: "line",
    value: "1.2K",
    change: "+24%",
  },
  {
    title: "Revenue",
    period: "All time",
    chart: "bar",
    value: "₹42L",
    change: "+31%",
  },
];

const SWAP_INTERVAL_MS = 3500;

function CardStack({
  cards,
  side,
}: {
  cards: HeroDataCardItem[];
  side: "left" | "right";
}) {
  const [frontIndex, setFrontIndex] = useState(0);
  const isLeft = side === "left";

  useEffect(() => {
    const t = setInterval(() => {
      setFrontIndex((i) => (i + 1) % cards.length);
    }, SWAP_INTERVAL_MS);
    return () => clearInterval(t);
  }, [cards.length]);

  return (
    <div
      className={cn(
        "absolute top-1/2 w-[260px] -translate-y-1/2 hidden lg:block",
        isLeft ? "left-[8%] md:left-[10%]" : "right-[8%] md:right-[10%]"
      )}
    >
      <div
        className={cn(
          "relative h-[220px] w-full",
          isLeft ? "origin-center -rotate-6" : "origin-center rotate-6"
        )}
      >
        {cards.map((card, index) => {
          const isFront = index === frontIndex;
          const backOffset = 18;
          const xOffset = isLeft ? backOffset : -backOffset;
          const yOffset = backOffset;

          return (
            <motion.div
              key={`${side}-${card.title}-${index}`}
              className="absolute inset-0 rounded-2xl border border-border bg-card p-5 shadow-xl"
              initial={false}
              animate={{
                scale: isFront ? 1 : 0.92,
                x: isFront ? 0 : (isLeft ? -xOffset : xOffset),
                y: isFront ? 0 : -yOffset,
                zIndex: isFront ? 10 : 0,
              }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 30,
              }}
              style={{
                zIndex: isFront ? 10 : 0,
              }}
            >
              <p className="text-base font-medium text-foreground">{card.title}</p>
              <p className="text-xs text-muted-foreground">{card.period}</p>
              <div className="mt-4">
                {card.chart === "bar" ? <BarChartMini /> : <LineChartMini />}
              </div>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-3xl font-bold text-foreground">
                  {card.value}
                </span>
                <span className="text-base font-medium text-emerald-500">
                  {card.change}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export function HeroDataCards() {
  return (
    <>
      <CardStack cards={DEFAULT_LEFT_CARDS} side="left" />
      <CardStack cards={DEFAULT_RIGHT_CARDS} side="right" />
    </>
  );
}

export default HeroDataCards;
