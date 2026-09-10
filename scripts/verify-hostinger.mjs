import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const nextConfigPath = join(root, "next.config.mjs");
const outDir = join(root, "out");
const outIndex = join(outDir, "index.html");
const outNext = join(outDir, "_next");

let hasError = false;

function pass(message) {
  console.log(`OK: ${message}`);
}

function fail(message) {
  hasError = true;
  console.error(`ERROR: ${message}`);
}

if (!existsSync(nextConfigPath)) {
  fail("next.config.mjs is missing.");
} else {
  const nextConfig = readFileSync(nextConfigPath, "utf8");

  if (/output\s*:\s*["']export["']/.test(nextConfig)) {
    pass("next.config.mjs uses static export (output: export).");
  } else {
    fail("next.config.mjs must include output: 'export'.");
  }

  if (/unoptimized\s*:\s*true/.test(nextConfig)) {
    pass("next.config.mjs uses unoptimized images for static hosting.");
  } else {
    fail("next.config.mjs should include images.unoptimized: true for static export.");
  }
}

if (!existsSync(outDir)) {
  fail("out directory is missing. Run npm run build first.");
} else {
  pass("out directory exists.");
}

if (!existsSync(outIndex)) {
  fail("out/index.html is missing.");
} else {
  const size = statSync(outIndex).size;
  if (size > 0) {
    pass("out/index.html exists and is non-empty.");
  } else {
    fail("out/index.html exists but is empty.");
  }
}

if (!existsSync(outNext)) {
  fail("out/_next is missing.");
} else {
  pass("out/_next exists.");
}

if (hasError) {
  console.error("\nHostinger verification failed.");
  process.exit(1);
}

console.log("\nHostinger verification passed.");
