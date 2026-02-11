import { describe, it, expect } from 'vitest'
import { drop } from '@/utils/array/drop.js'

describe.concurrent('drop', () => {
  it('test 1', async ({ expect }) => {
    expect(drop([1, 2, 3, 4, 5])).toEqual([2, 3, 4, 5])
  })
  it('test 2', async ({ expect }) => {
    expect(drop([1, 2, 3, 4, 5], 0)).toEqual([1, 2, 3, 4, 5])
  })
  it('test 3', async ({ expect }) => {
    expect(drop([1, 2, 3, 4, 5], 3)).toEqual([4, 5])
  })
  it('test 4', async ({ expect }) => {
    expect(drop([1, 2, 3, 4, 5], 5)).toEqual([])
  })
})