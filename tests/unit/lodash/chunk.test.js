import { describe, it, expect } from 'vitest'
import { chunk } from '@/utils/array/chunk.js'
// 所有測試會同時執行
describe.concurrent('chunk', () => {
  it('test 1', async ({ expect }) => {
    expect(chunk([1,2,3,4,5,6,7,8,9,10], 2)).toEqual([[1,2], [3,4], [5,6], [7,8], [9,10]])
  })
  it('test 2', async ({ expect }) => {
    expect(chunk([1,2,3,4,5,6,7,8,9,10], 3)).toEqual([[1,2,3], [4,5,6], [7,8,9], [10]])
  })
  it('test 3', async ({ expect }) => {
    expect(chunk([1,2,3,4,5,6,7,8,9,10], 4)).toEqual([[1,2,3,4], [5,6,7,8], [9,10]])
  })
})