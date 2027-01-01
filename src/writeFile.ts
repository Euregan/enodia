import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

export const writeFileWithDirs = async (
  filePath: string,
  content: string,
  encoding?: BufferEncoding,
): Promise<void> => {
  await mkdir(path.dirname(filePath), { recursive: true });
  await writeFile(filePath, content, encoding);
};
