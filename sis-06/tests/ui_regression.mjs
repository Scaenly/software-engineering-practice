// Instrumented DOM harness, not a browser screenshot or full browser test.
import assert from 'node:assert/strict';
import { present } from '../code/output.js';
const listeners = {};
const form = {
  elements: { stock: {value:'10'}, requested: {value:'3'}, source: {value:'READY'} },
  addEventListener: (name, fn) => { listeners[name] = fn; },
};
const result = {textContent:'Enter quantities and check stock.'};
globalThis.document = {querySelector: (s) => s === 'form' ? form : result};
await import('../code/app.js');
assert.equal(listeners.input.name, 'clearStaleResult');
assert.equal(listeners.submit.name, 'checkForm');
listeners.submit({preventDefault(){}});
assert.equal(result.textContent, 'AVAILABLE: Enough stock.');
form.elements.requested.value = '100';
listeners.input?.({});
assert.equal(result.textContent, 'Inputs changed. Check stock again.');
console.log('UI1 PASS editing inputs clears the old availability result.');
listeners.submit({preventDefault(){}});
assert.match(result.textContent, /^INVALID:/);
console.log('UI2 PASS request 100 is rejected on the next submission.');
assert.deepEqual(present('unknown'), {status:'ERROR', message:'Stock source unavailable. Try again.'});
assert.deepEqual(present('toString'), {status:'ERROR', message:'Stock source unavailable. Try again.'});
assert.deepEqual(present(Object.create(null)), {status:'ERROR', message:'Stock source unavailable. Try again.'});
assert.deepEqual(present({toString(){throw new Error('Must not coerce status objects');}}), {status:'ERROR', message:'Stock source unavailable. Try again.'});
console.log('OUT1 PASS unknown, inherited and non-string statuses receive explicit failure feedback without coercion.');
delete globalThis.document;
