"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useStore, useUpdateStore, useDeleteStore } from "@/hooks/use-api";
import { toast } from "@/lib/toast";
import { Breadcrumb } from "@/components/ui/breadcrumb";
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
import { Store, AlertTriangle } from "lucide-react";
import type { StoreStatus } from "@/lib/api-types";
import { LINKS } from "@/lib/constants";

const STATUS_OPTIONS: { value: StoreStatus; label: string }[] = [
  { value: "ACTIVE", label: "Active" },
  { value: "INACTIVE", label: "Inactive" },
  { value: "ARCHIVED", label: "Archived" },
];

export default function StoreSettingsPage() {
  const params = useParams();
  const slug = params.slug as string;
  const { data: store, isLoading, error } = useStore(slug);
  const updateStore = useUpdateStore(slug);
  const deleteStore = useDeleteStore(slug);

  const [name, setName] = useState("");
  const [slugValue, setSlugValue] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState("");
  const [status, setStatus] = useState<StoreStatus>("ACTIVE");

  useEffect(() => {
    if (store) {
      setName(store.name);
      setSlugValue(store.slug);
      setDescription(store.description ?? "");
      setType(store.type ?? "");
      setStatus(store.status ?? "ACTIVE");
    }
  }, [store]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!store) return;
    try {
      const updated = await updateStore.mutateAsync({
        name: name.trim(),
        slug: slugValue.trim().toLowerCase(),
        description: description.trim() || undefined,
        type: type.trim() || undefined,
        status,
      });
      toast.success("Store updated");
    } catch (err) {
      toast.error("Failed to update store", (err as Error).message);
    }
  }

  async function handleDelete() {
    if (
      !confirm("Delete this store and all its products? This cannot be undone.")
    )
      return;
    try {
      await deleteStore.mutateAsync();
      window.location.href = "/dashboard";
    } catch (err) {
      toast.error("Failed to delete store", (err as Error).message);
    }
  }

  if (error) {
    return (
      <p className="text-destructive px-6 py-8 text-sm">
        Failed to load store.
      </p>
    );
  }

  if (isLoading || !store) {
    return (
      <p className="text-muted-foreground px-6 py-8 text-sm">Loading...</p>
    );
  }

  const breadcrumbs = [
    { label: "Dashboard", href: LINKS.DASHBOARD },
    { label: "Stores", href: LINKS.STORES },
    { label: store.name, href: LINKS.STORE(slug) },
    { label: "Settings" },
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
                  <Store className="size-5" />
                </div>
                <div>
                  <CardTitle className="text-base">Store details</CardTitle>
                  <CardDescription>
                    Name, slug, description, and visibility.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="grid gap-4">
                {updateStore.error && (
                  <p className="text-destructive text-sm" role="alert">
                    {(updateStore.error as Error).message}
                  </p>
                )}
                <div className="grid gap-2">
                  <Label htmlFor="store-name">Name</Label>
                  <Input
                    id="store-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="My Store"
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="store-slug">Slug</Label>
                  <Input
                    id="store-slug"
                    value={slugValue}
                    onChange={(e) => setSlugValue(e.target.value)}
                    placeholder="my-store"
                    required
                  />
                  <p className="text-muted-foreground text-xs">
                    URL-friendly identifier. Changing it may break existing
                    links.
                  </p>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="store-description">
                    Description (optional)
                  </Label>
                  <RichTextEditor
                    id="store-description"
                    value={description}
                    onChange={setDescription}
                    placeholder="What you sell"
                    minHeight="140px"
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
                <div className="grid gap-2">
                  <Label>Status</Label>
                  <Select
                    value={status || "ACTIVE"}
                    onValueChange={(v) => v && setStatus(v as StoreStatus)}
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
                  <p className="text-muted-foreground text-xs">
                    Inactive or archived stores may be hidden from others.
                  </p>
                </div>
                <div className="flex gap-2 pt-2">
                  <Button type="submit" disabled={updateStore.isPending}>
                    {updateStore.isPending ? "Saving..." : "Save changes"}
                  </Button>
                  <Button type="button" variant="outline" asChild>
                    <Link href={LINKS.STORE(slug)}>Cancel</Link>
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          <Card className="border-destructive/20 bg-destructive/5 dark:bg-destructive/10 overflow-hidden">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-3">
                <div className="bg-destructive/20 text-destructive flex size-10 shrink-0 items-center justify-center rounded-lg">
                  <AlertTriangle className="size-5" />
                </div>
                <div>
                  <CardTitle className="text-base">Danger zone</CardTitle>
                  <CardDescription>
                    Permanently delete this store and all its products. This
                    action cannot be undone.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Button
                variant="destructive"
                size="sm"
                disabled={deleteStore.isPending}
                onClick={handleDelete}
              >
                {deleteStore.isPending ? "Deleting..." : "Delete store"}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
