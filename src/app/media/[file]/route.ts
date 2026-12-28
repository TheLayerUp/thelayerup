import { readPhoto } from "@/server/media";

/** Serves photos stored by the admin importer and uploader. Ids never change content, so cache forever. */
export async function GET(_: Request, { params }: RouteContext<"/media/[file]">) {
  const { file } = await params;
  const photo = await readPhoto(`/media/${file}`);
  if (!photo) return new Response("Not found", { status: 404 });
  return new Response(new Uint8Array(photo.data), {
    headers: {
      "Content-Type": photo.contentType,
      "Cache-Control": "public, max-age=31536000, s-maxage=31536000, immutable",
    },
  });
}
