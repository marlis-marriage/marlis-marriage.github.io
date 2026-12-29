import {test} from 'node:test';
import assert from 'node:assert/strict';
import {validatePortrait} from '../scripts/portrait-validation.mjs';

test('accepts absent and in-bounds normalized portraits', () => {
  assert.doesNotThrow(() => validatePortrait(undefined, 'guest'));
  assert.doesNotThrow(() => validatePortrait({x: 40, y: 25, width: 10, height: 75}, 'guest'));
});

test('rejects invalid, empty and out-of-bounds portraits', () => {
  for (const portrait of [
    {x: 95, y: 0, width: 10, height: 10},
    {x: -1, y: 0, width: 1, height: 1},
    {x: 0, y: 0, width: 0, height: 1},
    {x: 0, y: 0, width: '2', height: 1},
    {x: 0, y: 0, width: 1},
  ]) {
    assert.throws(() => validatePortrait(portrait, 'guest'), /Invalid portrait/);
  }
});
