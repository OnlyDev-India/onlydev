import type { Product, ProductVariant, Store } from "@prisma/client";
import type { IncomingHttpHeaders } from "node:http";
import { fromNodeHeaders } from "better-auth/node";
import { auth } from "../lib/auth";
import { prisma } from "../lib/prisma";
import { NotFoundError, ForbiddenError } from "../utils/errors";
import { paginated, parsePagination, type PaginatedResponse } from "../utils/pagination";
import { isStoreOwner, getOwnedStoreIds, resolveStoreOrThrow } from "./StoreService";

export type ProductWithStore = Product & { store: Store };

export interface CreateProductInput {
  name: string;
  description?: string;
  status?: "ACTIVE" | "DRAFT" | "ARCHIVED";
}

export interface UpdateProductInput {
  name?: string;
  description?: string;
  status?: "ACTIVE" | "DRAFT" | "ARCHIVED";
}

export interface CreateProductVariantInput {
  variantType: string;
  sku?: string;
  price: string;
  compareAtPrice?: string;
  inventoryQuantity?: number;
  attributes?: Record<string, unknown>;
}

export interface UpdateProductVariantInput {
  variantType?: string;
  sku?: string;
  price?: string;
  compareAtPrice?: string;
  inventoryQuantity?: number;
  attributes?: Record<string, unknown>;
}

async function getSessionUserId(headers: IncomingHttpHeaders): Promise<string> {
  const result = await auth.api.getSession({ headers: fromNodeHeaders(headers) });
  if (!result?.user?.id) throw new ForbiddenError("Not authenticated");
  return result.user.id as string;
}

/**
 * Search products app-wide. Non-owner: only ACTIVE products from ACTIVE stores. Owner: ACTIVE products from ACTIVE stores + all products from their own stores (any store/product status).
 */
export async function searchProducts(
  q?: string,
  page?: number,
  limit?: number,
  headers?: IncomingHttpHeaders | null
): Promise<PaginatedResponse<ProductWithStore>> {
  const { page: p, limit: l, skip } = parsePagination(page, limit);
  const query = q?.trim();

  let visibilityFilter:
    | { status: "ACTIVE"; store: { status: "ACTIVE" } }
    | { OR: [{ status: "ACTIVE"; store: { status: "ACTIVE" } }, { storeId: { in: string[] } }] };
  try {
    if (headers) {
      const result = await auth.api.getSession({ headers: fromNodeHeaders(headers) });
      const userId = result?.user?.id as string | null;
      if (userId) {
        const ownedStoreIds = await getOwnedStoreIds(userId);
        if (ownedStoreIds.length > 0) {
          visibilityFilter = {
            OR: [
              { status: "ACTIVE" as const, store: { status: "ACTIVE" as const } },
              { storeId: { in: ownedStoreIds } },
            ],
          };
        } else {
          visibilityFilter = { status: "ACTIVE" as const, store: { status: "ACTIVE" as const } };
        }
      } else {
        visibilityFilter = { status: "ACTIVE" as const, store: { status: "ACTIVE" as const } };
      }
    } else {
      visibilityFilter = { status: "ACTIVE" as const, store: { status: "ACTIVE" as const } };
    }
  } catch {
    visibilityFilter = { status: "ACTIVE" as const, store: { status: "ACTIVE" as const } };
  }

  const textFilter = query
    ? {
        OR: [
          { name: { contains: query, mode: "insensitive" as const } },
          { description: { contains: query, mode: "insensitive" as const } },
        ],
      }
    : undefined;

  const where = textFilter ? { AND: [visibilityFilter, textFilter] } : visibilityFilter;

  const [data, total] = await Promise.all([
    prisma.product.findMany({
      where,
      include: { store: true },
      orderBy: { createdAt: "desc" },
      skip,
      take: l,
    }) as Promise<ProductWithStore[]>,
    prisma.product.count({ where }),
  ]);
  return paginated(data, total, p, l);
}

export type ProductWithStoreAndVariants = ProductWithStore & { variants: ProductVariant[] };

/**
 * Get product by id. Non-owner: only if product is ACTIVE and store is ACTIVE. Owner: can fetch any product from their store (any product/store status).
 * Includes variants.
 */
export async function getProductById(
  id: string,
  headers?: IncomingHttpHeaders | null
): Promise<ProductWithStoreAndVariants | null> {
  const product = await prisma.product.findUnique({
    where: { id },
    include: { store: true, variants: true },
  }) as ProductWithStoreAndVariants | null;

  if (!product) return null;

  if (product.status === "ACTIVE" && product.store.status === "ACTIVE") return product;

  // Non-ACTIVE product or non-ACTIVE store: only store owner can see it
  if (!headers) return null;
  let userId: string | null = null;
  try {
    const result = await auth.api.getSession({ headers: fromNodeHeaders(headers) });
    userId = result?.user?.id as string | null;
  } catch {
    // no session
  }
  if (!userId) return null;
  const canView = await isStoreOwner(product.storeId, userId);
  return canView ? product : null;
}

/**
 * Get product by id or throw 404. If product is not ACTIVE, only the store owner can fetch it; pass headers. Includes variants.
 */
export async function getProductOrThrow(
  id: string,
  headers?: IncomingHttpHeaders | null
): Promise<ProductWithStoreAndVariants> {
  const product = await getProductById(id, headers);
  if (!product) throw new NotFoundError("Product not found");
  return product;
}

export async function createProduct(
  storeIdOrSlug: string,
  body: CreateProductInput,
  headers: IncomingHttpHeaders
): Promise<Product> {
  const userId = await getSessionUserId(headers);
  const store = await resolveStoreOrThrow(storeIdOrSlug);
  const canCreate = await isStoreOwner(store.id, userId);
  if (!canCreate) throw new ForbiddenError("You do not own this store");
  return prisma.product.create({
    data: {
      storeId: store.id,
      name: body.name,
      description: body.description,
      status: body.status ?? "ACTIVE",
    },
  });
}

export async function updateProduct(
  productId: string,
  body: UpdateProductInput,
  headers: IncomingHttpHeaders
): Promise<Product> {
  const userId = await getSessionUserId(headers);
  const product = await prisma.product.findUnique({ where: { id: productId } });
  if (!product) throw new NotFoundError("Product not found");
  const canEdit = await isStoreOwner(product.storeId, userId);
  if (!canEdit) throw new ForbiddenError("You do not own this store");
  return prisma.product.update({
    where: { id: productId },
    data: {
      ...(body.name != null && { name: body.name }),
      ...(body.description !== undefined && { description: body.description }),
      ...(body.status != null && { status: body.status }),
    },
  });
}

export async function deleteProduct(productId: string, headers: IncomingHttpHeaders): Promise<void> {
  const userId = await getSessionUserId(headers);
  const product = await prisma.product.findUnique({ where: { id: productId } });
  if (!product) throw new NotFoundError("Product not found");
  const canDelete = await isStoreOwner(product.storeId, userId);
  if (!canDelete) throw new ForbiddenError("You do not own this store");
  await prisma.product.delete({ where: { id: productId } });
}

async function getProductAndCheckOwner(
  productId: string,
  headers: IncomingHttpHeaders
): Promise<Product> {
  const userId = await getSessionUserId(headers);
  const product = await prisma.product.findUnique({ where: { id: productId } });
  if (!product) throw new NotFoundError("Product not found");
  const canEdit = await isStoreOwner(product.storeId, userId);
  if (!canEdit) throw new ForbiddenError("You do not own this store");
  return product;
}

export async function listProductVariants(
  productId: string,
  headers: IncomingHttpHeaders
): Promise<ProductVariant[]> {
  await getProductAndCheckOwner(productId, headers);
  return prisma.productVariant.findMany({
    where: { productId },
    orderBy: { createdAt: "asc" },
  });
}

export async function createProductVariant(
  productId: string,
  body: CreateProductVariantInput,
  headers: IncomingHttpHeaders
): Promise<ProductVariant> {
  await getProductAndCheckOwner(productId, headers);
  return prisma.productVariant.create({
    data: {
      productId,
      variantType: body.variantType.trim(),
      sku: body.sku,
      price: body.price,
      compareAtPrice: body.compareAtPrice,
      inventoryQuantity: body.inventoryQuantity ?? 0,
      attributes: body.attributes ?? undefined,
    },
  });
}

export async function updateProductVariant(
  productId: string,
  variantId: string,
  body: UpdateProductVariantInput,
  headers: IncomingHttpHeaders
): Promise<ProductVariant> {
  await getProductAndCheckOwner(productId, headers);
  const variant = await prisma.productVariant.findFirst({
    where: { id: variantId, productId },
  });
  if (!variant) throw new NotFoundError("Variant not found");
  return prisma.productVariant.update({
    where: { id: variantId },
    data: {
      ...(body.variantType !== undefined && { variantType: body.variantType.trim() }),
      ...(body.sku !== undefined && { sku: body.sku }),
      ...(body.price !== undefined && { price: body.price }),
      ...(body.compareAtPrice !== undefined && { compareAtPrice: body.compareAtPrice }),
      ...(body.inventoryQuantity !== undefined && { inventoryQuantity: body.inventoryQuantity }),
      ...(body.attributes !== undefined && { attributes: body.attributes }),
    },
  });
}

export async function deleteProductVariant(
  productId: string,
  variantId: string,
  headers: IncomingHttpHeaders
): Promise<void> {
  await getProductAndCheckOwner(productId, headers);
  const variant = await prisma.productVariant.findFirst({
    where: { id: variantId, productId },
  });
  if (!variant) throw new NotFoundError("Variant not found");
  await prisma.productVariant.delete({ where: { id: variantId } });
}
