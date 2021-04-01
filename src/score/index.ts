import { AtlasEntry } from "../data/intake";

export function scoreEntry(entry: AtlasEntry): number {
  const tagBonus = entry.tags.length * 0.5;
  return entry.importance + tagBonus;
}

export function rankEntries(entries: AtlasEntry[]): AtlasEntry[] {
  return [...entries].sort((a, b) => scoreEntry(b) - scoreEntry(a));
}
