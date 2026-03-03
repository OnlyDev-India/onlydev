import type {
  Store,
  StoreWithProducts,
  Product,
  PaginatedResponse,
  CreateStoreInput,
  UpdateStoreInput,
  CreateProductInput,
} from "@/lib/api-types";
import { del, get, patch, post } from "./client";

export async function listMyStores(): Promise<Store[]> {
  return get<Store[]>("/api/users/me/stores");
}

export async function getStore(storeId: string): Promise<StoreWithProducts> {
  return get<StoreWithProducts>(`/api/stores/${storeId}`);
}

export interface ListStoreProductsOpts {
  search?: string;
  page?: number;
  limit?: number;
}

export async function listStoreProducts(
  storeId: string,
  opts?: ListStoreProductsOpts,
): Promise<PaginatedResponse<Product>> {
  const search = opts?.search ?? "";
  const page = opts?.page ?? 1;
  const limit = opts?.limit ?? 20;
  const params = new URLSearchParams();
  if (search) params.set("search", search);
  params.set("page", String(page));
  params.set("limit", String(limit));
  const query = params.toString();
  return get<PaginatedResponse<Product>>(
    `/api/stores/${storeId}/products?${query}`,
  );
}

export async function createStore(body: CreateStoreInput): Promise<Store> {
  return post<Store>("/api/stores", body);
}

export async function updateStore(
  storeId: string,
  body: UpdateStoreInput,
): Promise<Store> {
  return patch<Store>(`/api/stores/${storeId}`, body);
}

export async function deleteStore(storeId: string): Promise<void> {
  return del(`/api/stores/${storeId}`);
}

export async function createProduct(
  storeId: string,
  body: CreateProductInput,
): Promise<Product> {
  return post<Product>(`/api/stores/${storeId}/products`, body);
}
