"use client";

import { AppSidebar } from "@/components/nav/app-sidebar";
import { BottomNavBar } from "@/components/nav/bottom-nav-bar";
import { MainHeader } from "@/components/nav/main-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

export function MainLayoutClient({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="overflow-hidden h-screen">
        <MainHeader />
        <div className="max-h-[calc(100vh-(var(--top-bar-height)-var(--bottom-bar-height)))] flex-1 overflow-auto md:max-h-[calc(100vh-var(--top-bar-height))] p-4">
          {children}
        </div>
        <BottomNavBar />
      </SidebarInset>
    </SidebarProvider>
  );
}
