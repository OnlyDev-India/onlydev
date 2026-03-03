const STEPS = [
  {
    step: 1,
    title: "Create your developer profile",
  },
  {
    step: 2,
    title: "Upload your project or digital product",
  },
  {
    step: 3,
    title: "Get paid when developers buy it",
  },
];

export function HowItWorksSection() {
  return (
    <section className="home-section">
      <div className="mx-auto max-w-4xl">
        <p className="mb-4 text-center text-sm font-medium uppercase tracking-wider text-primary">
          How it works
        </p>
        <h2 className="text-center text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl md:text-5xl">
          Start in Minutes
        </h2>

        <div className="mt-16 grid gap-12 sm:mt-20 sm:grid-cols-3 sm:gap-8">
          {STEPS.map(({ step, title }) => (
            <div key={step} className="flex flex-col items-center text-center">
              <div className="flex size-14 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-primary/10 text-base font-semibold text-primary">
                {step}
              </div>
              <p className="mt-4 font-medium text-foreground sm:text-lg">{title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorksSection;
