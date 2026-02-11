import { describe, it, expect } from 'vitest'
import { concat } from '@/utils/array/concat.js'

describe.concurrent('concat', () => {
  it('test 1', async ({ expect }) => {
    expect(concat([1, 2, 3], [4, 5, 6])).toEqual([1, 2, 3, 4, 5, 6])
  })
  it('test 2', async ({ expect }) => {
    expect(concat([1, 2, 3], 4, 5, 6)).toEqual([1, 2, 3, 4, 5, 6])
  })
  it('test 3', async ({ expect }) => {
    expect(concat([1, 2, 3], [[4, 5, 6]], [7], [[8], 9])).toEqual([1, 2, 3, [4, 5, 6], 7, [8], 9])
  })
})