// node scripts/check.mjs                       check data/updates.json
// node scripts/check.mjs --newer-than <time>   and require a later checkedAt
// node scripts/check.mjs --format              rewrite it with one record a line, then check it
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { checkUpdates, format } from './check-core.mjs';

const file = fileURLToPath(new URL('../data/updates.json', import.meta.url)), args = process.argv.slice(2);
let text = readFileSync(file, 'utf8'), data;
try { data = JSON.parse(text); } catch (e) { console.error('not valid JSON: ' + e.message); process.exit(1); }
if (args.includes('--format')) { text = format(data); writeFileSync(file, text); }
// the last version that was committed: what it has must not get lost
const previous = JSON.parse(execFileSync('git', ['show', 'HEAD:data/updates.json'], { cwd: fileURLToPath(new URL('..', import.meta.url)), encoding: 'utf8', maxBuffer: 1e7 }));
const i = args.indexOf('--newer-than'), problems = checkUpdates(data, { previous, bytes: Buffer.byteLength(text), newerThan: i >= 0 ? args[i + 1] : '' });
if (text !== format(data)) problems.push('the file is not one record a line: run with --format');
if (problems.length) { console.error(problems.length + ' problem' + (problems.length === 1 ? '' : 's') + ':\n- ' + problems.join('\n- ')); process.exit(1); }
console.log('good: checked ' + data.checkedAt + ', ' + data.decisions.length + ' decisions, ' + data.prs.length + ' pull requests, ' + data.messages.length + ' messages, ' + Buffer.byteLength(text) + ' bytes');
