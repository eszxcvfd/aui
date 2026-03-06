import { PrismaNeon } from "@prisma/adapter-neon";

import { PrismaClient } from "@/generated/prisma/client";
import { env } from "@/lib/env";

type GlobalPrisma = {
  prisma?: PrismaClient;
};

const globalPrisma = globalThis as typeof globalThis & GlobalPrisma;

function createPrismaClient() {
  return new PrismaClient({
    adapter: new PrismaNeon({
      connectionString: env.DATABASE_URL,
    }),
  });
}

export const prisma = globalPrisma.prisma ?? createPrismaClient();

if (env.NODE_ENV !== "production") {
  globalPrisma.prisma = prisma;
}