"use client";

import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

type CardSpotlightProps = {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
};

export function CardSpotlight({
  children,
  className,
  spotlightColor = "hsl(var(--primary) / 0.08)",
}: CardSpotlightProps) {
  const divRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPosition({ x, y });
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      className={cn("group relative overflow-hidden rounded-2xl", className)}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(circle 350px at ${position.x}% ${position.y}%, ${spotlightColor}, transparent 70%)`,
        }}
        aria-hidden
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
