"use client";

import ThemeProvider from "./theme-provider";
import ReactQueryProvider from "./ReactQueryProvider";
import { TooltipProvider } from "../ui/tooltip";
import { GooeyToaster } from "../ui/goey-toaster";

export function Providers({ children }: { children: React.ReactNode }) {
  
  return (
    <TooltipProvider>
      <ReactQueryProvider>
        <ThemeProvider>
          {children}
          <GooeyToaster />
        </ThemeProvider>
      </ReactQueryProvider>
    </TooltipProvider>
  );
}
