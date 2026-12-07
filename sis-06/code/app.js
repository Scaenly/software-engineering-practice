import { decide } from './logic.js';
import { present, render } from './output.js';

const form = document.querySelector('form');
const result = document.querySelector('#result');
export function clearStaleResult() {
  result.textContent = 'Inputs changed. Check stock again.';
}

export function checkForm(event) {
  event.preventDefault();
  const readNumber = (name) => {
    const value = form.elements[name].value;
    return value.trim() === '' ? null : Number(value);
  };
  render(result, present(decide({
    stock: readNumber('stock'),
    requested: readNumber('requested'),
    source: form.elements.source.value,
  })));
}

form.addEventListener('input', clearStaleResult);
form.addEventListener('submit', checkForm);
