// Release Notes From Real Life — entry program (program/v1, Node 22, stdlib only).
//
// Design: the entry is a single fixed changelog line. The program holds that
// line as one constant, resolves the output directory from MAKEFUN_OUTPUT_DIR
// when the harness sets it (falling back to /output), creates the directory,
// and writes exactly the line to entry.txt with no trailing newline, so the
// file holds 152 characters of UTF-8 text — inside the 1..160 gate.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "v1.2.3 \u2014 Smoke detector low-battery chirp (BUG-0317): chirps every 43 seconds from 3:17 a.m. Fix: removed the battery. Fire safety is now a known issue.";

function resolveOutDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

const outDir = resolveOutDir();
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
