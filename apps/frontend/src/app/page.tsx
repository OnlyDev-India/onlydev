import { HomeNav } from "@/components/nav/home-nav";
import {
  HeroSection,
  ProblemSection,
  SellSection,
  HowItWorksSection,
  DeveloperIdentitySection,
  TrustSafetySection,
} from "@/components/landing";
import { DottedGlowBackground } from "@/components/ui/dotted-glow-background";
import { ShootingStars } from "@/components/ui/shooting-stars";
import { StarsBackground } from "@/components/ui/stars-background";

export default function Home() {
  return (
    <div className="relative text-foreground h-screen overflow-auto bg-background">
      {/* Aceternity Dotted Glow Background */}
      <div className="pointer-events-none fixed inset-0 z-0 hidden dark:block">
        <DottedGlowBackground
          className="h-full w-full"
          gap={14}
          radius={1.5}
          opacity={0.5}
          color="rgba(0,0,0,0.5)"
          darkColor="rgba(255,255,255,0.12)"
          glowColor="rgba(120, 80, 255, 0.6)"
          darkGlowColor="rgba(140, 100, 255, 0.5)"
          speedMin={0.3}
          speedMax={1}
        />
      </div>
      {/* Aceternity Shooting Stars + Stars Background */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <StarsBackground
          className="h-full w-full opacity-90"
          starDensity={0.00012}
          allStarsTwinkle
          minTwinkleSpeed={0.6}
          maxTwinkleSpeed={1.2}
        />
        <ShootingStars
          minSpeed={12}
          maxSpeed={28}
          minDelay={4000}
          maxDelay={8000}
          starColor="hsl(var(--primary))"
          trailColor="hsl(var(--primary) / 0.5)"
          starWidth={8}
          starHeight={1}
          className="h-full w-full opacity-80"
        />
      </div>
      <HomeNav />
      <main className="relative z-10">
        <HeroSection />
        <ProblemSection />
        <SellSection />
        <HowItWorksSection />
        <TrustSafetySection />
        <DeveloperIdentitySection />
      </main>
    </div>
  );
}
