import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

const require = createRequire(import.meta.url);
const ts = require("typescript");

export function resolveTypeScriptSpecifier(specifier, parentURL, exists = existsSync) {
  if (typeof specifier !== "string" || typeof parentURL !== "string") return null;
  if (!specifier.startsWith("./") && !specifier.startsWith("../")) return null;
  if (!parentURL.startsWith("file:")) return null;

  const requestedPath = fileURLToPath(new URL(specifier, parentURL));
  const extension = path.extname(requestedPath);
  const candidates = extension
    ? (extension === ".js"
      ? [requestedPath.slice(0, -3) + ".ts", requestedPath.slice(0, -3) + ".tsx"]
      : [])
    : [
      requestedPath + ".ts",
      requestedPath + ".tsx",
      path.join(requestedPath, "index.ts"),
      path.join(requestedPath, "index.tsx")
    ];

  for (const candidate of candidates) {
    if (exists(candidate)) return pathToFileURL(candidate).href;
  }
  return null;
}

export function transpileTypeScriptSource(source, fileName = "module.ts") {
  const result = ts.transpileModule(source, {
    fileName,
    reportDiagnostics: true,
    compilerOptions: {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.ESNext,
      jsx: ts.JsxEmit.ReactJSX,
      esModuleInterop: true,
      sourceMap: false
    }
  });
  const errors = (result.diagnostics ?? []).filter(item => item.category === ts.DiagnosticCategory.Error);
  if (errors.length > 0) {
    const message = errors.map(item => ts.flattenDiagnosticMessageText(item.messageText, "\n")).join("\n");
    throw new Error("TypeScript transpilation failed for " + fileName + ":\n" + message);
  }
  return result.outputText;
}

export async function resolve(specifier, context, nextResolve) {
  const mapped = resolveTypeScriptSpecifier(specifier, context.parentURL);
  if (mapped) return nextResolve(mapped, context);
  return nextResolve(specifier, context);
}

export async function load(url, context, nextLoad) {
  if (url.startsWith("file:") && url.endsWith(".ts")) {
    const fileName = fileURLToPath(url);
    const source = readFileSync(fileName, "utf8");
    return {
      format: "module",
      shortCircuit: true,
      source: transpileTypeScriptSource(source, fileName)
    };
  }
  return nextLoad(url, context);
}
