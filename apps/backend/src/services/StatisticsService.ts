import type { IncomingHttpHeaders } from "node:http";
import { prisma } from "../lib/prisma";
import { ForbiddenError, NotFoundError } from "../utils/errors";
import * as StoreService from "./StoreService";

export interface StatisticRow {
  id: string;
  storeId: string;
  key: string;
  value: string;
  period: string;
  updatedAt: string;
}

async function ensureStoreOwner(
  storeId: string,
  headers: IncomingHttpHeaders,
): Promise<void> {
  const userId = await StoreService.getSessionUserId(headers);
  const isOwner = await StoreService.isStoreOwner(storeId, userId);
  if (!isOwner) throw new ForbiddenError("You do not own this store");
}

/** Fetch all statistics for a store. Owner only. */
export async function getStats(
  storeId: string,
  headers: IncomingHttpHeaders,
): Promise<StatisticRow[]> {
  const store = await prisma.store.findFirst({
    where: { OR: [{ id: storeId }, { slug: storeId }] },
  });
  if (!store) throw new NotFoundError("Store not found");
  
  await ensureStoreOwner(store.id, headers);

  const rows = await prisma.statistic.findMany({
    where: { storeId: store.id },
    orderBy: [{ key: "asc" }, { period: "asc" }],
  });

  return rows.map((r) => ({
    id: r.id,
    storeId: r.storeId,
    key: r.key,
    value: r.value.toFixed(),
    period: r.period,
    updatedAt: r.updatedAt.toISOString(),
  }));
}

async function upsertStat(
  storeId: string,
  key: string,
  value: number,
  period = "all_time",
) {
  await prisma.statistic.upsert({
    where: {
      storeId_key_period: { storeId, key, period },
    },
    create: { storeId, key, value, period },
    update: { value },
  });
}

/** Recompute and upsert all statistics for the store. Owner only. */
export async function refreshStats(
  storeId: string,
  headers: IncomingHttpHeaders,
): Promise<StatisticRow[]> {
  const store = await prisma.store.findFirst({
    where: { OR: [{ id: storeId }, { slug: storeId }] },
  });
  if (!store) throw new NotFoundError("Store not found");
  await ensureStoreOwner(store.id, headers);

  const [totalProducts, activeProducts, draftProducts, archivedProducts] =
    await Promise.all([
      prisma.product.count({ where: { storeId: store.id } }),
      prisma.product.count({ where: { storeId: store.id, status: "ACTIVE" } }),
      prisma.product.count({ where: { storeId: store.id, status: "DRAFT" } }),
      prisma.product.count({
        where: { storeId: store.id, status: "ARCHIVED" },
      }),
    ]);

  await Promise.all([
    upsertStat(store.id, "total_products", totalProducts),
    upsertStat(store.id, "active_products", activeProducts),
    upsertStat(store.id, "draft_products", draftProducts),
    upsertStat(store.id, "archived_products", archivedProducts),
    upsertStat(store.id, "total_sales", 0), // placeholder until orders/sales exist
  ]);

  return getStats(storeId, headers);
}
