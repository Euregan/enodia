import { mkdtemp, readFile, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { afterEach, expect, test } from "vitest";
import { writeFileWithDirs } from "./writeFile.ts";

const tempDirs: string[] = [];

afterEach(async () => {
  await Promise.all(
    tempDirs.splice(0).map((dir) => rm(dir, { recursive: true, force: true })),
  );
});

test("creates missing nested parent directories before writing", async () => {
  const root = await mkdtemp(path.join(os.tmpdir(), "enodia-write-"));
  tempDirs.push(root);

  const target = path.join(root, "generated", "client", "index.ts");
  await writeFileWithDirs(target, "export const ok = true;\n", "utf-8");

  expect(await readFile(target, "utf-8")).toBe("export const ok = true;\n");
});

test("overwrites an existing file when the parent directory already exists", async () => {
  const root = await mkdtemp(path.join(os.tmpdir(), "enodia-write-"));
  tempDirs.push(root);

  const target = path.join(root, "client.ts");
  await writeFileWithDirs(target, "first");
  await writeFileWithDirs(target, "second");

  expect(await readFile(target, "utf-8")).toBe("second");
});
