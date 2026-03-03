"use client";

import { useState } from "react";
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
import { useStore, useCreateProduct } from "@/hooks/use-api";
import { createProductVariant } from "@/lib/api";
import { toast } from "@/lib/toast";
import type {
  ProductStatus,
  CreateProductVariantInput,
} from "@/lib/api-types";
import { ArrowLeft } from "lucide-react";
import { LINKS } from "@/lib/constants";
import { ProductVariantsDraft } from "@/components/dashboard/products";

const STATUS_OPTIONS: { value: ProductStatus; label: string }[] = [
  { value: "ACTIVE", label: "Active" },
  { value: "DRAFT", label: "Draft" },
  { value: "ARCHIVED", label: "Archived" },
];

export default function NewProductPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  const { data: store, isLoading, error } = useStore(slug);
  const createProduct = useCreateProduct(slug);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<ProductStatus>("DRAFT");
  const [variantDrafts, setVariantDrafts] = useState<
    CreateProductVariantInput[]
  >([]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    try {
      const product = await createProduct.mutateAsync({
        name: name.trim(),
        description: description.trim() || undefined,
        status,
      });
      const validVariants = variantDrafts.filter(
        (v) => v.variantType?.trim() && v.price?.trim(),
      );
      for (const v of validVariants) {
        await createProductVariant(product.id, {
          variantType: v.variantType!.trim(),
          price: v.price!.trim(),
          sku: v.sku?.trim() || undefined,
          compareAtPrice: v.compareAtPrice?.trim() || undefined,
          inventoryQuantity: v.inventoryQuantity,
          attributes: v.attributes,
        });
      }
      if (validVariants.length > 0) toast.success("Product and variants created");
      router.push(LINKS.PRODUCTS(slug));
    } catch (err) {
      toast.error("Failed to add product", (err as Error).message);
    }
  }

  if (error) return <p className="text-destructive px-4 py-6 text-sm">Failed to load store.</p>;
  if (isLoading || !store) return <p className="text-muted-foreground px-4 py-6 text-sm">Loading...</p>;

  return (
    <div className="space-y-6 px-4 py-6">
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" asChild><Link href={LINKS.PRODUCTS(slug)}><ArrowLeft className="size-4" /></Link></Button>
        <h1 className="text-xl font-semibold">Add product</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>New product</CardTitle>
          <CardDescription>Add a new product to {store.name}.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="grid gap-4">
            {createProduct.error && <p className="text-destructive text-sm" role="alert">{(createProduct.error as Error).message}</p>}
            <div className="grid gap-2"><Label htmlFor="product-name">Name</Label><Input id="product-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Product name" required /></div>
            <div className="grid gap-2">
              <Label htmlFor="product-description">Description (optional)</Label>
              <RichTextEditor id="product-description" value={description} onChange={setDescription} placeholder="Short description" />
            </div>
            <div className="grid gap-2">
              <Label>Status</Label>
              <Select
                value={status}
                onValueChange={(v) => setStatus(v as ProductStatus)}
              >
                <SelectTrigger>
                  <SelectValue />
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
            <ProductVariantsDraft
              value={variantDrafts}
              onChange={setVariantDrafts}
              disabled={createProduct.isPending}
            />
            <div className="flex gap-2">
              <Button
                type="submit"
                disabled={createProduct.isPending}
              >
                {createProduct.isPending ? "Adding..." : "Add product"}
              </Button>
              <Button type="button" variant="outline" asChild>
                <Link href={LINKS.PRODUCTS(slug)}>Cancel</Link>
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
