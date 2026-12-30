import {test} from 'node:test';
import assert from 'node:assert/strict';
import {inspect} from './app.mjs';

test('Harmonic power share',()=>{
  assert.equal(inspect([0,0])[0][2],0);
  assert.equal(inspect([-3,4])[1][2],.64);
});
