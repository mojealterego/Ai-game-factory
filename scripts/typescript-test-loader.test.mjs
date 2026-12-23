import test from "node:test";
import assert from "node:assert/strict";
import {
  resolveTypeScriptSpecifier,
  transpileTypeScriptSource
} from "./typescript-test-loader.mjs";

const parent = new URL("../packages/factory-core/src/entry.test.ts", import.meta.url).href;

test("resolves an extensionless relative TypeScript module", () => {
  const resolved = resolveTypeScriptSpecifier("./module", parent, candidate => candidate.endsWith("module.ts"));
  assert.ok(resolved?.endsWith("/packages/factory-core/src/module.ts"));
});

test("resolves directory index TypeScript modules", () => {
  const resolved = resolveTypeScriptSpecifier("./nested", parent, candidate => candidate.endsWith("/nested/index.ts"));
  assert.ok(resolved?.endsWith("/packages/factory-core/src/nested/index.ts"));
});

test("does not rewrite bare package specifiers", () => {
  assert.equal(resolveTypeScriptSpecifier("typescript", parent, () => true), null);
});

test("transpiles TypeScript types to executable ESM", () => {
  const output = transpileTypeScriptSource(
    "export const sum = (a: number, b: number): number => a + b;\n",
    "fixture.ts"
  );
  assert.match(output, /export const sum/);
  assert.doesNotMatch(output, /: number/);
});

test("rejects invalid TypeScript syntax", () => {
  assert.throws(
    () => transpileTypeScriptSource("export const = ;", "invalid.ts"),
    /transpilation failed/i
  );
});
