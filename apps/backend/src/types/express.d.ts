declare global {
  namespace Express {
    interface Request {
      /** Set by auth middleware: getSession result { session, user } or null */
      session?: { session: Record<string, unknown>; user: Record<string, unknown> } | null;
    }
  }
}

export {};
