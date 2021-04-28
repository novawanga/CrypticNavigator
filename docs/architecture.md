# Architecture Notes

Atlas Whisperer currently splits responsibilities into three lanes:

1. *Intake* collects raw journal strings and annotates metadata in `src/data/intake.ts`.
2. *Scoring* applies lightweight heuristics in `src/score/index.ts` so entries can be prioritized.
3. *Narrative* glues ranked entries back into a story in `src/pipeline/story.ts`.

Future work will add persistence layers (a thin CSV or SQLite export) and a templating step that emits explanatory Markdown or CLI-friendly text.
