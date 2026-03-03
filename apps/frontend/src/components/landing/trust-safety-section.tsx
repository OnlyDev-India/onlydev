import { Shield, BadgeCheck, Zap, ShieldCheck } from "lucide-react";
import { CardSpotlight } from "@/components/ui/card-spotlight";
import { cn } from "@/lib/utils";

const TRUST_ITEMS = [
  {
    icon: Shield,
    label: "Secure Payments",
    description: "Protected checkout so you and buyers are covered.",
  },
  {
    icon: BadgeCheck,
    label: "Verified Creators",
    description: "Sellers are verified so you buy from real developers.",
  },
  {
    icon: Zap,
    label: "Instant Digital Delivery",
    description: "Get your files right after purchase, no waiting.",
  },
  {
    icon: ShieldCheck,
    label: "Moderated Marketplace",
    description: "We review listings to keep quality and trust high.",
  },
];

export function TrustSafetySection() {
  return (
    <section className="home-section">
      <div className="relative mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
            Trust & Safety
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            Built on Trust
          </h2>
          <p className="mt-5 text-base text-muted-foreground sm:text-lg">
            A safe, transparent place to sell and buy developer products.
          </p>
        </div>

        <div className="mt-14 grid gap-4 sm:mt-16 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {TRUST_ITEMS.map(({ icon: Icon, label, description }) => (
            <CardSpotlight
              key={label}
              className="border border-border/80 bg-card/80 shadow-sm backdrop-blur-sm transition-all duration-300 ease-out hover:border-primary/20 hover:shadow-md"
            >
              <div className="group relative flex flex-col p-5">
                <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/20 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="flex size-12 items-center justify-center rounded-xl border border-border bg-primary/5 text-primary transition-colors group-hover:bg-primary/10 group-hover:border-primary/20">
                  <Icon className="size-6" strokeWidth={2} />
                </div>
                <h3 className="mt-4 font-semibold tracking-tight text-foreground">
                  {label}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </div>
            </CardSpotlight>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TrustSafetySection;
