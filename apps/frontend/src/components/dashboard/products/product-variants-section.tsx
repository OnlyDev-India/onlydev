"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { toast } from "@/lib/toast";
import type {
  ProductVariant,
  CreateProductVariantInput,
  UpdateProductVariantInput,
} from "@/lib/api-types";
import {
  useCreateProductVariant,
  useUpdateProductVariant,
  useDeleteProductVariant,
} from "@/hooks/use-api";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { formatPriceDisplay } from "@/lib/utils";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const emptyVariantDraft: CreateProductVariantInput = {
  variantType: "",
  price: "",
  sku: "",
  compareAtPrice: "",
  inventoryQuantity: 0,
  attributes: {},
};

export interface ProductVariantsDraftProps {
  value: CreateProductVariantInput[];
  onChange: (value: CreateProductVariantInput[]) => void;
  disabled?: boolean;
}

/** For new product page: draft variants (no productId yet). Parent creates product then creates variants from value. */
export function ProductVariantsDraft({
  value,
  onChange,
  disabled,
}: ProductVariantsDraftProps) {
  function addRow() {
    onChange([...value, { ...emptyVariantDraft }]);
  }

  function removeRow(index: number) {
    onChange(value.filter((_, i) => i !== index));
  }

  function updateRow(index: number, updates: Partial<CreateProductVariantInput>) {
    const next = [...value];
    next[index] = { ...next[index], ...updates };
    onChange(next);
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-base">Variants (optional)</CardTitle>
            <CardDescription>
              Add options with a type (e.g. Size - M, Color - Blue) and price.
            </CardDescription>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={addRow}
            disabled={disabled}
            className="gap-1.5"
          >
            <Plus className="size-4" />
            Add variant
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {value.length === 0 ? (
          <p className="text-muted-foreground text-sm">
            No variants. Add one with a type (e.g. Size - M) and price.
          </p>
        ) : (
          value.map((row, index) => (
            <VariantRowDraft
              key={index}
              data={row}
              onChange={(updates) => updateRow(index, updates)}
              onRemove={() => removeRow(index)}
              disabled={disabled}
            />
          ))
        )}
      </CardContent>
    </Card>
  );
}

function VariantRowDraft({
  data,
  onChange,
  onRemove,
  disabled,
}: {
  data: CreateProductVariantInput;
  onChange: (u: Partial<CreateProductVariantInput>) => void;
  onRemove: () => void;
  disabled?: boolean;
}) {
  return (
    <div className="border-border flex flex-wrap items-end gap-3 rounded-lg border bg-muted/20 p-3">
      <div className="grid min-w-[140px] gap-1.5">
        <Label className="text-xs">Variant type *</Label>
        <Input
          placeholder="e.g. Size - M, Color - Blue"
          value={data.variantType ?? ""}
          onChange={(e) => onChange({ variantType: e.target.value })}
          disabled={disabled}
          className="h-8"
        />
      </div>
      <div className="grid min-w-[80px] gap-1.5">
        <Label className="text-xs">Price *</Label>
        <Input
          placeholder="9.99"
          value={data.price}
          onChange={(e) => onChange({ price: e.target.value })}
          disabled={disabled}
          className="h-8"
        />
      </div>
      <div className="grid min-w-[100px] gap-1.5">
        <Label className="text-xs">SKU</Label>
        <Input
          placeholder="SKU"
          value={data.sku ?? ""}
          onChange={(e) => onChange({ sku: e.target.value || undefined })}
          disabled={disabled}
          className="h-8"
        />
      </div>
      <div className="grid min-w-[80px] gap-1.5">
        <Label className="text-xs">Compare at</Label>
        <Input
          placeholder="12.99"
          value={data.compareAtPrice ?? ""}
          onChange={(e) =>
            onChange({ compareAtPrice: e.target.value || undefined })
          }
          disabled={disabled}
          className="h-8"
        />
      </div>
      <div className="grid min-w-[70px] gap-1.5">
        <Label className="text-xs">Qty</Label>
        <Input
          type="number"
          min={0}
          placeholder="0"
          value={data.inventoryQuantity ?? ""}
          onChange={(e) =>
            onChange({
              inventoryQuantity: e.target.value
                ? parseInt(e.target.value, 10)
                : undefined,
            })
          }
          disabled={disabled}
          className="h-8"
        />
      </div>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={onRemove}
        disabled={disabled}
        className="size-8 shrink-0 text-muted-foreground hover:text-destructive"
      >
        <Trash2 className="size-4" />
      </Button>
    </div>
  );
}

export interface ProductVariantsEditProps {
  productId: string;
  variants: ProductVariant[];
}

/** For edit product page: existing variants with add / edit / delete via API. */
export function ProductVariantsEdit({
  productId,
  variants,
}: ProductVariantsEditProps) {
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState<CreateProductVariantInput>({
    ...emptyVariantDraft,
  });
  const [editingId, setEditingId] = useState<string | null>(null);

  const createVariant = useCreateProductVariant(productId);
  const updateVariant = useUpdateProductVariant(productId);
  const deleteVariant = useDeleteProductVariant(productId);

  async function handleAdd() {
    if (!draft.variantType?.trim()) {
      toast.error("Variant type is required");
      return;
    }
    if (!draft.price?.trim()) {
      toast.error("Price is required");
      return;
    }
    try {
      await createVariant.mutateAsync({
        variantType: draft.variantType.trim(),
        price: draft.price.trim(),
        sku: draft.sku?.trim() || undefined,
        compareAtPrice: draft.compareAtPrice?.trim() || undefined,
        inventoryQuantity:
          draft.inventoryQuantity !== undefined
            ? Number(draft.inventoryQuantity)
            : undefined,
        attributes:
          draft.attributes && Object.keys(draft.attributes).length > 0
            ? draft.attributes
            : undefined,
      });
      setDraft({ ...emptyVariantDraft });
      setAdding(false);
      toast.success("Variant added");
    } catch (err) {
      toast.error("Failed to add variant", (err as Error).message);
    }
  }

  async function handleUpdate(
    variantId: string,
    body: UpdateProductVariantInput,
  ) {
    try {
      await updateVariant.mutateAsync({ variantId, body });
      setEditingId(null);
      toast.success("Variant updated");
    } catch (err) {
      toast.error("Failed to update variant", (err as Error).message);
    }
  }

  async function handleDelete(variantId: string) {
    try {
      await deleteVariant.mutateAsync(variantId);
      toast.success("Variant removed");
    } catch (err) {
      toast.error("Failed to remove variant", (err as Error).message);
    }
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-base">Variants</CardTitle>
            <CardDescription>
              Add variant types (e.g. Size - M, Color - Blue) with prices.
            </CardDescription>
          </div>
          {!adding && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setAdding(true)}
              className="gap-1.5"
            >
              <Plus className="size-4" />
              Add variant
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {variants.length > 0 && (
          <div className="overflow-hidden rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Variant type</TableHead>
                  <TableHead className="tabular-nums">Price</TableHead>
                  <TableHead className="tabular-nums">Compare at</TableHead>
                  <TableHead>SKU</TableHead>
                  <TableHead className="text-right">Qty</TableHead>
                  <TableHead className="w-[100px] text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {variants.map((v) => (
                  <VariantRowEdit
                    key={v.id}
                    variant={v}
                    isEditing={editingId === v.id}
                    onStartEdit={() => setEditingId(v.id)}
                    onCancelEdit={() => setEditingId(null)}
                    onSave={(body) => handleUpdate(v.id, body)}
                    onDelete={() => handleDelete(v.id)}
                    isSaving={updateVariant.isPending}
                    isDeleting={deleteVariant.isPending}
                  />
                ))}
              </TableBody>
            </Table>
          </div>
        )}

        {variants.length === 0 && !adding && (
          <p className="text-muted-foreground text-sm">
            No variants yet. Add one with a type and price.
          </p>
        )}

        {adding && (
          <div className="border-border rounded-lg border bg-muted/20 p-3">
            <div className="flex flex-wrap items-end gap-3">
              <div className="grid min-w-[140px] gap-1.5">
                <Label className="text-xs">Variant type *</Label>
                <Input
                  placeholder="e.g. Size - M, Color - Blue"
                  value={draft.variantType ?? ""}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, variantType: e.target.value }))
                  }
                  className="h-8"
                />
              </div>
              <div className="grid min-w-[80px] gap-1.5">
                <Label className="text-xs">Price *</Label>
                <Input
                  placeholder="9.99"
                  value={draft.price}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, price: e.target.value }))
                  }
                  className="h-8"
                />
              </div>
              <div className="grid min-w-[100px] gap-1.5">
                <Label className="text-xs">SKU</Label>
                <Input
                  placeholder="SKU"
                  value={draft.sku ?? ""}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, sku: e.target.value || undefined }))
                  }
                  className="h-8"
                />
              </div>
              <div className="grid min-w-[80px] gap-1.5">
                <Label className="text-xs">Compare at</Label>
                <Input
                  placeholder="12.99"
                  value={draft.compareAtPrice ?? ""}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      compareAtPrice: e.target.value || undefined,
                    }))
                  }
                  className="h-8"
                />
              </div>
              <div className="grid min-w-[70px] gap-1.5">
                <Label className="text-xs">Qty</Label>
                <Input
                  type="number"
                  min={0}
                  placeholder="0"
                  value={draft.inventoryQuantity ?? ""}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      inventoryQuantity: e.target.value
                        ? parseInt(e.target.value, 10)
                        : undefined,
                    }))
                  }
                  className="h-8"
                />
              </div>
              <div className="flex gap-1.5">
                <Button
                  type="button"
                  size="sm"
                  onClick={handleAdd}
                  disabled={
                    createVariant.isPending ||
                    !draft.variantType?.trim() ||
                    !draft.price?.trim()
                  }
                >
                  {createVariant.isPending ? "Adding..." : "Add"}
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setAdding(false);
                    setDraft({ ...emptyVariantDraft });
                  }}
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function VariantRowEdit({
  variant,
  isEditing,
  onStartEdit,
  onCancelEdit,
  onSave,
  onDelete,
  isSaving,
  isDeleting,
}: {
  variant: ProductVariant;
  isEditing: boolean;
  onStartEdit: () => void;
  onCancelEdit: () => void;
  onSave: (body: UpdateProductVariantInput) => void;
  onDelete: () => void;
  isSaving: boolean;
  isDeleting: boolean;
}) {
  const [variantType, setVariantType] = useState(variant.variantType);
  const [price, setPrice] = useState(formatPriceDisplay(variant.price));
  const [sku, setSku] = useState(variant.sku ?? "");
  const [compareAtPrice, setCompareAtPrice] = useState(
    formatPriceDisplay(variant.compareAtPrice),
  );
  const [inventoryQuantity, setInventoryQuantity] = useState(
    variant.inventoryQuantity ?? "",
  );

  if (isEditing) {
    return (
      <TableRow className="bg-muted/20">
        <TableCell>
          <Input
            placeholder="e.g. Size - M, Color - Blue"
            value={variantType}
            onChange={(e) => setVariantType(e.target.value)}
            className="h-8"
          />
        </TableCell>
        <TableCell>
          <Input
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="h-8"
          />
        </TableCell>
        <TableCell>
          <Input
            value={compareAtPrice}
            onChange={(e) => setCompareAtPrice(e.target.value)}
            className="h-8"
          />
        </TableCell>
        <TableCell>
          <Input
            value={sku}
            onChange={(e) => setSku(e.target.value)}
            className="h-8"
          />
        </TableCell>
        <TableCell className="text-right">
          <Input
            type="number"
            min={0}
            value={inventoryQuantity}
            onChange={(e) => setInventoryQuantity(e.target.value)}
            className="h-8 w-20"
          />
        </TableCell>
        <TableCell className="text-right">
          <div className="flex justify-end gap-1">
            <Button
              type="button"
              size="sm"
              onClick={() =>
                onSave({
                  variantType: variantType.trim() || undefined,
                  price: price.trim() || undefined,
                  sku: sku.trim() || undefined,
                  compareAtPrice: compareAtPrice.trim() || undefined,
                  inventoryQuantity:
                    inventoryQuantity !== ""
                      ? parseInt(String(inventoryQuantity), 10)
                      : undefined,
                })
              }
              disabled={isSaving || !variantType.trim() || !price.trim()}
            >
              {isSaving ? "Saving..." : "Save"}
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={onCancelEdit}
            >
              Cancel
            </Button>
          </div>
        </TableCell>
      </TableRow>
    );
  }

  return (
    <TableRow>
      <TableCell className="font-medium">{variant.variantType}</TableCell>
      <TableCell className="tabular-nums">
        {formatPriceDisplay(variant.price)}
      </TableCell>
      <TableCell className="text-muted-foreground tabular-nums">
        {variant.compareAtPrice
          ? formatPriceDisplay(variant.compareAtPrice)
          : "—"}
      </TableCell>
      <TableCell className="font-mono text-xs">
        {variant.sku ?? "—"}
      </TableCell>
      <TableCell className="text-right tabular-nums">
        {variant.inventoryQuantity != null ? variant.inventoryQuantity : "—"}
      </TableCell>
      <TableCell className="text-right">
        <div className="flex justify-end gap-1">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="size-8"
            onClick={onStartEdit}
          >
            <Pencil className="size-4" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="size-8 text-muted-foreground hover:text-destructive"
            onClick={onDelete}
            disabled={isDeleting}
          >
            <Trash2 className="size-4" />
          </Button>
        </div>
      </TableCell>
    </TableRow>
  );
}
