import { existsSync, mkdirSync, readdirSync, rmSync, statSync, copyFileSync } from "node:fs";
import { dirname, join } from "node:path";

const root = process.cwd();
const sourceDir = join(root, "out");
const targetDir = join(root, "hostinger-package");

function copyRecursive(source, target) {
  const sourceStat = statSync(source);

  if (sourceStat.isDirectory()) {
    mkdirSync(target, { recursive: true });
    for (const entry of readdirSync(source)) {
      copyRecursive(join(source, entry), join(target, entry));
    }
    return;
  }

  mkdirSync(dirname(target), { recursive: true });
  copyFileSync(source, target);
}

if (!existsSync(sourceDir)) {
  console.error("ERROR: out directory is missing. Run npm run build first.");
  process.exit(1);
}

rmSync(targetDir, { recursive: true, force: true });
mkdirSync(targetDir, { recursive: true });
copyRecursive(sourceDir, targetDir);

console.log("Created hostinger-package from out.");
console.log("Upload all files inside hostinger-package to Hostinger public_html.");
