import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { prisma } from "@/server/db";
import { getSession } from "@/server/session";
import { rateLimit } from "@/server/security/rate-limit";
import OrderView from "@/components/orders/OrderView";
import PushToggle from "@/components/account/PushToggle";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/config/site";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = { title: "Order confirmed", robots: { index: false } };

export default function SuccessPage({ searchParams }: PageProps<"/checkout/success">) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Suspense fallback={<Skeleton className="h-96 rounded-3xl" />}>
        <Success searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function Success({ searchParams }: Pick<PageProps<"/checkout/success">, "searchParams">) {
  const { order: orderNumber, email } = await searchParams;
  if (typeof orderNumber !== "string") notFound();
  const user = (await getSession())?.user;

  // Signed in: the order must be theirs. Guest: order number + email, the same
  // proof /track asks for (and rate limited the same way).
  let order = null;
  let guest = false;
  if (user?.id) {
    order = await prisma.order.findFirst({
      where: { orderNumber, userId: user.id },
      include: { items: true, shipping: true },
    });
  }
  if (!order && typeof email === "string" && email && (await rateLimit("track"))) {
    order = await prisma.order.findFirst({
      where: { orderNumber, email: { equals: email, mode: "insensitive" }, status: { not: "PENDING" } },
      include: { items: true, shipping: true },
    });
    guest = Boolean(order);
  }
  if (!order) {
    if (!user?.id) redirect(`/login?callbackUrl=${encodeURIComponent("/account/orders")}`);
    notFound();
  }
  const firstName = (guest ? order.shipName : user?.name)?.split(" ")[0];
  // Only promise an email when one is actually sent (Resend configured; dev writes to the outbox).
  const emailSent = Boolean(process.env.RESEND_API_KEY) || process.env.NODE_ENV !== "production";

  return (
    <>
      <div className="mb-8 text-center">
        <CheckCircle2 className="mx-auto h-14 w-14 text-success" />
        <h1 className="mt-4 text-3xl font-bold sm:text-4xl">Thank you{firstName ? `, ${firstName}` : ""}!</h1>
        <p className="mt-2 text-muted-foreground">
          {order.paymentMethod === "COD"
            ? "Your cash-on-delivery order is placed. We'll message you on WhatsApp to confirm before printing."
            : "Your order is confirmed."}
          {emailSent && (
            <>
              {order.paymentMethod === "COD" ? " Details sent to " : " A confirmation has been sent to "}
              <strong className="text-foreground">{order.email}</strong>.
            </>
          )}
        </p>
        {site.features.push && (
          <div className="mt-4 flex justify-center">
            <PushToggle compact />
          </div>
        )}
      </div>
      {/* A guest link can be forwarded, so it hides the address, as /track does. */}
      <OrderView order={order} showAddress={!guest} />
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {guest ? (
          <Link
            href={`/track?order=${order.orderNumber}&email=${encodeURIComponent(order.email)}`}
            className={buttonVariants({ variant: "outline" })}
          >
            Track this order
          </Link>
        ) : (
          <Link href="/account/orders" className={buttonVariants({ variant: "outline" })}>
            My orders
          </Link>
        )}
        <Link href="/products" className={buttonVariants()}>
          Continue shopping
        </Link>
      </div>
    </>
  );
}
