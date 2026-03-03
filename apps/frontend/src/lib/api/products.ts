import type {
  Product,
  ProductWithStore,
  ProductWithStoreAndVariants,
  ProductVariant,
  PaginatedResponse,
  UpdateProductInput,
  CreateProductVariantInput,
  UpdateProductVariantInput,
} from "@/lib/api-types";
import { del, get, patch, post } from "./client";

export async function getProduct(
  productId: string,
): Promise<ProductWithStoreAndVariants> {
  return get<ProductWithStoreAndVariants>(`/api/products/${productId}`);
}

export async function listProductVariants(
  productId: string,
): Promise<ProductVariant[]> {
  return get<ProductVariant[]>(`/api/products/${productId}/variants`);
}

export async function createProductVariant(
  productId: string,
  body: CreateProductVariantInput,
): Promise<ProductVariant> {
  return post<ProductVariant>(`/api/products/${productId}/variants`, body);
}

export async function updateProductVariant(
  productId: string,
  variantId: string,
  body: UpdateProductVariantInput,
): Promise<ProductVariant> {
  return patch<ProductVariant>(
    `/api/products/${productId}/variants/${variantId}`,
    body,
  );
}

export async function deleteProductVariant(
  productId: string,
  variantId: string,
): Promise<void> {
  return del(`/api/products/${productId}/variants/${variantId}`);
}

export async function updateProduct(
  productId: string,
  body: UpdateProductInput,
): Promise<Product> {
  return patch<Product>(`/api/products/${productId}`, body);
}

export async function deleteProduct(productId: string): Promise<void> {
  return del(`/api/products/${productId}`);
}

export interface SearchProductsOpts {
  q?: string;
  page?: number;
  limit?: number;
}

export async function searchProducts(
  opts?: SearchProductsOpts,
): Promise<PaginatedResponse<ProductWithStore>> {
  const q = opts?.q ?? "";
  const page = opts?.page ?? 1;
  const limit = opts?.limit ?? 20;
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  params.set("page", String(page));
  params.set("limit", String(limit));
  const queryString = params.toString();
  return get<PaginatedResponse<ProductWithStore>>(`/api/products?${queryString}`);
}
