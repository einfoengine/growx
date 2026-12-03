/** Icon tiles cycle through the three HighLevel logo colours, outlined in ink
 *  like the hero art. Pick with `accentTile(i)` for the i-th item. */
const TILES = [
  "bg-brand text-white",
  "bg-ghl-yellow text-[#03101d]",
  "bg-ghl-green text-[#03101d]",
] as const;

export function accentTile(i: number): string {
  return `${TILES[i % TILES.length]} border-2 border-[#03101d]`;
}
