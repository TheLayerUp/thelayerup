import { describe, expect, it } from "vitest";
import {
  customKey,
  customPrice,
  customSpecSchema,
  describeCustom,
  designerUrl,
  specFromParams,
  type CustomSpec,
} from "./customizer";

const keychain: CustomSpec = {
  design: "keychain",
  size: "S",
  text: "Priya",
  font: "pacifico",
  textColor: "white",
  baseColor: "pink",
};

describe("customSpecSchema", () => {
  it("accepts a valid design and tidies spaces", () => {
    const r = customSpecSchema.safeParse({ ...keychain, text: "  Anu   & Ravi " });
    expect(r.success && r.data.text).toBe("Anu & Ravi");
  });

  it("rejects unknown sizes, colours and fonts", () => {
    expect(customSpecSchema.safeParse({ ...keychain, size: "L" }).success).toBe(false);
    expect(customSpecSchema.safeParse({ ...keychain, textColor: "neon" }).success).toBe(false);
    expect(customSpecSchema.safeParse({ ...keychain, font: "comic" }).success).toBe(false);
  });

  it("rejects text that is too long or has characters the fonts can't draw", () => {
    expect(customSpecSchema.safeParse({ ...keychain, text: "Abcdefghijklm" }).success).toBe(false);
    expect(customSpecSchema.safeParse({ ...keychain, text: "பிரியா" }).success).toBe(false);
    expect(customSpecSchema.safeParse({ ...keychain, text: "<b>" }).success).toBe(false);
  });

  it("requires capitals on stands, so no letter has a floating piece", () => {
    const stand = { ...keychain, design: "stand", size: "M" };
    expect(customSpecSchema.safeParse({ ...stand, text: "Priya" }).success).toBe(false);
    expect(customSpecSchema.safeParse({ ...stand, text: "PRIYA!" }).success).toBe(false);
    expect(customSpecSchema.safeParse({ ...stand, text: "PRIYA" }).success).toBe(true);
  });
});

describe("pricing and labels", () => {
  it("prices from the size", () => {
    expect(customPrice(keychain)).toBe(149);
    expect(customPrice({ ...keychain, size: "M" })).toBe(199);
  });

  it("describes everything the printer needs", () => {
    expect(describeCustom(keychain)).toBe("Name keychain (Regular) · “Priya” · Pacifico · White letters on Pink");
    expect(describeCustom({ ...keychain, baseColor: "white" })).toContain("· White");
  });

  it("gives the same design the same cart key", () => {
    expect(customKey(keychain)).toBe(customKey({ ...keychain }));
    expect(customKey(keychain)).not.toBe(customKey({ ...keychain, text: "Priyа" }));
  });
});

describe("designer URL", () => {
  it("round-trips a design", () => {
    const url = new URL(designerUrl(keychain), "https://example.com");
    expect(specFromParams(Object.fromEntries(url.searchParams))).toEqual(keychain);
  });

  it("falls back to defaults for bad input", () => {
    const spec = specFromParams({ design: "stand", size: "XXL", text: "a<script>", font: "x" });
    expect(spec).toMatchObject({ design: "stand", size: "S", text: "PRIYA", font: "pacifico" });
    expect(specFromParams({ design: "stand", text: "anu" }).text).toBe("ANU");
  });
});
