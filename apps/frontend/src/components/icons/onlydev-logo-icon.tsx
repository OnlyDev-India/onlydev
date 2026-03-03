import { cn } from "@/lib/utils";

const LOGO_PATH =
  "M 171.42 163.339 L 171.372 228.91 L 246.345 273.635 L 320.855 227.645 L 320.815 163.052 L 284.366 140.843 L 249.229 162.948 L 249.21 241.078 L 186.482 202.262 L 228.683 175.691 L 189.345 151.307 L 171.42 163.339 Z";
const VIEW_BOX = "168.523 137.835 154.76 138.501";

/**
 * OnlyDev logo as inline SVG (same shape as hero logo). Use in store header when store has no logo.
 */
export function OnlyDevLogoIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={VIEW_BOX}
      className={cn("size-10 shrink-0 text-primary", className)}
      fill="currentColor"
      aria-hidden
    >
      <path d={LOGO_PATH} fill="currentColor" stroke="currentColor" strokeWidth={1} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
