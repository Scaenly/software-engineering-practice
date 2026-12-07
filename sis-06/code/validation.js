// The same typed numeric contract is implemented with COUNT/MOD in the sheet.
export function validate(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return false;
  const { stock, requested, source } = input;
  return typeof stock === 'number' && Number.isInteger(stock)
    && stock >= 0 && stock <= 999
    && typeof requested === 'number' && Number.isInteger(requested)
    && requested >= 1 && requested <= 99
    && (source === 'READY' || source === 'ERROR');
}
