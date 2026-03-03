"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RichTextEditor } from "@/components/ui/rich-text-editor";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useCreateStore } from "@/hooks/use-api";
import { toast } from "@/lib/toast";
import { ArrowLeft } from "lucide-react";
import { LINKS } from "@/lib/constants";

function slugify(s: string): string {
  return s
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");
}

export default function NewStorePage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState("");
  const createStore = useCreateStore();

  function handleNameChange(value: string) {
    setName(value);
    if (!slug || slug === slugify(name)) setSlug(slugify(value));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !slug.trim()) return;
    try {
      const store = await createStore.mutateAsync({
        name: name.trim(),
        slug: slug.trim().toLowerCase(),
        description: description.trim() || undefined,
        type: type.trim() || undefined,
      });
      router.push(`/dashboard/stores/${store.slug}`);
    } catch (err) {
      toast.error("Failed to create store", (err as Error).message);
    }
  }

  return (
    <div className="space-y-6 px-4 py-6">
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" asChild>
          <Link href={LINKS.DASHBOARD}>
            <ArrowLeft className="size-4" />
          </Link>
        </Button>
        <h1 className="text-xl font-semibold">Create store</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>New store</CardTitle>
          <CardDescription>
            Add a new store to start listing products.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="grid gap-4">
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
            <div className="flex gap-2">
              <Button type="submit" disabled={createStore.isPending}>
                {createStore.isPending ? "Creating..." : "Create store"}
              </Button>
              <Button type="button" variant="outline" asChild>
                <Link href={LINKS.DASHBOARD}>Cancel</Link>
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
