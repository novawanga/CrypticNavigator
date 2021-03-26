import { AtlasNote } from "../main";

export interface AtlasEntry {
  note: AtlasNote;
  tags: string[];
  importance: number;
}

export function mergeEntry(entry: AtlasEntry): AtlasNote {
  const summary = `${entry.note.summary} (tags: ${entry.tags.join(", ")})`;
  return {
    ...entry.note,
    summary,
  };
}

export function intakeGuard(raw: string): AtlasEntry {
  const [title, summary, importance] = raw.split("::");
  return {
    note: {
      id: `note-${Math.floor(Math.random() * 10000)}`,
      title: title.trim(),
      summary: summary.trim(),
      createdAt: new Date().toISOString(),
    },
    tags: ["personal", "atlas"],
    importance: Number(importance) || 0,
  };
}
