import { describe, it, expect } from 'vitest'
import { differenceBy } from '@/utils/array/differenceBy.js'

describe.concurrent('differenceBy', () => {
  it('test 1', async ({ expect }) => {
    expect(differenceBy([1, 2, 3], [2, 3, 4], (x) => x * 2)).toEqual([1])
  })
  it('test 2', async ({ expect }) => {
    expect(differenceBy([{'x': 1}, {'x': 2}], [{'x': 2}, {'x': 3}], 'x')).toEqual([{x: 1}])
  })
  it('Throw error', async ({ expect }) => {
    expect(() => differenceBy([1, 2], [2, 3], 'x')).toThrow("differenceBy: iteratee 'x' can only be used on objects")
  })
})