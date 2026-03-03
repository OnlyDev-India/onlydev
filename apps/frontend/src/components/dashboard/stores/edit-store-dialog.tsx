"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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
import { useUpdateStore } from "@/hooks/use-api";
import { toast } from "@/lib/toast";
import type { Store, StoreStatus } from "@/lib/api-types";

const STATUS_OPTIONS: { value: StoreStatus; label: string }[] = [
  { value: "ACTIVE", label: "Active" },
  { value: "INACTIVE", label: "Inactive" },
  { value: "ARCHIVED", label: "Archived" },
];

export function EditStoreDialog({
  store,
  open,
  onOpenChange,
}: {
  store: Store | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState("");
  const [status, setStatus] = useState<StoreStatus>("ACTIVE");
  const updateStore = useUpdateStore(store?.id ?? "");

  useEffect(() => {
    if (store) {
      setName(store.name);
      setSlug(store.slug);
      setDescription(store.description ?? "");
      setType(store.type ?? "");
      setStatus(store.status);
    }
  }, [store]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!store) return;
    try {
      await updateStore.mutateAsync({
        name: name.trim(),
        slug: slug.trim().toLowerCase(),
        description: description.trim() || undefined,
        type: type.trim() || undefined,
        status,
      });
      onOpenChange(false);
    } catch (err) {
      toast.error("Failed to update store", (err as Error).message);
    }
  }

  if (!store) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Edit store</DialogTitle>
            <DialogDescription>
              Update store details and theme (visibility).
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            {updateStore.error && (
              <p className="text-destructive text-sm" role="alert">
                {(updateStore.error as Error).message}
              </p>
            )}
            <div className="grid gap-2">
              <Label htmlFor="edit-store-name">Name</Label>
              <Input
                id="edit-store-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-store-slug">Slug</Label>
              <Input
                id="edit-store-slug"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-store-description">
                Description (optional)
              </Label>
              <RichTextEditor
                id="edit-store-description"
                value={description}
                onChange={setDescription}
                placeholder="What you sell"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-store-type">Type (optional)</Label>
              <Input
                id="edit-store-type"
                value={type}
                onChange={(e) => setType(e.target.value)}
                placeholder="e.g. software, ui-ux"
              />
            </div>
            <div className="grid gap-2">
              <Label>Status (theme / visibility)</Label>
              <Select
                value={status}
                onValueChange={(v) => setStatus(v as StoreStatus)}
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
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={updateStore.isPending}>
              {updateStore.isPending ? "Saving..." : "Save"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
