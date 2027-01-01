// Prepares the Expo web export for static hosting.
// Expo puts bundled fonts and images under dist/assets/node_modules/.
// Some static hosts reject a "node_modules" directory, so move it to
// dist/assets/vendor/ and update the asset paths in the exported files.
import { existsSync, readdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const distDir = resolve(process.cwd(), 'dist');
const sourceDir = join(distDir, 'assets', 'node_modules');
const targetDir = join(distDir, 'assets', 'vendor');

if (!existsSync(distDir)) {
  console.error('dist/ not found. Run "npx expo export --platform web" first.');
  process.exit(1);
}

if (existsSync(sourceDir)) {
  rmSync(targetDir, { recursive: true, force: true });
  renameSync(sourceDir, targetDir);
}

const textExtensions = new Set(['.js', '.html', '.json', '.css', '.txt', '.webmanifest']);

function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const fullPath = join(dir, entry);

    if (statSync(fullPath).isDirectory()) {
      walk(fullPath);
      continue;
    }

    const dot = entry.lastIndexOf('.');
    const extension = dot === -1 ? '' : entry.slice(dot);

    if (!textExtensions.has(extension)) {
      continue;
    }

    const content = readFileSync(fullPath, 'utf8');
    const updated = content.replaceAll('assets/node_modules/', 'assets/vendor/');

    if (updated !== content) {
      writeFileSync(fullPath, updated);
    }
  }
}

walk(distDir);

console.log('Web export prepared: assets/node_modules moved to assets/vendor.');
