import "dotenv/config";
import { defineConfig } from "prisma/config";
import { env } from "./src/config/env";

// DATABASE_URL required for migrate; dummy URL allows generate without .env
const connectionUrl = env.DATABASE_URL ?? "postgresql://localhost:5432/onlydev";

export default defineConfig({
  schema: "prisma/",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: connectionUrl,
  },
});
