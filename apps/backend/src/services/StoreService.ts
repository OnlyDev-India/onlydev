import type { Store, Product } from "@prisma/client";
import type { IncomingHttpHeaders } from "node:http";
import { fromNodeHeaders } from "better-auth/node";
import { auth } from "../lib/auth";
import { prisma } from "../lib/prisma";
import { NotFoundError, ForbiddenError } from "../utils/errors";
import {
  paginated,
  parsePagination,
  type PaginatedResponse,
} from "../utils/pagination";

export type StoreWithProducts = Store & { products: Product[] };
export type StoreListQuery = { type?: string; page?: number; limit?: number };

export interface CreateStoreInput {
  name: string;
  slug: string;
  description?: string;
  type?: string;
  logo?: string;
}

export interface UpdateStoreInput {
  name?: string;
  slug?: string;
  description?: string;
  type?: string;
  logo?: string;
  status?: "ACTIVE" | "INACTIVE" | "ARCHIVED";
}

export async function getSessionUserId(
  headers: IncomingHttpHeaders,
): Promise<string> {
  const result = await auth.api.getSession({
    headers: fromNodeHeaders(headers),
  });
  if (!result?.user?.id) throw new ForbiddenError("Not authenticated");
  return result.user.id as string;
}

/** Returns current user id from session or null if not authenticated. */
async function getOptionalSessionUserId(
  headers: IncomingHttpHeaders | null | undefined,
): Promise<string | null> {
  if (!headers) return null;
  try {
    const result = await auth.api.getSession({
      headers: fromNodeHeaders(headers),
    });
    return (result?.user?.id as string) ?? null;
  } catch {
    return null;
  }
}

export async function isStoreOwner(
  storeId: string,
  userId: string,
): Promise<boolean> {
  const member = await prisma.member.findFirst({
    where: { organizationId: storeId, userId, role: "owner" },
  });
  return !!member;
}

/** Store IDs (organizationIds) that the user owns. */
export async function getOwnedStoreIds(userId: string): Promise<string[]> {
  const members = await prisma.member.findMany({
    where: { userId, role: "owner" },
    select: { organizationId: true },
  });
  return members.map((m) => m.organizationId);
}

/**
 * Resolve a store identifier (id or slug) to the store. Use this for all routes that accept :id so they work with both id and slug.
 * Ownership checks and better-auth APIs must use store.id (organizationId).
 */
export async function resolveStore(
  identifier: string,
): Promise<Store | null> {
  return prisma.store.findFirst({
    where: { OR: [{ id: identifier }, { slug: identifier }] },
  });
}

/** Resolve store by id or slug, or throw NotFoundError. */
export async function resolveStoreOrThrow(identifier: string): Promise<Store> {
  const store = await resolveStore(identifier);
  if (!store) throw new NotFoundError("Store not found");
  return store;
}

/**
 * List stores. Non-owner sees only ACTIVE stores; owner also sees their own stores (any status).
 */
export async function listStores(
  query: StoreListQuery,
  headers?: IncomingHttpHeaders | null,
): Promise<PaginatedResponse<Store>> {
  const { page, limit, skip } = parsePagination(query.page, query.limit);

  const userId = await getOptionalSessionUserId(headers);
  const ownedStoreIds = userId ? await getOwnedStoreIds(userId) : [];

  const baseWhere = query.type ? { type: query.type } : {};
  const visibilityWhere =
    ownedStoreIds.length > 0
      ? { OR: [{ status: "ACTIVE" as const }, { id: { in: ownedStoreIds } }] }
      : { status: "ACTIVE" as const };
  const where = { ...baseWhere, ...visibilityWhere };

  const [data, total] = await Promise.all([
    prisma.store.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip,
      take: limit,
    }),
    prisma.store.count({ where }),
  ]);
  return paginated(data, total, page, limit);
}

/**
 * Get store by id or slug. Non-owner cannot fetch non-ACTIVE store (404). When includeProducts, owner sees all products; others only ACTIVE.
 */
export async function getStoreById(
  identifier: string,
  includeProducts = false,
  headers?: IncomingHttpHeaders | null,
): Promise<Store | StoreWithProducts | null> {
  const store = (await prisma.store.findFirst({
    where: { OR: [{ id: identifier }, { slug: identifier }] },
    include: includeProducts ? { products: true } : undefined,
  })) as (Store & { products?: Product[] }) | null;
  if (!store) return null;

  const userId = await getOptionalSessionUserId(headers);
  const isOwner = userId ? await isStoreOwner(store.id, userId) : false;

  if (store.status !== "ACTIVE" && !isOwner) return null;

  if (includeProducts && store.products && !isOwner)
    (store as StoreWithProducts).products = store.products.filter(
      (p) => p.status === "ACTIVE",
    );

  return store as Store | StoreWithProducts;
}

export async function getStoreOrThrow(
  id: string,
  includeProducts = false,
  headers?: IncomingHttpHeaders | null,
): Promise<Store | StoreWithProducts> {
  const store = await getStoreById(id, includeProducts, headers);
  if (!store) throw new NotFoundError("Store not found");
  return store;
}

export async function createStore(
  body: CreateStoreInput,
  headers: IncomingHttpHeaders,
): Promise<Store> {
  await getSessionUserId(headers);
  const result = await auth.api.createOrganization({
    body: {
      name: body.name,
      slug: body.slug,
      logo: body.logo,
      metadata:
        body.description != null || body.type != null
          ? { description: body.description ?? undefined, type: body.type ?? undefined }
          : undefined,
    },
    headers: fromNodeHeaders(headers),
  });
  if (!result?.id) throw new Error("Failed to create store");
  const store = await prisma.store.findUnique({ where: { id: result.id } });
  if (!store) throw new Error("Store created but not found");
  if (body.description != null || body.type != null) {
    return prisma.store.update({
      where: { id: result.id },
      data: {
        ...(body.description !== undefined && { description: body.description }),
        ...(body.type !== undefined && { type: body.type }),
      },
    });
  }
  return store;
}

export async function updateStore(
  storeIdOrSlug: string,
  body: UpdateStoreInput,
  headers: IncomingHttpHeaders,
): Promise<Store> {
  const userId = await getSessionUserId(headers);
  const store = await resolveStoreOrThrow(storeIdOrSlug);
  const canEdit = await isStoreOwner(store.id, userId);
  if (!canEdit) throw new ForbiddenError("You do not own this store");
  await auth.api.updateOrganization({
    body: {
      organizationId: store.id,
      data: {
        name: body.name,
        slug: body.slug,
        logo: body.logo,
        metadata:
          body.description !== undefined || body.type !== undefined
            ? { description: body.description, type: body.type }
            : undefined,
      },
    },
    headers: fromNodeHeaders(headers),
  });
  if (body.status !== undefined) {
    await prisma.store.update({
      where: { id: store.id },
      data: { status: body.status },
    });
  }
  return (await prisma.store.findUnique({ where: { id: store.id } }))!;
}

/** List stores owned by the current user (for dashboard). */
export async function listMyStores(
  headers: IncomingHttpHeaders,
): Promise<Store[]> {
  const userId = await getSessionUserId(headers);
  const ownedIds = await getOwnedStoreIds(userId);
  if (ownedIds.length === 0) return [];
  return prisma.store.findMany({
    where: { id: { in: ownedIds } },
    orderBy: { createdAt: "desc" },
  });
}

export async function deleteStore(
  storeIdOrSlug: string,
  headers: IncomingHttpHeaders,
): Promise<void> {
  const userId = await getSessionUserId(headers);
  const store = await resolveStoreOrThrow(storeIdOrSlug);
  const canDelete = await isStoreOwner(store.id, userId);
  if (!canDelete) throw new ForbiddenError("You do not own this store");
  await auth.api.deleteOrganization({
    body: { organizationId: store.id },
    headers: fromNodeHeaders(headers),
  });
}

/**
 * List products in a store. Accepts store id or slug. Non-owner can only list for ACTIVE stores (404 otherwise); owner can list for any store. Owner sees all product statuses; others only ACTIVE.
 */
export async function listProductsInStore(
  storeIdOrSlug: string,
  search?: string,
  page?: number,
  limit?: number,
  headers?: IncomingHttpHeaders | null,
): Promise<PaginatedResponse<Product>> {
  const store = await resolveStoreOrThrow(storeIdOrSlug);

  const userId = await getOptionalSessionUserId(headers);
  const isOwner = userId ? await isStoreOwner(store.id, userId) : false;
  if (store.status !== "ACTIVE" && !isOwner)
    throw new NotFoundError("Store not found");

  const { page: p, limit: l, skip } = parsePagination(page, limit);
  const searchTerm = search?.trim();
  const where = {
    storeId: store.id,
    ...(isOwner ? {} : { status: "ACTIVE" as const }),
    ...(searchTerm
      ? {
          OR: [
            { name: { contains: searchTerm, mode: "insensitive" as const } },
            {
              description: {
                contains: searchTerm,
                mode: "insensitive" as const,
              },
            },
          ],
        }
      : {}),
  };
  const [data, total] = await Promise.all([
    prisma.product.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip,
      take: l,
    }),
    prisma.product.count({ where }),
  ]);
  return paginated(data, total, p, l);
}
