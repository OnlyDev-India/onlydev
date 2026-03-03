"use client";

import { usePathname } from "next/navigation";
import { useStore } from "@/hooks/use-api";
import { UserNav } from "./user-nav";
import { SidebarTrigger } from "../ui/sidebar";

function usePageTitle(): string {
  const pathname = usePathname();
  const storeMatch = pathname.match(/^\/dashboard\/stores\/([^/]+)/);
  const storeId = storeMatch?.[1];
  const isSettings = pathname.endsWith("/settings");
  const isProfile = pathname === "/profile";
  const isAccountSettings = pathname === "/settings";

  const { data: store } = useStore(storeId ?? null);

  const isProducts = pathname.endsWith("/products");
  if (pathname === "/dashboard") return "My stores";
  if (isProfile) return "Profile";
  if (isAccountSettings) return "Account settings";
  if (storeId && isSettings) return "Store settings";
  if (storeId && isProducts) return "Products";
  if (store?.name) return store.name;
  return "OnlyDev";
}

export function MainHeader() {
  const title = usePageTitle();

  return (
    <header className="bg-sidebar flex h-(--top-bar-height) shrink-0 items-center justify-between gap-2 border-b px-4 transition-[width,height] ease-linear">
      <div className="flex items-center gap-2">
        <SidebarTrigger className="size-6" />
        <span className="text-foreground min-w-0 truncate text-sm font-semibold">
          {title}
        </span>
      </div>
      <UserNav />
    </header>
  );
}
