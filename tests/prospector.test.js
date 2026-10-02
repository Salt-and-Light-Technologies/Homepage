import test from 'node:test'
import assert from 'node:assert/strict'
import { validateProspectorInput } from '../src/lib/prospector.js'
test('normalizes strings and accepts boundary values including Unicode', () => {
  assert.deepEqual(validateProspectorInput({industry:' Retail ',location:' Chicago ',limit:10}), {industry:'Retail',location:'Chicago',limit:10})
  for (const limit of [1,50]) assert.equal(validateProspectorInput({industry:'😀'.repeat(120),location:'x',limit}).limit, limit)
})
test('rejects invalid types, blanks, bounds and fractional lead limits', () => {
  for (const patch of [{industry:''},{location:' '},{industry:3},{industry:{}},{industry:'x'.repeat(121)},{location:'x'.repeat(121)},{limit:0},{limit:51},{limit:1.5},{limit:'10'},{limit:null},{limit:true}]) {
    assert.throws(() => validateProspectorInput({industry:'Retail',location:'Chicago',limit:10,...patch}))
  }
  for (const value of [null,undefined,[]]) assert.throws(() => validateProspectorInput(value))
})
