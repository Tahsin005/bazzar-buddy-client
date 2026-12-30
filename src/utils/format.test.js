import test from 'node:test';
import assert from 'node:assert/strict';
import { formatMoney } from './format.js';

test('formatMoney always renders two decimal places', () => {
  assert.equal(formatMoney('19.99'), '$19.99');
  assert.equal(formatMoney(12.5), '$12.50');
  assert.equal(formatMoney(0), '$0.00');
  assert.equal(formatMoney('1300.00'), '$1,300.00');
});

test('formatMoney uses the fallback for invalid values', () => {
  assert.equal(formatMoney('not-a-number'), '—');
  assert.equal(formatMoney(undefined, '$0.00'), '$0.00');
});
