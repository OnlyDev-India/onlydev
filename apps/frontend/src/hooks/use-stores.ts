import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { CreateStoreInput, UpdateStoreInput } from "@/lib/api-types";
import {
  type ListStoreProductsOpts,
  listMyStores,
  getStore,
  listStoreProducts,
  createStore,
  updateStore,
  deleteStore,
} from "@/lib/api";

export function useMyStores() {
  return useQuery({
    queryKey: ["users", "me", "stores"],
    queryFn: listMyStores,
  });
}

export function useStore(storeId: string | null) {
  return useQuery({
    queryKey: ["stores", storeId],
    queryFn: () => getStore(storeId!),
    enabled: !!storeId,
  });
}

export function useStoreProducts(
  storeId: string | null,
  opts?: ListStoreProductsOpts,
) {
  const search = opts?.search ?? "";
  const page = opts?.page ?? 1;
  const limit = opts?.limit ?? 20;
  return useQuery({
    queryKey: ["stores", storeId, "products", search, page, limit],
    queryFn: () => listStoreProducts(storeId!, opts),
    enabled: !!storeId,
  });
}

export function useCreateStore() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: CreateStoreInput) => createStore(body),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["users", "me", "stores"] });
      qc.invalidateQueries({ queryKey: ["stores"] });
    },
  });
}

export function useUpdateStore(storeId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: UpdateStoreInput) => updateStore(storeId, body),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["stores", storeId] });
      qc.invalidateQueries({ queryKey: ["users", "me", "stores"] });
      qc.invalidateQueries({ queryKey: ["stores"] });
    },
  });
}

export function useDeleteStore(storeId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () => deleteStore(storeId),
    onSuccess: () => {
      qc.removeQueries({ queryKey: ["stores", storeId] });
      qc.invalidateQueries({ queryKey: ["users", "me", "stores"] });
      qc.invalidateQueries({ queryKey: ["stores"] });
    },
  });
}
