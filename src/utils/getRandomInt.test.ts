import test from 'node:test';
import assert from 'node:assert';
import getRandomInt from './getRandomInt';

test('getRandomInt should return a random integer', () => {
  const result = getRandomInt(0, 100);
  assert.ok(result !== undefined);
  assert.strictEqual(Number.isInteger(result), true);
});
