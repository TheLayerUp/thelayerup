// Name designer (/customize): what shoppers can personalise and what it costs.
// Shared by the browser (preview, cart) and the server (checkout re-prices from here,
// never from the browser). ⚠️ Prices and weights are starting values; tune them to
// your real print times and filament costs.

export const customizerDesigns = [
  {
    id: "keychain",
    name: "Name keychain",
    blurb: "Raised letters on a backing that follows the name, with a ring for your keys.",
    maxChars: 12,
    sizes: [
      { id: "S", label: "Regular", letterMm: 12, maxWidthMm: 70, price: 149, weightGrams: 8 },
      { id: "M", label: "Large", letterMm: 16, maxWidthMm: 90, price: 199, weightGrams: 12 },
    ],
  },
  {
    id: "stand",
    name: "Desk name stand",
    blurb: "Your name standing tall on a solid base. For desks, shelves and gifting.",
    maxChars: 14,
    sizes: [
      { id: "S", label: "Small", letterMm: 22, maxWidthMm: 120, price: 349, weightGrams: 35 },
      { id: "M", label: "Medium", letterMm: 30, maxWidthMm: 160, price: 449, weightGrams: 55 },
      { id: "L", label: "Large", letterMm: 40, maxWidthMm: 220, price: 599, weightGrams: 85 },
    ],
  },
] as const;

// Fonts live in public/fonts/customizer (OFL / Apache licensed, licences alongside).
// Chosen for printability: thick strokes, letters that hold together at 12 mm.
export const customizerFonts = [
  { id: "pacifico", name: "Pacifico", file: "Pacifico-Regular.ttf" },
  { id: "lobster", name: "Lobster", file: "Lobster-Regular.ttf" },
  { id: "titan", name: "Titan One", file: "TitanOne-Regular.ttf" },
  { id: "luckiest", name: "Luckiest Guy", file: "LuckiestGuy-Regular.ttf" },
  { id: "righteous", name: "Righteous", file: "Righteous-Regular.ttf" },
] as const;

// PLA+ colours you keep in stock. ⚠️ Remove any you run out of.
export const customizerColors = [
  { id: "white", name: "White", hex: "#f4f4f2" },
  { id: "black", name: "Black", hex: "#1f1f22" },
  { id: "red", name: "Red", hex: "#d62f2f" },
  { id: "pink", name: "Pink", hex: "#f28bb5" },
  { id: "orange", name: "Orange", hex: "#f2832b" },
  { id: "yellow", name: "Yellow", hex: "#f5cf2e" },
  { id: "green", name: "Green", hex: "#3fae55" },
  { id: "blue", name: "Blue", hex: "#2f6fd6" },
  { id: "purple", name: "Purple", hex: "#8a4fd0" },
  { id: "gold", name: "Silk gold", hex: "#c9a23f" },
] as const;

export type CustomizerDesign = (typeof customizerDesigns)[number];
export type CustomizerDesignId = CustomizerDesign["id"];
export type CustomizerFontId = (typeof customizerFonts)[number]["id"];
export type CustomizerColorId = (typeof customizerColors)[number]["id"];

/** Letters, digits, spaces and a few safe symbols: everything the fonts above can draw. */
export const CUSTOM_TEXT_PATTERN = /^[A-Za-z0-9 &'!.-]+$/;

export const fontUrl = (id: CustomizerFontId) => `/fonts/customizer/${customizerFonts.find((f) => f.id === id)!.file}`;
