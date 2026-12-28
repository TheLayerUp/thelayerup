import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import sharp from "sharp";
import { aiEnabled, writeListing } from "./product-copy";

const listing = {
  name: "Wavy Vase",
  description: "A tall vase with ten soft waves running up its sides.",
  features: ["Ten-wave body"],
  photoOrder: [2, 9, 1],
  categorySlug: "planters",
};

const reply = (content: string | null) => Response.json({ choices: [{ finish_reason: "stop", message: { content } }] });
const good = () => reply(JSON.stringify(listing));

/** Answers each request with the next response, repeating the last. */
function stubAi(...answers: (() => Response)[]) {
  let n = 0;
  const fetch = vi.fn<typeof globalThis.fetch>(async () => answers[Math.min(n++, answers.length - 1)]());
  vi.stubGlobal("fetch", fetch);
  return fetch;
}
const bodyOf = (fetch: ReturnType<typeof stubAi>, call: number) => JSON.parse(String(fetch.mock.calls[call][1]?.body));

async function write() {
  const photo = await sharp({ create: { width: 20, height: 20, channels: 3, background: "red" } })
    .webp()
    .toBuffer();
  return writeListing({
    title: "10-wave vase",
    sourceText: "vase",
    photos: [photo, photo],
    categories: [{ slug: "planters", name: "Planters" }],
  });
}

beforeEach(() => {
  vi.stubEnv("GEMINI_API_KEY", "gemini-key");
  vi.stubEnv("OPENROUTER_API_KEY", "openrouter-key");
  vi.spyOn(console, "error").mockImplementation(() => {});
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("writeListing", () => {
  it("sends the photos and returns the listing, ignoring photo numbers that don't exist", async () => {
    const fetch = stubAi(good);
    expect(await write()).toEqual({ ...listing, photoOrder: [1, 0] });
    expect(fetch).toHaveBeenCalledTimes(1);
    const sent = bodyOf(fetch, 0);
    expect(sent.messages[1].content.filter((b: { type: string }) => b.type === "image_url")).toHaveLength(2);
    expect(sent.response_format.json_schema.schema.properties.categorySlug.enum).toEqual(["planters"]);
  });

  it("moves on to the next free model when one is out of requests or replies with rubbish", async () => {
    const fetch = stubAi(
      () => new Response("quota", { status: 429 }),
      () => reply(JSON.stringify({ ...listing, categorySlug: "made-up" })),
      () => reply("Here you go:\n```json\n" + JSON.stringify(listing) + "\n```")
    );
    expect((await write())?.name).toBe("Wavy Vase");
    expect(fetch.mock.calls.map((c) => new URL(String(c[0])).host)).toEqual([
      "generativelanguage.googleapis.com",
      "generativelanguage.googleapis.com",
      "openrouter.ai",
    ]);
    expect(fetch.mock.calls[2][1]?.headers).toMatchObject({ Authorization: "Bearer openrouter-key" });
  });

  it("only ever asks OpenRouter for free models", async () => {
    vi.stubEnv("GEMINI_API_KEY", "");
    const fetch = stubAi(() => new Response("busy", { status: 503 }));
    await write();
    const models = fetch.mock.calls.map((_, i) => bodyOf(fetch, i).model);
    expect(models.length).toBeGreaterThan(0);
    for (const model of models) expect(model).toMatch(/:free$|^openrouter\/free$/);
  });

  it("returns null instead of failing the import when every model fails or no key is set", async () => {
    stubAi(() => reply(null));
    expect(await write()).toBeNull();
    vi.stubEnv("GEMINI_API_KEY", "");
    vi.stubEnv("OPENROUTER_API_KEY", "");
    expect(aiEnabled()).toBe(false);
    expect(await write()).toBeNull();
  });
});
