import Link from "next/link";
import { Check, Star } from "lucide-react";
import { getHighlightReviews } from "@/server/queries/catalog";
import { cn } from "@/lib/utils";
import SectionHeading from "./SectionHeading";

// Only real, published customer reviews are shown; the section hides itself until there are some.
export default async function TestimonialsSection() {
  const reviews = await getHighlightReviews(3);
  if (reviews.length === 0) return null;

  return (
    <section className="bg-surface py-20 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 xl:px-16">
        <SectionHeading label="Reviews" title="What customers are saying" />

        <div className={cn("grid gap-12 lg:gap-16", ["", "", "md:grid-cols-2", "md:grid-cols-3"][reviews.length])}>
          {reviews.map((r) => (
            <figure key={r.id} className="flex flex-col">
              <div className="flex gap-1" role="img" aria-label={`${r.rating} out of 5 stars`}>
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star
                    key={s}
                    className={cn("h-4 w-4", s < r.rating ? "fill-primary text-primary" : "text-border")}
                    aria-hidden
                  />
                ))}
              </div>
              <blockquote className="mt-5 flex-1 font-display text-2xl leading-[1.3] text-pretty lg:text-[1.75rem]">
                &ldquo;{r.comment}&rdquo;
              </blockquote>
              <figcaption className="mt-7">
                <span className="font-medium">{r.user.name?.split(" ")[0] ?? "Customer"}</span>
                {r.isVerifiedPurchase && (
                  <span className="ml-3 inline-flex items-center gap-1 text-sm text-muted-foreground">
                    <Check className="h-4 w-4 text-success" strokeWidth={1.8} aria-hidden />
                    Verified buyer
                  </span>
                )}
                <Link
                  href={`/products/${r.product.slug}`}
                  className="block w-fit py-1 text-sm text-muted-foreground underline-offset-4 hover:underline"
                >
                  {r.product.name}
                </Link>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
