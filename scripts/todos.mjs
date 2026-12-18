// Lists the copy still marked TODO in src/data/content.ts.
//   npm run todos
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const file = resolve(fileURLToPath(import.meta.url), '../../src/data/content.ts');
const lines = (await readFile(file, 'utf8')).split('\n');
const hits = lines
  .map((text, i) => ({ line: i + 1, text: text.trim() }))
  .filter(({ text }) => /\bTODO\b/.test(text) && !text.includes('startsWith(\'TODO\')') && !text.includes('"TODO"'));

for (const h of hits) console.log(`src/data/content.ts:${h.line}  ${h.text}`);
console.log(`\n${hits.length} TODO line(s).`);
