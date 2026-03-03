/**
 * Barrel: re-export all API hooks and React Query.
 * Prefer importing from specific hooks (use-health, use-stores, use-products) when possible.
 */
export { useHealth } from "./use-health";
export {
  useMyStores,
  useStore,
  useStoreProducts,
  useCreateStore,
  useUpdateStore,
  useDeleteStore,
} from "./use-stores";
export {
  useProduct,
  useCreateProduct,
  useUpdateProduct,
  useDeleteProduct,
  useProductSearch,
  useProductVariants,
  useCreateProductVariant,
  useUpdateProductVariant,
  useDeleteProductVariant,
} from "./use-products";
export { useStoreStats, useRefreshStoreStats } from "./use-statistics";
export { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
export type { UseQueryResult, UseMutationResult } from "@tanstack/react-query";
