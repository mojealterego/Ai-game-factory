import { readdir } from "node:fs/promises";
import { register } from "node:module";
import path from "node:path";
import { pathToFileURL } from "node:url";

register("./typescript-test-loader.mjs", import.meta.url);

const repositoryRoot = path.resolve(import.meta.dirname, "..");
const sourceRoot = path.join(repositoryRoot, "packages", "factory-core", "src");

async function collectTestFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...await collectTestFiles(fullPath));
    } else if (entry.isFile() && entry.name.endsWith(".test.ts")) {
      files.push(fullPath);
    }
  }
  return files;
}

const testFiles = await collectTestFiles(sourceRoot);
if (testFiles.length === 0) {
  throw new Error("No Factory Core TypeScript test files were discovered.");
}

const failures = [];
for (const testFile of testFiles) {
  const relativePath = path.relative(repositoryRoot, testFile).split(path.sep).join("/");
  try {
    await import(pathToFileURL(testFile).href);
    console.log("PASS " + relativePath);
  } catch (error) {
    failures.push({ file: relativePath, error });
    console.error("FAIL " + relativePath);
    console.error(error);
  }
  await new Promise(resolve => setImmediate(resolve));
}

console.log(
  "Factory Core TypeScript test modules: " + (testFiles.length - failures.length) +
  "/" + testFiles.length + " passed."
);
if (failures.length > 0) {
  process.exitCode = 1;
}
