"use client";

import { T, useT } from "@/i18n/LanguageProvider";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";
import { Search, X } from "lucide-react";
import { Select } from "@/components/ui/select";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";

export default function CatalogFilters() {
  const t = useT();
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [pending, startTransition] = useTransition();
  const q = params.get("q") ?? "";

  function update(changes: Record<string, string | null>) {
    const next = new URLSearchParams(params.toString());
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    const qs = next.toString();
    startTransition(() => router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false }));
  }

  const hasFilters = [...params.keys()].length > 0;

  return (
    <div className={cn("mt-8 mb-10 transition-opacity", pending && "opacity-60")}>
      <div className="flex flex-col gap-3 sm:flex-row">
        <form
          className="relative flex-1"
          onSubmit={(event) => {
            event.preventDefault();
            update({ q: new FormData(event.currentTarget).get("q")?.toString().trim() || null });
          }}
        >
          <Search className="absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            key={q}
            name="q"
            defaultValue={q}
            placeholder={t("shop.search")}
            aria-label="Search products"
            className="h-12 w-full rounded-2xl border border-border bg-surface pr-4 pl-11 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/25"
          />
        </form>
        <div className="flex sm:w-48">
          <Select
            aria-label="Sort by"
            value={params.get("sort") ?? "featured"}
            onChange={(event) => update({ sort: event.target.value === "featured" ? null : event.target.value })}
            className="h-12 sm:w-48"
          >
            <option value="featured">{t("shop.featured")}</option>
            <option value="newest">{t("shop.newest")}</option>
            {site.features.pricing && (
              <>
                <option value="price-asc">{t("shop.priceAsc")}</option>
                <option value="price-desc">{t("shop.priceDesc")}</option>
              </>
            )}
          </Select>
        </div>
      </div>

      {hasFilters && (
        <button
          onClick={() => startTransition(() => router.replace(pathname, { scroll: false }))}
          className="mt-3 inline-flex min-h-11 items-center gap-1 px-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <X className="h-3.5 w-3.5" /> <T k="shop.clearSearchFilters" />
        </button>
      )}
    </div>
  );
}
