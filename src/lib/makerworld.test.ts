import { afterEach, describe, expect, it, vi } from "vitest";
import {
  allowsSelling,
  cleanCopy,
  cleanName,
  guessCategory,
  licenseLabel,
  parseModelId,
  productSlug,
  requiresCredit,
  splitLinks,
} from "./makerworld";
import { fetchModel, toModel } from "@/server/makerworld";

describe("links", () => {
  it("reads the model id from the link shapes MakerWorld uses", () => {
    expect(parseModelId("https://makerworld.com/en/models/3010296-daisy-keychain#profileId-1")).toBe("3010296");
    expect(parseModelId(" https://www.makerworld.com/models/772402?from=search ")).toBe("772402");
    expect(parseModelId("https://makerworld.com/zh-CN/models/5")).toBe("5");
  });

  it("refuses anything else", () => {
    expect(parseModelId("https://makerworld.com/en/collections/37508585-printed")).toBeNull();
    expect(parseModelId("https://evil.example.com/makerworld.com/en/models/1")).toBeNull();
    expect(parseModelId("https://makerworld.com.evil.example/en/models/1")).toBeNull();
  });

  it("splits pasted text and drops the same model pasted twice", () => {
    expect(
      splitLinks("https://makerworld.com/en/models/1-a\nmakerworld.com/en/models/2, https://makerworld.com/models/1")
    ).toEqual(["https://makerworld.com/en/models/1-a", "https://makerworld.com/en/models/2"]);
  });
});

describe("licences", () => {
  it("allows only licences that permit selling prints", () => {
    for (const l of ["BY", "BY-SA", "BY-ND", "CC BY", "CC0"]) expect(allowsSelling(l), l).toBe(true);
    for (const l of [
      "BY-NC",
      "BY-NC-SA",
      "BY-NC-ND",
      "Standard Digital File License",
      "MakerWorld Exclusive License",
      "Not stated",
      null,
    ])
      expect(allowsSelling(l), String(l)).toBe(false);
  });

  it("asks for a credit on CC BY licences only", () => {
    expect(requiresCredit("BY-SA")).toBe(true);
    expect(requiresCredit("CC0")).toBe(false);
    expect(licenseLabel("BY-ND")).toBe("CC BY-ND");
    expect(licenseLabel("Standard Digital File License")).toBe("Standard Digital File License");
  });
});

describe("copy", () => {
  it("strips printing jargon from names", () => {
    expect(cleanName("Daisy Keychain | No AMS | No Supports")).toBe("Daisy Keychain");
    expect(cleanName("Mini Shark 🦈 (print in place)")).toBe("Mini Shark");
    expect(cleanName("Wall Art Goku ")).toBe("Wall Art Goku");
  });

  it("keeps what shoppers care about and drops maker talk", () => {
    const c = cleanCopy({
      title: "Goku Wall Art",
      summaryHtml:
        "<boostme><boosttitle>Boost Me</boosttitle></boostme><h2>About</h2><p>Bring the spirit of anime into your space with this striking silhouette &amp; stand. Please rate my print profile.</p><ul><li>🌼 Clean, stylised silhouette</li><li>No supports required</li></ul>",
    });
    expect(c).toEqual({
      name: "Goku Wall Art",
      description: "Bring the spirit of anime into your space with this striking silhouette & stand.",
      features: ["Clean, stylised silhouette"],
      thin: false,
    });
  });

  it("drops printing instructions and licence terms found in real listings", () => {
    const { description, features } = cleanCopy({
      title: "Temple Frame",
      summaryHtml:
        "<p>Bring the beauty of a temple gopuram into your home with this beautifully crafted frame. The model is carefully optimized for FDM 3D printing. Only do this if you know what you're doing.</p><ul><li>Claim this design as your own</li><li>Share the digital files publicly or privately</li><li>Perimeters: 2</li><li>Optimized for easy 3D printing</li><li>Highly detailed gopuram frame</li></ul>",
    });
    expect(description).toBe(
      "Bring the beauty of a temple gopuram into your home with this beautifully crafted frame."
    );
    expect(features).toEqual(["Highly detailed gopuram frame"]);
  });

  it("uses a plain stand-in when the source text is unusable or not English", () => {
    const summaryHtml =
      "<p>Da mein großer Sohn selbst ein großer Fan der Serie ist, habe ich Untersetzer entworfen.</p>";
    const c = cleanCopy({ title: "Coaster Set", summaryHtml });
    expect(c.thin).toBe(true);
    expect(c.description).toMatch(/^Coaster Set, 3D printed to order/);
  });
});

describe("category and slug", () => {
  const all = ["lamps", "planters", "desk-tech", "keychains", "wall-art", "gifts", "figures", "masks"];
  const guess = (title: string, tags: string[] = [], available = all) =>
    guessCategory({ title, tags, categories: [] }, available);

  it("prefers the title over tags", () => {
    expect(guess("Fast & Light Minimalist Vertical Laptop Stand")).toBe("desk-tech");
    expect(guess("Wall Art Goku", ["stand", "desktop"])).toBe("wall-art");
    expect(guess("10-wave round wavy vase")).toBe("planters");
    expect(guess("Batarang", ["cosplay"])).toBe("masks");
  });

  it("falls back to a category the shop has", () => {
    expect(guess("Mystery thing")).toBe("gifts");
    expect(guess("Dragon figure", [], ["lamps", "gifts"])).toBe("gifts");
  });

  it("makes clean slugs, even for names with no Latin letters", () => {
    expect(productSlug("Café – Lamp & Shade!", "9")).toBe("cafe-lamp-shade");
    expect(productSlug("蝙蝠镖", "772402")).toBe("print-772402");
  });
});

describe("toModel", () => {
  it("prefers translations and the default print profile, and ignores photos from other hosts", () => {
    const m = toModel({
      id: 7,
      title: "开箱刀",
      titleTranslated: "Box Cutter",
      slug: "box-cutter",
      coverUrl: "https://makerworld.bblmw.com/a.jpg",
      license: "BY",
      defaultInstanceId: 2,
      designExtension: {
        design_pictures: [{ url: "https://makerworld.bblmw.com/a.jpg" }, { url: "http://169.254.169.254/x" }],
      },
      instances: [
        { id: 1, weight: 99 },
        {
          id: 2,
          weight: 17,
          extention: { modelInfo: { plates: [{ filaments: [{ type: "PLA" }, { type: "PLA" }] }] } },
        },
      ],
    });
    expect(m).toMatchObject({
      title: "Box Cutter",
      url: "https://makerworld.com/en/models/7-box-cutter",
      photoUrls: ["https://makerworld.bblmw.com/a.jpg"],
      weightGrams: 17,
      material: "PLA",
    });
  });

  it("explains an empty or private model", () => {
    expect(() => toModel({ id: 0, title: "" })).toThrow(/private, removed/);
  });
});

describe("fetchModel", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("retries a dropped connection once, then explains the problem", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const fetch = vi.fn<typeof globalThis.fetch>();
    vi.stubGlobal("fetch", fetch);

    fetch
      .mockRejectedValueOnce(new TypeError("fetch failed"))
      .mockResolvedValueOnce(Response.json({ id: 7, title: "Lamp" }));
    expect((await fetchModel("7")).title).toBe("Lamp");

    fetch.mockRejectedValue(new TypeError("fetch failed"));
    await expect(fetchModel("7")).rejects.toThrow(/Couldn't reach MakerWorld/);
    expect(fetch).toHaveBeenCalledTimes(4);
  });
});
