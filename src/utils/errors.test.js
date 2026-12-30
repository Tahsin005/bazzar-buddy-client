import test from 'node:test';
import assert from 'node:assert/strict';
import { getErrorMessage, getFieldErrors } from './errors.js';

test('getErrorMessage prefers DRF detail messages', () => {
  assert.equal(getErrorMessage({ detail: 'Insufficient balance.' }), 'Insufficient balance.');
});

test('getErrorMessage extracts the first field error', () => {
  assert.equal(getErrorMessage({ email: ['Enter a valid email address.'] }), 'Enter a valid email address.');
  assert.equal(
    getErrorMessage({ non_field_errors: ['Passwords don’t match.'] }),
    'Passwords don’t match.',
  );
});

test('getErrorMessage joins array messages and handles plain strings', () => {
  assert.equal(getErrorMessage(['First problem.', 'Second problem.']), 'First problem. Second problem.');
  assert.equal(getErrorMessage('Network down.'), 'Network down.');
});

test('getErrorMessage falls back for empty or unknown payloads', () => {
  assert.equal(getErrorMessage(null), 'Something went wrong. Please try again.');
  assert.equal(getErrorMessage({}, 'Custom fallback'), 'Custom fallback');
});

test('getFieldErrors maps DRF field errors and skips general keys', () => {
  assert.deepEqual(
    getFieldErrors({
      email: ['Enter a valid email address.'],
      password: ['Too common.'],
      detail: 'Ignored here.',
      non_field_errors: ['Ignored here.'],
    }),
    { email: 'Enter a valid email address.', password: 'Too common.' },
  );
  assert.deepEqual(getFieldErrors(null), {});
  assert.deepEqual(getFieldErrors('plain text'), {});
});
