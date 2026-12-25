const fs = require('fs');
const i = process.env.MAKEFUN_INPUT_DIR || '/input';
const o = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const f = fs.readdirSync(i)[0];
const s = fs.readFileSync(i + '/' + f, 'utf8');
const lines = s ? s.split('\n') : [];
if (s.endsWith('\n')) lines.pop();
fs.mkdirSync(o, { recursive: true });
fs.writeFileSync(
  o + '/' + f.replace(/\.in$/, '.out'),
  lines.map(x => [...x].reverse().join('')).join('\n') + (lines.length ? '\n' : '')
);
