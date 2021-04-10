import { AtlasEntry } from "../data/intake";
import { rankEntries } from "../score";

export function weaveNarrative(entries: AtlasEntry[]): string {
  const ranked = rankEntries(entries);
  const clips = ranked.map((entry) => `${entry.note.title} (${entry.tags.join(",")})`);
  return clips.join(" → ");
}
