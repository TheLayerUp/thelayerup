import type { Metadata } from "next";
import { Suspense } from "react";
import { Box, Palette, Truck } from "lucide-react";
import NameDesigner from "@/components/customizer/NameDesigner";
import { getSession } from "@/server/session";
import { specFromParams } from "@/lib/customizer";

export const metadata: Metadata = {
  title: "Design your own name keychain or name stand",
  description:
    "Type a name, pick a font and PLA+ colours, rotate the 3D preview and order. Personalised 3D printed keychains and desk name stands, made in Chennai.",
};

const perks = [
  { icon: Box, text: "Live 3D preview" },
  { icon: Palette, text: "10 PLA+ colours, 5 fonts" },
  { icon: Truck, text: "Printed in 2–4 days" },
];

export default function CustomizePage({ searchParams }: PageProps<"/customize">) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold sm:text-5xl">Design your own</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        Type a name, choose the font and colours, and see exactly what we&apos;ll print before you order.
      </p>
      <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
        {perks.map((p) => (
          <li key={p.text} className="flex items-center gap-2">
            <p.icon className="h-4 w-4 text-primary" /> {p.text}
          </li>
        ))}
      </ul>

      <div className="mt-8">
        <Suspense
          fallback={<div className="aspect-[4/3] animate-pulse rounded-3xl bg-surface-2 lg:w-[calc(100%-452px)]" />}
        >
          <Designer searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
}

async function Designer({ searchParams }: Pick<PageProps<"/customize">, "searchParams">) {
  const [params, session] = await Promise.all([searchParams, getSession()]);
  // The STL download is for the store: open an order's design and print it.
  const canDownload = session?.user?.role === "ADMIN";
  return <NameDesigner initial={specFromParams(params)} canDownload={canDownload} />;
}
