import { notFound } from "next/navigation";
import { site } from "@/config/site";

// The blog is switched off in site.features until there's a content plan behind it.
export default function BlogLayout({ children }: LayoutProps<"/blog">) {
  if (!site.features.blog) notFound();
  return children;
}
