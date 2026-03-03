const SELL_CATEGORIES = [
  {
    emoji: "🧩",
    title: "Full Stack Projects",
    description:
      "Complete web apps, SaaS demos, and production-ready codebases that buyers can deploy or extend.",
  },
  {
    emoji: "🎨",
    title: "UI Kits & Design Systems",
    description:
      "Component libraries, Figma kits, and design tokens for consistent, scalable interfaces.",
  },
  {
    emoji: "⚙️",
    title: "Mechanical CAD Files",
    description:
      "3D models, schematics, and engineering files for hardware and product design.",
  },
  {
    emoji: "🤖",
    title: "AI Models & Tools",
    description:
      "Fine-tuned models, prompts, pipelines, and integrations that add intelligence to projects.",
  },
  {
    emoji: "📦",
    title: "Dev Tools & Plugins",
    description:
      "CLI tools, editor extensions, and integrations that speed up developer workflows.",
  },
  {
    emoji: "📚",
    title: "Templates & Starters",
    description:
      "Boilerplates, starter kits, and project scaffolds so others can ship faster.",
  },
];

export function SellSection() {
  return (
    <section className="home-section">
      <div className="pointer-events-none absolute -left-40 top-1/3 h-72 w-72 rounded-full bg-violet-500/5 blur-[100px]" />
      <div className="pointer-events-none absolute -right-40 bottom-1/3 h-72 w-72 rounded-full bg-blue-500/5 blur-[100px]" />

      <div className="relative mx-auto max-w-6xl">
        <p className="mb-4 text-center text-sm font-medium uppercase tracking-wider text-primary">
          What you can sell
        </p>
        <h2 className="text-center text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl md:text-5xl">          Sell What You Already Build
        </h2>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-6">
          {SELL_CATEGORIES.map(({ emoji, title, description }) => (
            <div
              key={title}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-border/80 bg-card/80 p-6 shadow-sm backdrop-blur-sm transition-all duration-300 ease-out hover:border-primary/20 hover:shadow-md"
            >
              <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/20 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="mb-4 flex size-12 items-center justify-center rounded-xl border border-border bg-primary/5 text-2xl transition-colors group-hover:bg-primary/10 group-hover:border-primary/20" aria-hidden>
                {emoji}
              </div>
              <h3 className="font-semibold text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SellSection;
