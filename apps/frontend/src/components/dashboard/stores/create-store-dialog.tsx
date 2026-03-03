"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RichTextEditor } from "@/components/ui/rich-text-editor";
import { useCreateStore } from "@/hooks/use-api";
import { toast } from "@/lib/toast";

function slugify(s: string): string {
  return s
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");
}

export function CreateStoreDialog({
  children,
}: {
  children?: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState("");
  const createStore = useCreateStore();

  function handleNameChange(value: string) {
    setName(value);
    if (!slug || slug === slugify(name)) setSlug(slugify(value));
  }

  function handleOpenChange(isOpen: boolean) {
    setOpen(isOpen);
    if (!isOpen) {
      setName("");
      setSlug("");
      setDescription("");
      setType("");
      createStore.reset();
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !slug.trim()) return;
    try {
      await createStore.mutateAsync({
        name: name.trim(),
        slug: slug.trim().toLowerCase(),
        description: description.trim() || undefined,
        type: type.trim() || undefined,
      });
      handleOpenChange(false);
    } catch (err) {
      toast.error("Failed to create store", (err as Error).message);
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        {children ?? <Button>Create store</Button>}
      </DialogTrigger>
      <DialogContent>
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Create store</DialogTitle>
            <DialogDescription>
              Add a new store to start listing products.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            {createStore.error && (
              <p className="text-destructive text-sm" role="alert">
                {(createStore.error as Error).message}
              </p>
            )}
            <div className="grid gap-2">
              <Label htmlFor="store-name">Name</Label>
              <Input
                id="store-name"
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="My Store"
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="store-slug">Slug (URL-friendly)</Label>
              <Input
                id="store-slug"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="my-store"
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="store-description">Description (optional)</Label>
              <RichTextEditor
                id="store-description"
                value={description}
                onChange={setDescription}
                placeholder="What you sell"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="store-type">Type (optional)</Label>
              <Input
                id="store-type"
                value={type}
                onChange={(e) => setType(e.target.value)}
                placeholder="e.g. software, ui-ux"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => handleOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={createStore.isPending}>
              {createStore.isPending ? "Creating..." : "Create"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
