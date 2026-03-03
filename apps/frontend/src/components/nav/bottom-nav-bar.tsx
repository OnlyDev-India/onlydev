"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { allNavLinks } from "./nav-config";

export function BottomNavBar() {
  const pathname = usePathname();

  return (
    <nav
      className="border-border bg-background/95 flex md:hidden lg:hidden h-(--bottom-bar-height) items-center justify-around border-t backdrop-blur supports-[padding:env(safe-area-inset-bottom)]:pb-[env(safe-area-inset-bottom)]"
      aria-label="Bottom navigation"
    >
      {allNavLinks.map((item) => {
        const isActive =
          pathname === item.href || pathname.startsWith(`${item.href}/`);
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5 px-2 py-2 text-xs font-medium transition-colors",
              isActive
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground",
            )}
            aria-current={isActive ? "page" : undefined}
          >
            <Icon className="size-5 shrink-0" aria-hidden />
            <span className="truncate">{item.title}</span>
          </Link>
        );
      })}
    </nav>
  );
}
