import test from 'node:test';
import assert from 'node:assert/strict';
import { add, multiply, divide } from '../src/calculator.js';

test('add basic numbers', () => {
  assert.equal(add(2, 3), 5);
});

test('multiply basic numbers', () => {
  assert.equal(multiply(4, 3), 12);
});

test('divide basic numbers', () => {
  assert.equal(divide(8, 2), 4);
});

test('divide throws when dividing by zero', () => {
  assert.throws(() => divide(8, 0), /Cannot divide by zero/);
});
