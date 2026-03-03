import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type {
  CreateProductInput,
  UpdateProductInput,
  CreateProductVariantInput,
  UpdateProductVariantInput,
} from "@/lib/api-types";
import {
  type SearchProductsOpts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  searchProducts,
  listProductVariants,
  createProductVariant,
  updateProductVariant,
  deleteProductVariant,
} from "@/lib/api";

export function useProduct(productId: string | null) {
  return useQuery({
    queryKey: ["products", productId],
    queryFn: () => getProduct(productId!),
    enabled: !!productId,
  });
}

export function useCreateProduct(storeId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: CreateProductInput) => createProduct(storeId, body),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["stores", storeId] });
      qc.invalidateQueries({ queryKey: ["stores", storeId, "products"] });
      qc.invalidateQueries({ queryKey: ["products"] });
    },
  });
}

export function useUpdateProduct(productId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: UpdateProductInput) => updateProduct(productId, body),
    onSuccess: async () => {
      await Promise.all([
        qc.invalidateQueries({ queryKey: ["products", productId] }),
        qc.invalidateQueries({ queryKey: ["products"] }),
        qc.invalidateQueries({ queryKey: ["stores"] }),
      ]);
      await qc.refetchQueries({ queryKey: ["products", productId] });
    },
  });
}

export function useDeleteProduct(productId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () => deleteProduct(productId),
    onSuccess: () => {
      qc.removeQueries({ queryKey: ["products", productId] });
      qc.invalidateQueries({ queryKey: ["products"] });
      qc.invalidateQueries({ queryKey: ["stores"] });
    },
  });
}

export function useProductSearch(opts?: SearchProductsOpts) {
  const q = opts?.q ?? "";
  const page = opts?.page ?? 1;
  const limit = opts?.limit ?? 20;
  return useQuery({
    queryKey: ["products", q, page, limit],
    queryFn: () => searchProducts(opts),
  });
}

export function useProductVariants(productId: string | null) {
  return useQuery({
    queryKey: ["products", productId, "variants"],
    queryFn: () => listProductVariants(productId!),
    enabled: !!productId,
  });
}

export function useCreateProductVariant(productId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: CreateProductVariantInput) =>
      createProductVariant(productId, body),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["products", productId] });
      qc.invalidateQueries({ queryKey: ["products", productId, "variants"] });
    },
  });
}

export function useUpdateProductVariant(productId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      variantId,
      body,
    }: {
      variantId: string;
      body: UpdateProductVariantInput;
    }) => updateProductVariant(productId, variantId, body),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["products", productId] });
      qc.invalidateQueries({ queryKey: ["products", productId, "variants"] });
    },
  });
}

export function useDeleteProductVariant(productId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (variantId: string) =>
      deleteProductVariant(productId, variantId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["products", productId] });
      qc.invalidateQueries({ queryKey: ["products", productId, "variants"] });
    },
  });
}
