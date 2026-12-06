import fs from 'node:fs';
import assert from 'node:assert/strict';
import { decide } from '../code/logic.js';
import { present } from '../code/output.js';

const cases = JSON.parse(fs.readFileSync(new URL('./cases.json', import.meta.url)));
const observations = [];
for (const test of cases) {
  const before = JSON.stringify(test.input);
  let result;
  for (let n = 0; n < test.repeat; n++) {
    result = present(decide(test.input));
    assert.deepEqual(result, test.expected, test.id);
    assert.equal(JSON.stringify(test.input), before, `${test.id}: changed input`);
  }
  observations.push({ id: test.id, observed: result, executions: test.repeat });
  console.log(`${test.id} PASS ${JSON.stringify(result)} executions=${test.repeat}`);
}
console.log(`SUMMARY ${observations.length}/${cases.length} cases matched; inputs unchanged.`);
if (process.argv[2]) fs.writeFileSync(process.argv[2], JSON.stringify(observations, null, 2) + '\n');
