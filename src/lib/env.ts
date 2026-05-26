import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const envFiles = [".env.local", ".env", ".env.txt"];
let cachedFileValues: Record<string, string> | null = null;

export function getServerEnv(name: string) {
  return process.env[name] ?? readEnvFiles()[name] ?? "";
}

function readEnvFiles() {
  if (cachedFileValues) {
    return cachedFileValues;
  }

  cachedFileValues = {};

  for (const file of envFiles) {
    const path = join(process.cwd(), file);
    if (!existsSync(path)) {
      continue;
    }

    const lines = readFileSync(path, "utf8").split(/\r?\n/);
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) {
        continue;
      }

      const separator = trimmed.indexOf("=");
      if (separator <= 0) {
        continue;
      }

      const key = trimmed.slice(0, separator).trim();
      const value = trimmed
        .slice(separator + 1)
        .trim()
        .replace(/^["']|["']$/g, "");

      if (!cachedFileValues[key]) {
        cachedFileValues[key] = value;
      }
    }
  }

  return cachedFileValues;
}
