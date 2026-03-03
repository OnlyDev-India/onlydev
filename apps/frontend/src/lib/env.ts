/**
 * Frontend env. NEXT_PUBLIC_* are exposed to the client by Next.js.
 */
export const env = {
  /** API base URL (e.g. http://localhost:3001). Set in .env as NEXT_PUBLIC_API_URL. */
  NEXT_PUBLIC_API_URL:
    process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001",
} as const;
