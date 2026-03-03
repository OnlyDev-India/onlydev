"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RichTextEditor } from "@/components/ui/rich-text-editor";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { useProduct, useStore, useUpdateProduct } from "@/hooks/use-api";
import { ProductVariantsEdit } from "@/components/dashboard/products";
import { toast } from "@/lib/toast";
import type { ProductStatus } from "@/lib/api-types";
import { LINKS } from "@/lib/constants";
import { Package } from "lucide-react";

const STATUS_OPTIONS: { value: ProductStatus; label: string }[] = [
  { value: "ACTIVE", label: "Active" },
  { value: "DRAFT", label: "Draft" },
  { value: "ARCHIVED", label: "Archived" },
];

const VALID_STATUSES: ProductStatus[] = ["ACTIVE", "DRAFT", "ARCHIVED"];

function toProductStatus(value: unknown): ProductStatus {
  if (typeof value === "string" && VALID_STATUSES.includes(value as ProductStatus))
    return value as ProductStatus;
  if (value === "DRAT") return "DRAFT";
  return "ACTIVE";
}

export default function EditProductPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  const productId = params.productId as string;
  const { data: store, isLoading: storeLoading, error: storeError } = useStore(slug);
  const { data: product, isLoading: productLoading, error: productError } = useProduct(productId);
  const updateProduct = useUpdateProduct(productId);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<ProductStatus>("ACTIVE");

  useEffect(() => {
    if (product) {
      setName(product.name);
      setDescription(product.description ?? "");
      setStatus(toProductStatus(product.status));
    }
  }, [product]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!product) return;
    try {
      await updateProduct.mutateAsync({
        name: name.trim(),
        description: description.trim() || undefined,
        status: toProductStatus(status),
      });
      toast.success("Product updated");
      router.push(LINKS.PRODUCTS(slug));
    } catch (err) {
      toast.error("Failed to update product", (err as Error).message);
    }
  }

  if (storeError || productError) {
    return (
      <p className="text-destructive px-6 py-8 text-sm">
        Failed to load store or product.
      </p>
    );
  }

  if (storeLoading || productLoading || !store || !product) {
    return (
      <p className="text-muted-foreground px-6 py-8 text-sm">Loading...</p>
    );
  }

  const breadcrumbs = [
    { label: "Dashboard", href: LINKS.DASHBOARD },
    { label: "Stores", href: LINKS.STORES },
    { label: store.name, href: LINKS.STORE(slug) },
    { label: "Products", href: LINKS.PRODUCTS(slug) },
    { label: product.name },
  ];

  return (
    <div className="flex min-h-full flex-1 flex-col overflow-auto">
      <div className="space-y-6">
        <Breadcrumb items={breadcrumbs} />

        <div className="grid gap-6">
          <Card className="overflow-hidden">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 text-primary flex size-10 shrink-0 items-center justify-center rounded-lg">
                  <Package className="size-5" />
                </div>
                <div>
                  <CardTitle className="text-base">Product details</CardTitle>
                  <CardDescription>
                    Name, description, and status.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="grid gap-4">
                {updateProduct.error && (
                  <p className="text-destructive text-sm" role="alert">
                    {(updateProduct.error as Error).message}
                  </p>
                )}
                <div className="grid gap-2">
                  <Label htmlFor="edit-product-name">Name</Label>
                  <Input
                    id="edit-product-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Product name"
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="edit-product-description">
                    Description (optional)
                  </Label>
                  <RichTextEditor
                    id="edit-product-description"
                    value={description}
                    onChange={setDescription}
                    placeholder="Brief description"
                    minHeight="140px"
                  />
                </div>
                <div className="grid gap-2">
                  <Label>Status</Label>
                  <Select
                    value={status || "ACTIVE"}
                    onValueChange={(v) => v && setStatus(v as ProductStatus)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      {STATUS_OPTIONS.map((opt) => (
                        <SelectItem key={opt.value} value={opt.value}>
                          {opt.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex gap-2 pt-2">
                  <Button type="submit" disabled={updateProduct.isPending}>
                    {updateProduct.isPending ? "Saving..." : "Save changes"}
                  </Button>
                  <Button type="button" variant="outline" asChild>
                    <Link href={LINKS.PRODUCTS(slug)}>Cancel</Link>
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          <ProductVariantsEdit
            productId={product.id}
            variants={product.variants ?? []}
          />
        </div>
      </div>
    </div>
  );
}
