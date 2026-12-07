const messages = Object.freeze({
  AVAILABLE: 'Enough stock.',
  INSUFFICIENT: 'Not enough stock.',
  INVALID: 'Enter stock 0-999, request 1-99 and source READY or ERROR.',
  ERROR: 'Stock source unavailable. Try again.',
});

export function present(status) {
  const safeStatus = typeof status === 'string' && Object.hasOwn(messages, status)
    ? status : 'ERROR';
  return { status: safeStatus, message: messages[safeStatus] };
}

export function render(element, result) {
  element.textContent = `${result.status}: ${result.message}`;
}
