# Usage Notes

This project is still a work-in-progress, but you can imagine the following steps:

1. Run `scripts/collect-notes.sh` after you jot a location idea.
2. Pipe the raw string into a future TypeScript runner that calls `intakeGuard` and stores the entry.
3. Use the ranking helpers to reorder the backlog, then render the narrative via `weaveNarrative` and export to Markdown.

The next milestone is wiring a simple command-line runner that can accept `--raw` input and emit a friendly paragraph summary for the week.
