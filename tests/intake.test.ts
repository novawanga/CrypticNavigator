import { intakeGuard } from "../src/data/intake";

test("intakeGuard splits raw string", () => {
  const entry = intakeGuard("Raven balcony::Wind notes::4");
  expect(entry.note.title).toBe("Raven balcony");
  expect(entry.note.summary).toContain("Wind notes");
});
