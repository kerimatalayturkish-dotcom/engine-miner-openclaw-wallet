import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");

async function bundle(entryPoint, outfile) {
  await build({
    entryPoints: [path.join(rootDir, entryPoint)],
    bundle: true,
    platform: "node",
    format: "esm",
    outfile: path.join(rootDir, outfile),
    logLevel: "info"
  });
}

async function main() {
  await fs.mkdir(distDir, { recursive: true });
  await bundle("index.js", "dist/index.js");
  await bundle("admin.js", "dist/admin.js");
  await fs.copyFile(
    path.join(rootDir, "node_modules", "tiny-secp256k1", "lib", "secp256k1.wasm"),
    path.join(distDir, "secp256k1.wasm")
  );
}

main().catch((error) => {
  console.error(error instanceof Error ? error.stack || error.message : String(error));
  process.exit(1);
});