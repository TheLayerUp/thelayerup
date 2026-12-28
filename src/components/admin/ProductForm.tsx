"use client";

import { startTransition, useActionState, useRef, useState } from "react";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { saveProduct } from "@/server/actions/admin";
import { rewriteListing } from "@/server/actions/product-import";
import PhotoManager, { toUrls } from "@/components/admin/PhotoManager";
import { site } from "@/config/site";
import type { FormState } from "@/server/actions/public";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export type ProductFormValues = {
  id?: string;
  name: string;
  slug: string;
  description: string;
  nameHi: string;
  descriptionHi: string;
  features: string;
  price: number | "";
  compareAtPrice: number | "";
  stock: number | "";
  material: string;
  color: string;
  dimensions: string;
  weightGrams: number | "";
  categoryId: string;
  imageUrls: string;
  modelUrl: string;
  isActive: boolean;
  isFeatured: boolean;
  /** Set for products imported from MakerWorld. */
  source?: { url: string; creator: string | null; license: string; needsPermission: boolean };
};

export default function ProductForm({
  initial,
  categories,
  canRewrite,
}: {
  initial: ProductFormValues;
  categories: { id: string; name: string }[];
  /** Whether AI writing is set up (GEMINI_API_KEY or OPENROUTER_API_KEY). */
  canRewrite: boolean;
}) {
  const [state, action, pending] = useActionState<FormState, FormData>(saveProduct, {});
  const e = state.errors ?? {};
  const form = useRef<HTMLFormElement>(null);
  const [imageUrls, setImageUrls] = useState(initial.imageUrls);

  return (
    <form
      ref={form}
      action={action}
      onSubmit={(event) => {
        // Submitting by hand keeps what was typed when the server sends back an error;
        // React resets the form after a plain `action`.
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        startTransition(() => action(data));
      }}
      className="space-y-6"
    >
      {initial.id && <input type="hidden" name="id" value={initial.id} />}
      {initial.source && (
        <p className="text-sm text-muted-foreground">
          From{" "}
          <a
            href={initial.source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-primary-strong underline-offset-4 hover:underline"
          >
            MakerWorld
          </a>
          {initial.source.creator && `, designed by ${initial.source.creator}`} ({initial.source.license})
        </p>
      )}

      <section className="grid gap-5 rounded-3xl border border-border bg-surface p-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" name="name" defaultValue={initial.name} required error={e.name} />
        </div>
        <div>
          <Label htmlFor="slug">URL slug</Label>
          <Input id="slug" name="slug" defaultValue={initial.slug} placeholder="auto from name" error={e.slug} />
        </div>
        <div>
          <Label htmlFor="categoryId">Category</Label>
          <Select id="categoryId" name="categoryId" defaultValue={initial.categoryId} required error={e.categoryId}>
            <option value="">Select…</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </Select>
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            name="description"
            defaultValue={initial.description}
            required
            className="min-h-28"
            error={e.description}
          />
        </div>
        <RewritePanel form={form} imageUrls={imageUrls} enabled={canRewrite} />
        <div className="grid gap-4 rounded-2xl border border-dashed border-border p-4 sm:col-span-2">
          <p className="text-xs text-muted-foreground">
            Optional Hindi copy, shown when shoppers switch the store to हिं. Leave blank to show the English text.
          </p>
          <div>
            <Label htmlFor="nameHi">Name (Hindi)</Label>
            <Input id="nameHi" name="nameHi" lang="hi" defaultValue={initial.nameHi} error={e.nameHi} />
          </div>
          <div>
            <Label htmlFor="descriptionHi">Description (Hindi)</Label>
            <Textarea
              id="descriptionHi"
              name="descriptionHi"
              lang="hi"
              defaultValue={initial.descriptionHi}
              className="min-h-24"
              error={e.descriptionHi}
            />
          </div>
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="features">Highlights (one per line)</Label>
          <Textarea id="features" name="features" defaultValue={initial.features} className="min-h-24" />
        </div>
      </section>

      <section className="grid gap-5 rounded-3xl border border-border bg-surface p-6 sm:grid-cols-3">
        <div>
          <Label htmlFor="price">Price (₹)</Label>
          <Input
            id="price"
            name="price"
            type="number"
            min={site.features.pricing ? 1 : 0}
            step={1}
            defaultValue={initial.price}
            required={site.features.pricing}
            error={e.price}
          />
          {!site.features.pricing && (
            <p className="mt-1 text-xs text-muted-foreground">
              Hidden on the storefront — optional for internal reference.
            </p>
          )}
        </div>
        <div>
          <Label htmlFor="compareAtPrice">Compare-at price (₹)</Label>
          <Input
            id="compareAtPrice"
            name="compareAtPrice"
            type="number"
            min={1}
            step={1}
            defaultValue={initial.compareAtPrice}
            error={e.compareAtPrice}
          />
        </div>
        <div>
          <Label htmlFor="stock">Stock</Label>
          <Input
            id="stock"
            name="stock"
            type="number"
            min={0}
            step={1}
            defaultValue={initial.stock}
            required
            error={e.stock}
          />
        </div>
        <div>
          <Label htmlFor="material">Material</Label>
          <Input id="material" name="material" defaultValue={initial.material} placeholder="PLA, PETG, Silk PLA…" />
        </div>
        <div>
          <Label htmlFor="color">Colour</Label>
          <Input id="color" name="color" defaultValue={initial.color} />
        </div>
        <div>
          <Label htmlFor="weightGrams">Weight (g)</Label>
          <Input
            id="weightGrams"
            name="weightGrams"
            type="number"
            min={1}
            defaultValue={initial.weightGrams}
            error={e.weightGrams}
          />
        </div>
        <div className="sm:col-span-3">
          <Label htmlFor="dimensions">Dimensions</Label>
          <Input id="dimensions" name="dimensions" defaultValue={initial.dimensions} placeholder="15 × 15 × 25 cm" />
        </div>
      </section>

      <section className="rounded-3xl border border-border bg-surface p-6">
        <PhotoManager value={imageUrls} onChange={setImageUrls} error={e.imageUrls} />
        <div className="mt-5">
          <Label htmlFor="modelUrl">3D model (optional)</Label>
          <Input
            id="modelUrl"
            name="modelUrl"
            defaultValue={initial.modelUrl}
            placeholder="/models/moon-lamp.glb"
            className="font-mono text-xs"
            error={e.modelUrl}
          />
          <p className="mt-1 text-xs text-muted-foreground">
            A .glb adds an interactive “View in 3D” on the product page. Export from your slicer/CAD as glTF binary;
            keep it under ~3 MB.
          </p>
        </div>
        <div className="mt-5 flex flex-wrap gap-6 text-sm">
          <label className="flex items-center gap-2">
            <input type="checkbox" name="isActive" defaultChecked={initial.isActive} className="accent-primary" /> Live
            on store
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" name="isFeatured" defaultChecked={initial.isFeatured} className="accent-primary" />{" "}
            Featured on homepage
          </label>
        </div>
        {initial.source?.needsPermission && (
          <div className="mt-4 text-sm">
            <label className="flex items-start gap-2">
              <input type="checkbox" name="licenseConfirmed" className="mt-1 accent-primary" />
              <span className="max-w-prose">
                I have the designer&apos;s permission to sell prints of this model. Its licence (
                {initial.source.license}) doesn&apos;t allow that by default, so it can&apos;t go live without this.
              </span>
            </label>
            {e.licenseConfirmed && <p className="mt-1 text-xs text-destructive">{e.licenseConfirmed}</p>}
          </div>
        )}
      </section>

      {state.message && (
        <p className="text-sm text-destructive" role="alert">
          {state.message}
        </p>
      )}
      <div className="flex gap-3">
        <Button type="submit" size="lg" isLoading={pending}>
          {initial.id ? "Save changes" : "Create product"}
        </Button>
        <Link href="/admin/products" className={buttonVariants({ variant: "outline", size: "lg" })}>
          Cancel
        </Link>
      </div>
    </form>
  );
}

/** Fills the name, description and highlights from the photos and whatever text is there. Saved only with the form. */
function RewritePanel({
  form,
  imageUrls,
  enabled,
}: {
  form: React.RefObject<HTMLFormElement | null>;
  imageUrls: string;
  enabled: boolean;
}) {
  const [request, setRequest] = useState("");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null);
  const before = useRef<Record<string, string> | null>(null);

  if (!enabled) {
    return (
      <p className="text-xs text-muted-foreground sm:col-span-2">
        AI can write this for you from the photos. Add a free GEMINI_API_KEY to the site&apos;s settings to turn it on.
      </p>
    );
  }

  const field = (name: string) => form.current?.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement;
  const fill = (values: Record<string, string>) => {
    for (const [name, value] of Object.entries(values)) field(name).value = value;
  };

  async function rewrite() {
    setBusy(true);
    setStatus(null);
    const current = {
      name: field("name").value,
      description: field("description").value,
      features: field("features").value,
    };
    try {
      const r = await rewriteListing({ ...current, request, imageUrls: toUrls(imageUrls).slice(0, 50) });
      if (r.ok) {
        before.current = current;
        fill({ name: r.name, description: r.description, features: r.features.join("\n") });
        setStatus({ ok: true, message: "Rewritten. Check it, then save." });
      } else {
        setStatus(r);
      }
    } catch {
      setStatus({ ok: false, message: "That didn't go through. Try again." });
    }
    setBusy(false);
  }

  return (
    <div className="sm:col-span-2">
      <Label htmlFor="rewriteRequest">Not happy with the text? Tell the AI what to change (optional)</Label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Input
          id="rewriteRequest"
          value={request}
          maxLength={500}
          onChange={(event) => setRequest(event.target.value)}
          onKeyDown={(event) => {
            if (event.key !== "Enter") return;
            event.preventDefault(); // Enter here means rewrite, not save
            if (!busy) void rewrite();
          }}
          placeholder="Shorter, and mention it comes in 3 sizes"
        />
        <Button type="button" variant="outline" isLoading={busy} onClick={rewrite}>
          {!busy && <Sparkles className="h-4 w-4" />} Rewrite
        </Button>
      </div>
      {status && (
        <p className={`mt-2 text-sm ${status.ok ? "text-success" : "text-destructive"}`} role="status">
          {status.message}{" "}
          {status.ok && (
            <button
              type="button"
              className="cursor-pointer font-medium text-foreground underline underline-offset-4"
              onClick={() => {
                if (before.current) fill(before.current);
                setStatus(null);
              }}
            >
              Undo
            </button>
          )}
        </p>
      )}
    </div>
  );
}
