// Escribe www/files.json: la lista que el service worker guarda para usar la app sin internet.
import { readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
const root = new URL('../www/', import.meta.url).pathname;
const skip = new Set(['sw.js', 'files.json']);
const walk = d => readdirSync(d).flatMap(f => statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]);
const files = ['./', ...walk(root).map(f => relative(root, f)).filter(f => !skip.has(f) && !f.startsWith('.')).sort()];
writeFileSync(join(root, 'files.json'), JSON.stringify(files, null, 1) + '\n');
console.log(`files.json: ${files.length} archivos`);
