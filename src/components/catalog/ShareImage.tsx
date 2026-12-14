"use client";

import { Copy, Link2, Share2 } from "lucide-react";
import toast from "react-hot-toast";
import { useT } from "@/i18n/LanguageProvider";

/** Turn the photo into a PNG, the one image type every browser's clipboard accepts. */
async function toPng(src: string): Promise<Blob> {
  const bitmap = await createImageBitmap(await (await fetch(src)).blob());
  const canvas = document.createElement("canvas");
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0);
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("no image"))), "image/png")
  );
}

const fileName = (src: string) => src.split("/").pop()?.split("?")[0] || "thelayerup.jpg";

/** Share or copy the product photo being shown, so customers can send it on WhatsApp. */
export default function ShareImage({ src, name }: { src: string; name: string }) {
  const t = useT();

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success(t("share.linkCopied"));
    } catch {
      toast.error(t("share.failed"));
    }
  };

  const share = async () => {
    const url = window.location.href;
    try {
      const blob = await (await fetch(src)).blob();
      const file = new File([blob], fileName(src), { type: blob.type || "image/jpeg" });
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], title: name, text: `${name}\n${url}` });
      } else if (navigator.share) {
        await navigator.share({ title: name, text: name, url });
      } else {
        await copyLink();
      }
    } catch (e) {
      // Closing the share sheet is not an error.
      if ((e as Error).name !== "AbortError") await copyLink();
    }
  };

  const copyImage = async () => {
    try {
      // Safari needs the ClipboardItem made straight away, holding a promise of the image.
      await navigator.clipboard.write([new ClipboardItem({ "image/png": toPng(src) })]);
      toast.success(t("share.imageCopied"));
    } catch {
      toast.error(t("share.failed"));
    }
  };

  const btn =
    "flex h-11 min-w-0 items-center justify-center gap-1.5 overflow-hidden rounded-full border border-border px-1.5 text-xs font-semibold transition-colors hover:bg-surface-2 sm:px-3 sm:text-sm";

  return (
    <div className="grid min-w-0 grid-cols-3 gap-2">
      <button type="button" onClick={share} className={btn}>
        <Share2 className="h-4 w-4 shrink-0" />
        <span className="truncate">{t("share.share")}</span>
      </button>
      <button type="button" onClick={copyImage} className={btn}>
        <Copy className="h-4 w-4 shrink-0" />
        <span className="truncate">{t("share.copyImage")}</span>
      </button>
      <button type="button" onClick={copyLink} className={btn}>
        <Link2 className="h-4 w-4 shrink-0" />
        <span className="truncate">{t("share.copyLink")}</span>
      </button>
    </div>
  );
}
