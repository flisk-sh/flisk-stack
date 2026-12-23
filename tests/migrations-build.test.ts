import { expect, test } from "bun:test";
import { existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

// The migrator's `start` runs dist/seeders/run.js. CI only typechecks, so a
// compiler upgrade that moves or refuses the output would pass it unnoticed.
test("the migrator builds its seeder where start runs it", () => {
  const dir = join(import.meta.dir, "../services/app/migrations");
  const out = mkdtempSync(join(tmpdir(), "migrations-build-"));
  try {
    const run = Bun.spawnSync(["bun", "run", "build", "--noCheck", "--outDir", out], { cwd: dir });
    expect(run.exitCode).toBe(0);
    expect(existsSync(join(out, "seeders/run.js"))).toBe(true);
  } finally {
    rmSync(out, { recursive: true, force: true });
  }
});
