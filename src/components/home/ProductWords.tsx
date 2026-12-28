const words = [
  "Lamps",
  "Planters",
  "Desk gear",
  "Keychains",
  "Wall art",
  "Gifts",
  "Custom prints",
  "Prototypes",
  "PLA · PETG · Silk PLA",
];

/** What we make, as one quiet line between two rules. */
export default function ProductWords() {
  return (
    <ul className="flex flex-wrap gap-x-7 gap-y-2 border-y border-border py-6 font-display text-lg lg:text-xl xl:justify-between">
      {words.map((word) => (
        <li key={word}>{word}</li>
      ))}
    </ul>
  );
}
