/*
 * Atlas Whisperer entry point placeholder.
 * Each new module will expand the data intake story over time.
 */

export interface AtlasNote {
  id: string;
  title: string;
  summary: string;
  createdAt: string;
}

export function describeNote(note: AtlasNote): string {
  return `${note.title}: ${note.summary} (${note.createdAt})`;
}
