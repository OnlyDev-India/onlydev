/**
 * Auth middleware: attach session to request for use in controllers and @Authorized().
 * Node.js backend pattern: session from better-auth, 401 when required but missing.
 */
import type { Request, Response, NextFunction } from "express";
import { Middleware } from "routing-controllers";
import { fromNodeHeaders } from "better-auth/node";
import { auth } from "../lib/auth";

async function attachSession(req: Request, _res: Response, next: NextFunction): Promise<void> {
  try {
    const result = await auth.api.getSession({
      headers: fromNodeHeaders(req.headers),
    });
    req.session = result ?? null;
  } catch {
    req.session = null;
  }
  next();
}

/**
 * Express middleware for routing-controllers. Must be decorated so it runs as a global "before" middleware.
 */
@Middleware({ type: "before" })
export class SessionMiddleware {
  use(req: Request, res: Response, next: NextFunction): void {
    void attachSession(req, res, next).catch(next);
  }
}

/**
 * For routing-controllers currentUserChecker: return the user from session.
 */
export function currentUserChecker(action: { request: Request }): unknown {
  const result = action.request.session;
  return result?.user ?? null;
}

/**
 * For routing-controllers @Authorized(): must be set when using @Authorized().
 * Returns true when session has a user (authorized), false otherwise (401).
 */
export function authorizationChecker(action: { request: Request }, _roles?: string[]): boolean {
  return !!action.request.session?.user;
}
