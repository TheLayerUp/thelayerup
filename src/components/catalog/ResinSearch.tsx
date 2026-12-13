"use client";

import { Search } from "lucide-react";
import { useT } from "@/i18n/LanguageProvider";

/** Searches Resin Art only: sends ?q= back to the Resin Art page. */
export default function ResinSearch({ initial }: { initial?: string }) {
  const t = useT();
  return (
    <form action="/resin-art#collection" method="get" role="search" className="relative mx-auto mt-8 mb-5 max-w-xl">
      <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <input
        type="search"
        name="q"
        defaultValue={initial}
        placeholder={t("resin.search")}
        aria-label={t("resin.search")}
        maxLength={80}
        className="h-12 w-full rounded-full border border-border bg-surface pr-24 pl-11 text-sm outline-none focus:border-foreground"
      />
      <button
        type="submit"
        className="absolute top-1/2 right-1.5 h-9 -translate-y-1/2 rounded-full bg-foreground px-4 text-sm font-semibold text-background"
      >
        {t("resin.searchButton")}
      </button>
    </form>
  );
}
