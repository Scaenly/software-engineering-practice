import assert from 'node:assert/strict';
import fs from 'node:fs';
import { decide } from '../code/logic.js';
import { present, render } from '../code/output.js';
const attacks = [
  '<script>alert(1)</script>', 'x'.repeat(100000), -1, 1000,
  true, NaN, Infinity, '10', null,
];
for (const stock of attacks) {
  assert.equal(decide({stock, requested:3, source:'READY'}), 'INVALID');
}
assert.equal(decide({stock:10,requested:3,source:'ready'}),'INVALID');
assert.equal(decide({stock:10,requested:3,source:'<script>alert(1)</script>'}),'INVALID');
assert.equal(decide(null),'INVALID');
assert.equal(decide([]),'INVALID');
console.log('DAST PASS 13 hostile or malformed inputs rejected by the actual local decision function.');
const target = {textContent:''};
render(target,{status:'INVALID',message:'<script>alert(1)</script>'});
assert.equal(target.textContent,'INVALID: <script>alert(1)</script>');
console.log('Output harness PASS rendering writes literal textContent. Full browser XSS testing was NOT RUN.');
for(const f of ['app.js','validation.js','logic.js','output.js']) {
  const source=fs.readFileSync(new URL('../code/'+f,import.meta.url),'utf8');
  assert.doesNotMatch(source,/innerHTML|\beval\s*\(|\bfetch\s*\(|XMLHttpRequest/);
}
console.log('SAST PASS no innerHTML, eval, fetch or XMLHttpRequest in the four JS source modules.');
const pkg=JSON.parse(fs.readFileSync(new URL('../code/package.json',import.meta.url)));
assert.equal(Object.keys(pkg.dependencies ?? {}).length,0);
assert.equal(Object.keys(pkg.devDependencies ?? {}).length,0);
console.log('SCA PASS package.json declares zero third-party runtime or development dependencies.');
assert.deepEqual(present('unknown'),{status:'ERROR',message:'Stock source unavailable. Try again.'});
