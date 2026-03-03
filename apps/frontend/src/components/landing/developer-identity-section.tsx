"use client";

import { Code2, Search, Package, User } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const POINTS = [
  {
    icon: Code2,
    label: "Deep tech-stack filtering",
    description: "Find exactly what fits your stack.",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    icon: Search,
    label: "Developer-focused discovery",
    description: "Browse by tech, not by gig title.",
    className: "md:col-span-2",
  },
  {
    icon: Package,
    label: "Real project selling — not gigs",
    description: "Sell deliverables, not hours.",
    className: "md:col-span-1",
  },
  {
    icon: User,
    label: "Profile that works as portfolio + store",
    description: "One place to show and sell.",
    className: "md:col-span-1",
  },
];

export function DeveloperIdentitySection() {
  return (
    <section className="home-section">

      <div className="relative mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
            Developer identity
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            Built for Developers.
          </h2>
          <h2 className="mt-1 text-3xl font-bold tracking-tight text-primary sm:text-4xl md:text-5xl">
            By Developers.
          </h2>
          <p className="mt-5 text-base text-muted-foreground sm:text-lg">
            A marketplace that speaks your language.
          </p>
        </div>

        {/* Bento grid: 2 cols mobile, 4 cols desktop; one large card spans 2x2 */}
        <div className="mt-16 grid auto-rows-[minmax(10rem,auto)] grid-cols-1 gap-3 sm:mt-20 sm:gap-4 md:grid-cols-4 md:auto-rows-[14rem] md:gap-4">
          {POINTS.map(({ icon: Icon, label, description, className }, index) => (
            <div
              key={label}
              className={cn(
                "group relative flex min-h-[10rem] flex-col overflow-hidden rounded-2xl border border-border/80 bg-card/75 p-5 shadow-sm backdrop-blur-sm",
                "transition-all duration-300 ease-out hover:border-primary/25 hover:bg-card/85 hover:shadow-lg hover:shadow-primary/5",
                "md:p-6",
                className
              )}
            >
              <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/30 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="flex flex-1 flex-col gap-4">
                <div
                  className={cn(
                    index === 0
                      ? "flex flex-1 items-center justify-center"
                      : "flex"
                  )}
                >
                  <motion.div
                    className={cn(
                      "flex items-center justify-center rounded-xl border border-border bg-muted/50 text-primary transition-colors group-hover:bg-primary/10 group-hover:border-primary/20",
                      index === 0
                        ? "size-20 md:size-24"
                        : "size-16 md:size-20"
                    )}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    animate={{ y: [0, -5, 0] }}
                    transition={{
                      y: {
                        duration: 2.5,
                        repeat: Infinity,
                        repeatType: "reverse",
                        delay: index * 0.25,
                      },
                      default: { type: "spring", stiffness: 400, damping: 15 },
                    }}
                  >
                    <Icon
                      className={cn(
                        index === 0 ? "size-10 md:size-12" : "size-8 md:size-10"
                      )}
                      strokeWidth={2}
                    />
                  </motion.div>
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-semibold tracking-tight text-foreground md:text-lg">
                    {label}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default DeveloperIdentitySection;
