"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import Logo from "../icons/logo";
import { cn } from "@/lib/utils";

export function HomeNav() {
  const { data: session, isPending } = authClient.useSession();
  const [visible, setVisible] = useState(true);
  const lastY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setVisible(y <= 60 || y < lastY.current);
      lastY.current = y;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed left-0 right-0 top-0 z-50 flex items-center justify-between px-4 py-3 transition-transform duration-300 ease-out",
        "border-b border-transparent backdrop-blur-md",
        visible
          ? "translate-y-0 border-border/40 bg-background/80"
          : "-translate-y-full"
      )}
    >
      <Logo className="h-8 w-8" iconOnly={false} />
      <div className="flex items-center gap-2">
        <ThemeToggle />
        {/* {!isPending &&
          (session?.user ? (
            <Button variant="outline" size="sm" asChild>
              <Link href="/dashboard">Dashboard</Link>
            </Button>
          ) : (
            <Button variant="outline" size="sm" asChild>
              <Link href="/sign-in">Sign in</Link>
            </Button>
          ))} */}
      </div>
    </header>
  );
}
