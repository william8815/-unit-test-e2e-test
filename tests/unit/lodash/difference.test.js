import { describe, it, expect } from 'vitest'
import { difference } from '@/utils/array/difference.js'

describe.concurrent('difference', () => {
  it('test 1', async ({ expect }) => {
    expect(difference([1, 2, 3], [2, 3, 4])).toEqual([1])
  })
  it('test 2', async ({ expect }) => {
    expect(difference([1, 2, 3], [2, 4], [3, 5])).toEqual([1])
  })
  it('test 3', async ({ expect }) => {
    expect(difference([1, 2, 3], [2, 4], [4, 5])).toEqual([1, 3])
  })
})