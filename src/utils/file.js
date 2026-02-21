import fs from "fs/promises";
import path from "path";

export async function ensureFile(filePath) {
  const dir = path.dirname(filePath);
  await fs.mkdir(dir, { recursive: true });
  try {
    await fs.access(filePath);
  } catch {
    await fs.writeFile(filePath, "[]", "utf-8");
  }
}

export async function readJson(filePath) {
  await ensureFile(filePath);
  const content = await fs.readFile(filePath, "utf-8");
  return JSON.parse(content || "[]");
}

export async function writeJson(filePath, data) {
  await ensureFile(filePath);
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf-8");
}
