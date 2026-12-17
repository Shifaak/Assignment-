import fs from "node:fs";
import path from "node:path";

/**
 * Mock-only persistence: keeps the in-memory store in `.data/<name>.json` so a dev-server
 * restart doesn't wipe users while their session cookies are still valid.
 * Replace the repositories that use this with real database calls in production.
 */
const DATA_DIR = path.join(process.cwd(), ".data");

const replacer = (_: string, value: unknown) =>
  value instanceof Map ? { __map: [...value] } : value;
const reviver = (_: string, value: unknown) =>
  value && typeof value === "object" && "__map" in value
    ? new Map((value as { __map: [unknown, unknown][] }).__map)
    : value;

export function persistedStore<T>(name: string, seed: () => T) {
  const file = path.join(DATA_DIR, `${name}.json`);
  const cache = globalThis as unknown as Record<string, T | undefined>;
  const key = `__store_${name}`;

  if (!cache[key]) {
    try {
      cache[key] = JSON.parse(fs.readFileSync(file, "utf8"), reviver) as T;
    } catch {
      cache[key] = seed();
    }
  }
  const data = cache[key] as T;

  const save = () => {
    try {
      fs.mkdirSync(DATA_DIR, { recursive: true });
      fs.writeFileSync(file, JSON.stringify(data, replacer));
    } catch {
      // Read-only file systems (e.g. serverless) keep working from memory.
    }
  };

  return { data, save };
}

/** Wraps a repository so every call persists the store afterwards. */
export function withAutoSave<T extends object>(repo: T, save: () => void): T {
  const wrapped = {} as T;
  for (const [key, value] of Object.entries(repo)) {
    (wrapped as Record<string, unknown>)[key] =
      typeof value === "function"
        ? (...args: unknown[]) => {
            const result = value(...args);
            save();
            return result;
          }
        : value;
  }
  return wrapped;
}
