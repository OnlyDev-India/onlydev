/** API types aligned with backend. */

export type StoreStatus = "ACTIVE" | "INACTIVE" | "ARCHIVED";
export type ProductStatus = "ACTIVE" | "DRAFT" | "ARCHIVED";

export interface Store {
  id: string;
  name: string;
  slug: string;
  logo: string | null;
  createdAt: string;
  metadata: string | null;
  description: string | null;
  type: string | null;
  status: StoreStatus;
}

export interface Product {
  id: string;
  storeId: string;
  name: string;
  description: string | null;
  status: ProductStatus;
  createdAt: string;
  updatedAt: string;
}

export interface StoreWithProducts extends Store {
  products: Product[];
}

export interface ProductWithStore extends Product {
  store: Store;
}

export interface ProductVariant {
  id: string;
  productId: string;
  variantType: string;
  sku: string | null;
  price: string;
  compareAtPrice: string | null;
  inventoryQuantity: number | null;
  attributes: Record<string, unknown> | null;
  createdAt: string;
  updatedAt: string;
}

export interface ProductWithStoreAndVariants extends ProductWithStore {
  variants: ProductVariant[];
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

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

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
  status?: StoreStatus;
}

export interface CreateProductInput {
  name: string;
  description?: string;
  status?: ProductStatus;
}

export interface UpdateProductInput {
  name?: string;
  description?: string;
  status?: ProductStatus;
}

export interface StatisticRow {
  id: string;
  storeId: string;
  key: string;
  value: string;
  period: string;
  updatedAt: string;
}
