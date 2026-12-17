import { cpSync } from 'node:fs';
import { basename } from 'node:path';

// The API reads the Swagger files from disk, so they travel next to the bundled code.
const [source, target] = process.argv.slice(2);

cpSync(source, target, {
  recursive: true,
  filter: (path) => !/\.(map|txt|md)$|es-bundle/.test(basename(path)),
});
