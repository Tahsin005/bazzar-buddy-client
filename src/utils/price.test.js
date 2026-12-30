import test from 'node:test';
import assert from 'node:assert/strict';
import { isValidPriceInput, normalizePriceInput } from './price.js';

test('isValidPriceInput accepts positive dollar amounts with up to two decimals', () => {
  assert.equal(isValidPriceInput('1'), true);
  assert.equal(isValidPriceInput('19.99'), true);
  assert.equal(isValidPriceInput('0.01'), true);
  assert.equal(isValidPriceInput(' 1300.50 '), true);
});

test('isValidPriceInput rejects zero, negatives, too many decimals, and junk', () => {
  for (const value of ['', '0', '0.00', '-5', '10.999', 'abc', '1e3', '10.', null, undefined]) {
    assert.equal(isValidPriceInput(value), false, `${String(value)} should be invalid`);
  }
});

test('normalizePriceInput trims strings and converts other values', () => {
  assert.equal(normalizePriceInput(' 12.50 '), '12.50');
  assert.equal(normalizePriceInput(null), '');
  assert.equal(normalizePriceInput(12), '12');
});
