/**
 * Better-auth config. Used by the app and by the CLI (yarn auth:generate).
 * CLI looks for auth.ts in ./, ./utils, ./lib, or under src.
 */
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./prisma";
import { organization } from "better-auth/plugins";
import { env } from "../config/env";

const baseUrl = env.BETTER_AUTH_URL ?? "";
const corsOrigin = env.CORS_ORIGIN
  ? env.CORS_ORIGIN.split(",").map((o) => o.trim()).filter(Boolean)
  : [];

export const auth = betterAuth({
  basePath: "/api/auth",
  trustedOrigins: [baseUrl, ...corsOrigin],
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  emailAndPassword: {
    enabled: true,
  },
  plugins: [
    organization({
      schema: {
        organization: {
          modelName: "store",
        },
        additionalFields: {
          modelName: "store",
          fields: [
            {
              name: "description",
              type: "text",
            },
          ],
        },
      },
    }),
  ],
});
