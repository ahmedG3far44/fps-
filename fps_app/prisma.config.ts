import "dotenv/config";
import { defineConfig } from "prisma/config";

const isPostgres = process.env["DATABASE_URL"]?.startsWith("postgresql");

export default defineConfig({
  schema: isPostgres ? "prisma/schema.pg.prisma" : "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "npx tsx prisma/seed.ts",
  },
  datasource: {
    url: process.env["DATABASE_URL"],
  },
});
