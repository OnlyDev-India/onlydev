"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar";
import { LayoutGrid, LogOut, Package, Settings } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";
import { mainNavLinks, accountNavLinks } from "./nav-config";
import { LINKS } from "@/lib/constants";

const storeNavItems = [
  { title: "Overview", path: "", icon: LayoutGrid },
  { title: "Products", path: "/products", icon: Package },
  { title: "Settings", path: "/settings", icon: Settings },
] as const;

export function AppSidebar(props: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname();
  const { open } = useSidebar();
  const storeMatch = pathname.match(/^\/dashboard\/stores\/([^/]+)/);
  const storeSlug = storeMatch?.[1];

  return (
    <Sidebar
      collapsible="icon"
      {...props}
    >
      <SidebarHeader className="h-(--top-bar-height)">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild className="md:h-8 md:p-0">
              <Link href={LINKS.HOME}>
                <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg font-semibold">
                  O
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-medium">OnlyDev</span>
                  <span className="truncate text-xs">Marketplace</span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent className="gap-0">
        <SidebarGroup className="border-t">
          <SidebarGroupContent className="px-1.5 md:px-0">
            <SidebarMenu>
              {mainNavLinks.map((item) => {
                const isActive =
                  pathname === item.href
                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      asChild
                      tooltip={item.title}
                      isActive={isActive}
                      className="px-2.5 md:px-2"
                    >
                      <Link href={item.href}>
                        <item.icon className="size-4" />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        {storeSlug && (
          <SidebarGroup className="border-t">
            <SidebarGroupContent className="px-1.5 md:px-0">
              <SidebarMenu>
                {storeNavItems.map((item) => {
                  const base = `/dashboard/stores/${storeSlug}`;
                  const href = item.path ? `${base}${item.path}` : base;
                  const isActive =
                    item.path === ""
                      ? pathname === base
                      : pathname === href || pathname.startsWith(`${href}/`);
                  return (
                    <SidebarMenuItem key={item.path || "overview"}>
                      <SidebarMenuButton
                        asChild
                        tooltip={item.title}
                        isActive={isActive}
                        className="px-2.5 md:px-2"
                      >
                        <Link href={href}>
                          <item.icon className="size-4" />
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
        <SidebarGroup className="pt-0">
          <SidebarGroupContent className="px-1.5 md:px-0 border-t pt-2">
            <SidebarMenu>
              {accountNavLinks.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      asChild
                      tooltip={item.title}
                      isActive={isActive}
                      className="px-2.5 md:px-2"
                    >
                      <Link href={item.href}>
                        <item.icon className="size-4" />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <div className="flex w-full items-center gap-2 rounded-md p-0 group-data-[collapsible=icon]/sidebar-wrapper:justify-center">
          <ThemeToggle className="size-7 shrink-0" isCollapsed={!open} />
        </div>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip="Sign out"
              onClick={() => authClient.signOut()}
              className="text-sidebar-foreground/80"
            >
              <LogOut className="size-4" />
              <span>Sign out</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
