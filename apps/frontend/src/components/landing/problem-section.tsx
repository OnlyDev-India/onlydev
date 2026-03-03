import { Github, Trophy, Share2, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const PAIN_POINTS = [
  {
    icon: Github,
    label: "Sitting in a GitHub repo",
    description: "Built with care, then left to gather dust.",
  },
  {
    icon: Trophy,
    label: "Forgotten after a hackathon",
    description: "Winning project one day, abandoned the next.",
  },
  {
    icon: Share2,
    label: "Shared but never monetized",
    description: "Likes and stars don't pay the bills.",
  },
];

export function ProblemSection() {
  return (
    <section className="home-section">
      {/* Subtle gradient orbs */}
      <div className="pointer-events-none absolute -left-40 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-violet-500/5 blur-[100px]" />
      <div className="pointer-events-none absolute -right-40 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-blue-500/5 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Section label */}
        <p className="mb-4 text-center text-sm font-medium uppercase tracking-wider text-violet-400/90">
          The problem
        </p>
        <h2 className="text-center text-3xl font-semibold leading-tight tracking-tight sm:text-4xl md:text-5xl">
          Your Side Projects Deserve More Than Just Stars.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-center text-lg text-zinc-400">
          Most developers build incredible projects that end up:
        </p>

        {/* Pain point cards */}
        <div className="mt-12 grid gap-4 sm:grid-cols-3 sm:gap-6">
          {PAIN_POINTS.map(({ icon: Icon, label, description }) => (
            <div
              key={label}
              className={cn(
                "group relative flex flex-col overflow-hidden rounded-2xl",
                "border border-border/80 bg-card/80 shadow-sm backdrop-blur-sm",
                "transition-all duration-300 ease-out hover:border-primary/20 hover:shadow-md"
              )}
            >
              {/* Top accent bar */}
              <div className="h-1 w-full bg-linear-to-r from-violet-500 via-violet-400 to-blue-500 opacity-80 transition-opacity group-hover:opacity-100" />
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex items-start gap-4">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-border bg-primary/5 text-primary transition-colors group-hover:bg-primary/10 group-hover:border-primary/20">
                    <Icon className="size-5" strokeWidth={2} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-foreground">{label}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{description}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Payoff line */}
        <div className="mt-16 flex flex-col items-center gap-4 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-sm font-medium text-violet-300">
            <Sparkles className="size-4" />
            The solution
          </div>
          <p className="max-w-2xl text-2xl font-semibold leading-snug sm:text-3xl md:text-4xl">
            OnlyDev gives those projects{" "}
            <span className="bg-linear-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
              real value.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}

export default ProblemSection;
