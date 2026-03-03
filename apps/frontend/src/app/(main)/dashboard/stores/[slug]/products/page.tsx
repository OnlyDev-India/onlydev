"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useStore, useStoreProducts } from "@/hooks/use-api";
import { ProductsDataTable } from "@/components/dashboard/products";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import type { Product, ProductStatus } from "@/lib/api-types";
import { toast } from "@/lib/toast";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { LINKS } from "@/lib/constants";
import { Plus, Search, X } from "lucide-react";

const STATUS_OPTIONS: { value: "" | ProductStatus; label: string }[] = [
  { value: "", label: "All statuses" },
  { value: "ACTIVE", label: "Active" },
  { value: "DRAFT", label: "Draft" },
  { value: "ARCHIVED", label: "Archived" },
];

type SortOption = "name-asc" | "name-desc" | "newest" | "oldest";
const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "name-asc", label: "Name A–Z" },
  { value: "name-desc", label: "Name Z–A" },
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
];

export default function StoreProductsPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"" | ProductStatus>("");
  const [sort, setSort] = useState<SortOption>("newest");

  const { data: store, isLoading: storeLoading, error: storeError } = useStore(slug);
  const { data: productsRes, isLoading: productsLoading } = useStoreProducts(
    slug,
    { search: search.trim(), page: 1, limit: 100 },
  );

  useEffect(() => {
    if (storeError) toast.error("Failed to load store", (storeError as Error).message);
  }, [storeError]);

  function handleEdit(product: Product) {
    router.push(LINKS.PRODUCT(slug, product.id));
  }

  if (storeError) {
    return (
      <p className="text-destructive py-6 text-sm">
        Failed to load store: {(storeError as Error).message}
      </p>
    );
  }

  if (storeLoading || !store) {
    return (
      <div className="py-6">
        <p className="text-muted-foreground text-sm">Loading...</p>
      </div>
    );
  }

  const allProducts = productsRes?.data ?? [];
  const products = useMemo(() => {
    let list = allProducts;
    if (statusFilter) {
      list = list.filter((p) => p.status === statusFilter);
    }
    const sorted = [...list].sort((a, b) => {
      switch (sort) {
        case "name-asc":
          return a.name.localeCompare(b.name, undefined, { sensitivity: "base" });
        case "name-desc":
          return b.name.localeCompare(a.name, undefined, { sensitivity: "base" });
        case "newest":
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case "oldest":
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        default:
          return 0;
      }
    });
    return sorted;
  }, [allProducts, statusFilter, sort]);

  const hasActiveFilters = search.trim() !== "" || statusFilter !== "" || sort !== "newest";
  function clearFilters() {
    setSearch("");
    setStatusFilter("");
    setSort("newest");
  }

  const breadcrumbs = [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Stores", href: "/dashboard" },
    { label: store.name, href: LINKS.STORE(slug) },
    { label: "Products" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Breadcrumb items={breadcrumbs} />
        <Button asChild size="sm" className="gap-2">
          <Link href={LINKS.NEW_PRODUCT(slug)}>
            <Plus className="size-4" />
            Add product
          </Link>
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-3 rounded-xl border bg-muted/30 px-4 py-3">
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search className="text-muted-foreground pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2" />
          <input
            type="search"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border-input bg-background placeholder:text-muted-foreground h-9 w-full rounded-lg border pl-9 pr-3 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>
        <Select
          value={statusFilter || "all"}
          onValueChange={(v) =>
            setStatusFilter((v === "all" ? "" : v) as "" | ProductStatus)
          }
        >
          <SelectTrigger className="h-9 w-[140px] border bg-background shadow-sm">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            {STATUS_OPTIONS.map((opt) => (
              <SelectItem key={opt.value || "all"} value={opt.value || "all"}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={sort} onValueChange={(v) => setSort(v as SortOption)}>
          <SelectTrigger className="h-9 w-[140px] border bg-background shadow-sm">
            <SelectValue placeholder="Sort" />
          </SelectTrigger>
          <SelectContent>
            {SORT_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {hasActiveFilters && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            className="gap-1.5 text-muted-foreground hover:text-foreground"
          >
            <X className="size-4" />
            Clear filters
          </Button>
        )}
      </div>

      {productsLoading ? (
        <div className="rounded-xl border bg-muted/20 p-8 text-center">
          <p className="text-muted-foreground text-sm">Loading products...</p>
        </div>
      ) : products.length === 0 ? (
        <div className="rounded-xl border border-dashed bg-muted/20 p-8 text-center">
          <p className="text-muted-foreground text-sm">
            {allProducts.length === 0 ? (
              <>
                No products yet.{" "}
                <Link
                  href={LINKS.NEW_PRODUCT(slug)}
                  className="text-primary font-medium underline underline-offset-2"
                >
                  Add one
                </Link>{" "}
                to get started.
              </>
            ) : (
              "No products match the current filters."
            )}
          </p>
        </div>
      ) : (
        <ProductsDataTable data={products} onEdit={handleEdit} />
      )}
    </div>
  );
}
