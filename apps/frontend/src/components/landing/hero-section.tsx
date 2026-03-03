"use client";

import Link from "next/link";
import { ArrowRight, Search, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroDataCards } from "@/components/landing/hero-data-cards";

const PARTNERS = [
  { name: "GitHub", label: "Built for developers" },
  { name: "Vercel", label: "Ship with confidence" },
  { name: "Stripe", label: "Secure payments" },
];

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-24 sm:py-28">
      <HeroDataCards />
      {/* Center content */}
      <div className="relative z-10 flex max-w-4xl flex-col items-center text-center">
        {/* Small brand pill above headline */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/80 px-4 py-2 shadow-sm">
          <TrendingUp className="size-4 text-primary" />
          <span className="text-sm font-medium text-foreground">OnlyDev</span>
        </div>

        {/* Headline - mixed weight like reference */}
        <h1 className="text-4xl font-semibold leading-[1.15] tracking-tight sm:text-5xl md:text-6xl">
          <span className="text-muted-foreground">The marketplace where </span>
          <span className="font-bold text-foreground">developers</span>
          <br />
          <span className="text-muted-foreground">sell what </span>
          <span className="font-bold text-foreground">they build</span>
        </h1>

        <p className="mt-6 max-w-xl text-base text-muted-foreground sm:text-lg">
          Track your side projects with purpose. Turn stars into sales and ship
          templates, tools, and code directly to other developers.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
          <Button
            asChild
            size="lg"
            className="h-12 rounded-xl px-6 text-base font-medium shadow-[0_0_0_1px_hsl(var(--primary)/0.3),0_0_20px_-5px_hsl(var(--primary)/0.4)] transition hover:shadow-[0_0_0_1px_hsl(var(--primary)),0_0_24px_-4px_hsl(var(--primary)/0.5)]"
          >
            <Link href="/sign-in" className="inline-flex items-center gap-2">
              Get Started — Free
              <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="h-12 rounded-xl border-border/80 bg-background/50 px-6 text-base font-medium"
          >
            <Link href="/dashboard" className="inline-flex items-center gap-2">
              Explore Projects
              <Search className="size-4" />
            </Link>
          </Button>
        </div>

        {/* Partner logos strip */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-14">
          {PARTNERS.map(({ name, label }) => (
            <div
              key={name}
              className="flex flex-col items-center gap-1 text-center"
            >
              <span className="text-lg font-semibold text-foreground/90">
                {name}
              </span>
              <span className="text-xs text-muted-foreground">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
