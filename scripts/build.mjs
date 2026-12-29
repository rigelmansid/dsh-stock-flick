#!/usr/bin/env node
/**
 * Build client.js from src parts + lib/app.css.
 * The DSH client loads one file, so CSS is embedded as a JS string and
 * injected by apply() (same pattern as dsh-stock-bar / dsh-dingpan).
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const PARTS = [
  'src/head.js',
  'src/i18n-data.js',
  'src/i18n.js',
  'src/core.js',
  'src/data-hooks.js',
  'src/map.js',
  'src/charts.js',
  'src/watch.js',
  'src/hold.js',
  'src/overlays.js',
  'src/app.js',
  'src/tail.js',
];

const body = PARTS.map((p) => fs.readFileSync(path.join(ROOT, p), 'utf8')).join('\n');
const css = fs.readFileSync(path.join(ROOT, 'lib/app.css'), 'utf8');
if (!body.includes('__CSS__')) throw new Error('CSS placeholder missing');
const out = body.replace('__CSS__', JSON.stringify(css));
fs.writeFileSync(path.join(ROOT, 'client.js'), out);
console.log(`client.js ${(out.length / 1024).toFixed(1)} KB (css ${(css.length / 1024).toFixed(1)} KB)`);
