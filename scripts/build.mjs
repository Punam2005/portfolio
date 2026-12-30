import { cpSync, mkdirSync, rmSync } from 'node:fs';

// Render publishes dist. Keep source files for tooling and documentation out of it.
const root = new URL('../', import.meta.url);
const output = new URL('dist/', root);
rmSync(output, { recursive: true, force: true });
mkdirSync(output);

for (const path of ['index.html', 'styles.css', 'app.js', 'assets']) {
  cpSync(new URL(path, root), new URL(path, output), { recursive: true });
}
