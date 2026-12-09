import {test} from 'node:test';
import assert from 'node:assert/strict';
import {app, harmonicWeights} from './app.mjs';

test(app.title, () => app.check());

test('named harmonics preserve frequency order with other controls present', () => {
  assert.deepEqual(harmonicWeights({ a4: 5, a2: 3, display: 'terms', a1: 2, a0: 1, a3: 4 }), [1, 2, 3, 4, 5]);
  assert.throws(() => harmonicWeights({ a0: 1 }), RangeError);
});
