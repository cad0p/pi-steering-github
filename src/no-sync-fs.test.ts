// SPDX-License-Identifier: MIT
// Part of pi-steering-github.

/**
 * Static guard for pi-steering invariant S4 (a rule never blocks pi's main
 * thread): no shipped source file reads the filesystem synchronously.
 * Rules evaluate on pi's main thread, inside the process that also runs the
 * TUI and every in-process subagent; a sync read of a command-supplied path
 * (`--body-file /dev/stdin` is pi's raw-mode terminal, a writer-less FIFO
 * blocks in `open`) froze pi twice on 2026-12-08/09 (#67). Read through
 * `ctx.readFile` (or core's `readRegularFile`) instead.
 */

import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

const SRC = dirname(fileURLToPath(import.meta.url));

/** Every non-test `.ts` under src/. */
function sourceFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...sourceFiles(path));
    else if (entry.name.endsWith(".ts") && !entry.name.endsWith(".test.ts")) {
      out.push(path);
    }
  }
  return out;
}

/** Drop comments so prose about the incident cannot trip the check. */
function stripComments(text: string): string {
  return text
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/(^|[^:])\/\/.*$/gm, "$1");
}

const SYNC_FS =
  /\b(readFileSync|openSync|readSync|readvSync|createReadStream)\b/;

describe("no synchronous filesystem reads in shipped source (S4, #67)", () => {
  it("finds source files to check (non-vacuous)", () => {
    assert.ok(sourceFiles(SRC).length > 5);
  });

  for (const file of sourceFiles(SRC)) {
    it(`${relative(SRC, file)} reads files only through ctx.readFile`, () => {
      const code = stripComments(readFileSync(file, "utf8"));
      const hit = SYNC_FS.exec(code);
      assert.equal(
        hit,
        null,
        `${relative(SRC, file)} uses ${hit?.[1]}: read through ctx.readFile`,
      );
    });
  }
});
