import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const file = readdirSync('/input')[0];
const rows = JSON.parse(readFileSync('/input/' + file, 'utf8'));
const colIndex = Object.create(null);
const colNames = [];
const flatRows = [];

function quoteField(s) {
  if (s.indexOf(',') < 0 && s.indexOf('"') < 0 && s.indexOf('\n') < 0 && s.indexOf('\r') < 0) return s;
  return s.indexOf('"') < 0 ? '"' + s + '"' : '"' + s.replace(/"/g, '""') + '"';
}

function walk(obj, prefix, out) {
  for (const key in obj) {
    const v = obj[key];
    const name = prefix === '' ? key : prefix + '.' + key;
    if (v !== null && typeof v === 'object' && !Array.isArray(v)) {
      walk(v, name, out);
      continue;
    }
    let idx = colIndex[name];
    if (idx === undefined) {
      idx = colNames.length;
      colIndex[name] = idx;
      colNames.push(name);
    }
    let cell;
    if (v === null) cell = '';
    else if (typeof v === 'string') cell = quoteField(v);
    else if (typeof v === 'object') cell = quoteField(JSON.stringify(v));
    else cell = String(v);
    out.push(idx, cell);
  }
}

for (let i = 0; i < rows.length; i++) {
  const out = [];
  walk(rows[i], '', out);
  flatRows.push(out);
}

const sorted = colNames.slice().sort();
const pos = new Array(colNames.length);
for (let i = 0; i < sorted.length; i++) pos[colIndex[sorted[i]]] = i;

const lines = new Array(flatRows.length + 1);
lines[0] = sorted.map(quoteField).join(',');
const n = sorted.length;
for (let r = 0; r < flatRows.length; r++) {
  const pairs = flatRows[r];
  if (n > pairs.length * 2) {
    // Sparse row: place the few cells by sorted position, fill gaps with commas.
    if (pairs.length === 0) {
      lines[r + 1] = ','.repeat(n - 1);
      continue;
    }
    const items = [];
    for (let i = 0; i < pairs.length; i += 2) items.push([pos[pairs[i]], pairs[i + 1]]);
    items.sort((a, b) => a[0] - b[0]);
    let s = '';
    let prev = -1;
    for (let i = 0; i < items.length; i++) {
      s += ','.repeat(items[i][0] - prev) + items[i][1];
      prev = items[i][0];
    }
    lines[r + 1] = (s + ','.repeat(n - 1 - prev)).slice(1);
  } else {
    const cells = new Array(n).fill('');
    for (let i = 0; i < pairs.length; i += 2) cells[pos[pairs[i]]] = pairs[i + 1];
    lines[r + 1] = cells.join(',');
  }
}

writeFileSync('/output/' + file.slice(0, -3) + '.out', lines.join('\n') + '\n');
