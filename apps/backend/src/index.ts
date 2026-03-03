import "reflect-metadata";
import express from "express";
import cors from "cors";
import { createExpressServer } from "routing-controllers";
import { toNodeHandler } from "better-auth/node";

import { env } from "./config/env";
import { auth } from "./lib/auth";
import { HealthController } from "./controllers/HealthController";
import { ProductsController } from "./controllers/ProductsController";
import { StoresController } from "./controllers/StoresController";
import { UsersController } from "./controllers/UsersController";
import { SessionMiddleware, currentUserChecker, authorizationChecker } from "./middleware/auth";


const app = express();

// 1. CORS first so auth and all routes get CORS headers (including preflight)
const corsOrigin = env.CORS_ORIGIN
  ? env.CORS_ORIGIN.split(",").map((o) => o.trim()).filter(Boolean)
  : true;
app.use(
  cors({
    origin: Array.isArray(corsOrigin) && corsOrigin.length === 1 ? corsOrigin[0]! : corsOrigin,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    credentials: true,
  })
);

// 2. Better-auth handler (before body parser) – required by better-auth
app.all("/api/auth/*", toNodeHandler(auth));

// 3. Body parsing for API routes (after auth so auth routes are not parsed)
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// 4. API app (routing-controllers) with session middleware and auth checker
const apiApp = createExpressServer({
  routePrefix: "/api",
  controllers: [HealthController, UsersController, StoresController, ProductsController],
  middlewares: [SessionMiddleware],
  currentUserChecker,
  authorizationChecker,
  defaultErrorHandler: false,
});
app.use(apiApp);

// 5. Global error handler
type ValidationErr = {
  property?: string;
  constraints?: Record<string, string>;
  children?: ValidationErr[];
};

function flattenValidationErrors(
  errors: ValidationErr[],
  prefix = ""
): Record<string, string> {
  const fields: Record<string, string> = {};
  for (const e of errors) {
    const key = prefix ? `${prefix}.${e.property ?? ""}` : (e.property ?? "");
    if (e.constraints && Object.keys(e.constraints).length > 0) {
      const firstMessage = Object.values(e.constraints)[0];
      if (firstMessage) fields[key] = firstMessage;
    }
    if (Array.isArray(e.children) && e.children.length > 0) {
      Object.assign(fields, flattenValidationErrors(e.children, key));
    }
  }
  return fields;
}

app.use(
  (err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    console.error(err);
    const status =
      "statusCode" in err && typeof (err as { statusCode: number }).statusCode === "number"
        ? (err as { statusCode: number }).statusCode
        : 500;

    const errAny = err as { name?: string; errors?: ValidationErr[] };
    if (
      status === 400 &&
      errAny.name === "BadRequestError" &&
      Array.isArray(errAny.errors) &&
      errAny.errors.length > 0
    ) {
      const fields = flattenValidationErrors(errAny.errors);
      return res.status(400).json({
        error: "Validation failed",
        code: "VALIDATION_ERROR",
        fields,
      });
    }

    res.status(status).json({
      error: err.message ?? "Internal Server Error",
      code: status === 401 ? "UNAUTHORIZED" : "INTERNAL_ERROR",
    });
  }
);

const port = env.PORT;
app.listen(port, () => {
  console.log(`OnlyDev API listening on http://localhost:${port}`);
  console.log(`Health: http://localhost:${port}/api/health`);
});
