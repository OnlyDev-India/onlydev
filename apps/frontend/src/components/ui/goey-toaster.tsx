"use client";

import { GooeyToaster as GooeyToasterBase, gooeyToast } from "goey-toast";
import "goey-toast/styles.css";
import { useTheme } from "next-themes";

export function GooeyToaster() {
  const { resolvedTheme } = useTheme();
  return <GooeyToasterBase position="bottom-right" theme={resolvedTheme as "light" | "dark"} />;
}

export { gooeyToast };
