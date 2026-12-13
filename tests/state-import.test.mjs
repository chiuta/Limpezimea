// Limpezimea — validarea importului de reglaje (applyState): aplicație străină, JSON stricat, valori uriașe.
// Rulare: node tests/state-import.test.mjs
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm'; import {fileURLToPath} from 'node:url';
const R = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const h = fs.readFileSync(path.join(R, 'index.html'), 'utf8');
const m = h.match(/var JSON_KEYS=[\s\S]*?function applyState\(obj\)\{[\s\S]*?return n>0; \}/);
let fail = 0; const ok = (c, n) => { console.log((c ? '  ok   ' : '  FAIL ') + n); if (!c) fail++; };
ok(!!m, 'applyState găsit în index.html');
const mk = () => { const st = {}; const ctx = {store: {set: (k, v) => { st[k] = v; }}, STATE_KEYS: ['limpezimea.theme', 'limpezimea.marks', 'limpezimea.pos', 'limpezimea.fs']}; vm.createContext(ctx); vm.runInContext(m[0] + ';this.applyState=applyState;', ctx); return [ctx.applyState, st]; };
let [f, st] = mk();
ok(f({app: 'limpezimea', v: 1, d: {'limpezimea.theme': 'sepia', 'limpezimea.marks': '[1,2]'}}) === true && st['limpezimea.theme'] === 'sepia', 'import valid');
[f, st] = mk(); ok(f({app: 'alta', d: {'limpezimea.theme': 'x'}}) === false && !Object.keys(st).length, 'aplicație străină respinsă');
[f, st] = mk(); ok(f({d: {'limpezimea.marks': '{rupt', 'limpezimea.fs': '3'}}) === true && !('limpezimea.marks' in st) && st['limpezimea.fs'] === '3', 'JSON stricat omis, restul păstrat');
[f, st] = mk(); ok(f({d: {'limpezimea.theme': 'x'.repeat(2000001)}}) === false, 'valoare uriașă respinsă');
[f, st] = mk(); ok(f(null) === false && f('x') === false && f({d: 5}) === false, 'intrări non-obiect respinse');
process.exit(fail ? 1 : 0);
