import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const read = name => readFileSync(new URL('./src/' + name, import.meta.url), 'utf8')
  .replace(/\r\n/g, '\n')
  .trim()
  .replace(/^<\?xml[^>]+>\s*/, '');
const pieces = {
  css: ['kai.css', 'kai-more.css', 'motion.css'].map(read).join('\n'),
  js: ['kai.js', 'motion.js'].map(read).join('\n'),
  calendar: read('calendar.svg'),
  earth: read('earth.svg'),
  monogram: read('monogram.svg'),
};
let html = read('kai.html');
for (const [slot, value] of Object.entries(pieces)) {
  const placeholder = '{{' + slot + '}}';
  if (!html.includes(placeholder)) throw new Error('Missing template slot ' + slot);
  html = html.replace(placeholder, () => value);
}
if (/\{\{\w+\}\}/.test(html)) throw new Error('Unresolved template slot');
const target = fileURLToPath(new URL('./index.html', import.meta.url));
if (process.argv.includes('--check')) {
  if (readFileSync(target, 'utf8') !== html) {
    throw new Error('The source has changed. Run node build.mjs before committing.');
  }
  console.log('index.html matches the source.');
} else {
  writeFileSync(target, html);
  console.log('Built index.html');
}
