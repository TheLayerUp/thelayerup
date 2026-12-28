"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";
import { importProduct, setProductLive } from "@/server/actions/product-import";
import type { ImportResult } from "@/server/services/product-import";
import { splitLinks } from "@/lib/makerworld";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Label } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";

type Row = { link: string; result: ImportResult | null };

const LOST = "The connection dropped. Paste the link again; it won't be added twice.";

export default function MakerWorldImport() {
  const id = useId();
  const [text, setText] = useState("");
  const [rows, setRows] = useState<Row[]>([]);
  const [busy, setBusy] = useState(false);

  async function add(input: string) {
    const links = splitLinks(input);
    if (busy || links.length === 0) return;
    setBusy(true);
    setText("");
    setRows(links.map((link) => ({ link, result: null })));
    for (const link of links) {
      const result = await importProduct(link).catch((): ImportResult => ({ ok: false, message: LOST }));
      setRows((all) => all.map((r) => (r.link === link ? { ...r, result } : r)));
    }
    setBusy(false);
  }

  function replace(link: string, result: ImportResult) {
    setRows((all) => all.map((r) => (r.link === link ? { ...r, result } : r)));
  }

  return (
    <section className="rounded-3xl border border-border bg-surface p-5 sm:p-6">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void add(text);
        }}
      >
        <Label htmlFor={id} className="text-base font-semibold text-foreground">
          Paste a MakerWorld link
        </Label>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
          <Textarea
            id={id}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                void add(text);
              }
            }}
            rows={1}
            inputMode="url"
            autoComplete="off"
            spellCheck={false}
            className="field-sizing-content max-h-48 min-h-11 resize-none py-2.5"
            placeholder="https://makerworld.com/en/models/…"
            aria-describedby={`${id}-hint`}
          />
          <Button type="submit" isLoading={busy} disabled={!text.trim()}>
            {busy ? "Adding" : "Add product"}
          </Button>
        </div>
        <p id={`${id}-hint`} className="mt-2 text-xs text-muted-foreground">
          Photos, description and category are filled in for you. Paste several links to add them together.
        </p>
      </form>

      {rows.length > 0 && (
        <ul className="mt-5 divide-y divide-border border-t border-border" aria-live="polite" aria-busy={busy}>
          {rows.map((r) => (
            <li key={r.link} className="py-4 last:pb-0">
              <ResultRow row={r} onChange={(result) => replace(r.link, result)} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function ResultRow({ row, onChange }: { row: Row; onChange: (r: ImportResult) => void }) {
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);
  const { result } = row;

  if (!result) {
    return (
      <div className="flex items-center gap-4">
        <Skeleton className="h-20 w-20 shrink-0 rounded-xl" />
        <div className="min-w-0 flex-1 space-y-2">
          <Skeleton className="h-4 w-48 max-w-full" />
          <p className="truncate text-xs text-muted-foreground">{row.link}</p>
        </div>
      </div>
    );
  }
  if (!result.ok) {
    return (
      <div className="text-sm">
        <p className="text-destructive">{result.message}</p>
        <p className="mt-1 text-xs break-all text-muted-foreground">{row.link}</p>
      </div>
    );
  }

  const { product: p, existed, notes } = result;

  async function setLive(live: boolean) {
    setSaving(true);
    setFailed(false);
    try {
      const product = await setProductLive({ id: p.id, live, permissionConfirmed: p.needsPermission });
      onChange({ ok: true, existed, notes, product });
    } catch {
      setFailed(true);
    }
    setSaving(false);
  }

  return (
    <div className="flex gap-4">
      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-surface-2">
        {p.image && <Image src={p.image} alt="" fill sizes="80px" className="object-cover" />}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-medium break-words">{p.name}</p>
          <Badge variant={p.isActive ? "success" : "secondary"}>{p.isActive ? "Live" : "Hidden"}</Badge>
        </div>
        <p className="mt-0.5 text-sm text-muted-foreground">
          {existed ? `Already in your products, under ${p.category}` : `Added to ${p.category}`}
        </p>
        {!existed && <p className="mt-2 max-w-prose text-sm whitespace-pre-line">{p.description}</p>}
        {notes.map((n) => (
          <p key={n} className="mt-1 text-sm text-warning">
            {n}
          </p>
        ))}
        {!p.isActive && p.needsPermission && (
          <p className="mt-2 max-w-prose text-sm">
            This model&apos;s licence ({p.license}) doesn&apos;t allow selling prints by default. Publish it only if the
            designer has given you permission, for example through a commercial membership.
          </p>
        )}
        {failed && (
          <p className="mt-2 text-sm text-destructive" role="alert">
            That didn&apos;t save. Try again.
          </p>
        )}
        <div className="mt-3 flex flex-wrap gap-2">
          {p.isActive ? (
            <>
              <Link href={`/products/${p.slug}`} className={buttonVariants({ variant: "outline", size: "sm" })}>
                View in shop
              </Link>
              <Button variant="ghost" size="sm" isLoading={saving} onClick={() => setLive(false)}>
                Hide
              </Button>
            </>
          ) : (
            <Button size="sm" isLoading={saving} onClick={() => setLive(true)}>
              {p.needsPermission ? "I have permission, publish" : "Publish"}
            </Button>
          )}
          <Link href={`/admin/products/${p.id}`} className={buttonVariants({ variant: "outline", size: "sm" })}>
            Edit photos and text
          </Link>
        </div>
      </div>
    </div>
  );
}
