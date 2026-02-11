import { describe, it, expect } from 'vitest'
import { dropRight } from '@/utils/array/dropRight.js'

describe.concurrent('dropRight', () => {
  it('test 1', async ({ expect }) => {
    expect(dropRight([1, 2, 3, 4, 5])).toEqual([1, 2, 3, 4])
  })
  it('test 2', async ({ expect }) => {
    expect(dropRight([1, 2, 3, 4, 5], 0)).toEqual([1, 2, 3, 4, 5])
  })
  it('test 3', async ({ expect }) => {
    expect(dropRight([1, 2, 3, 4, 5], 3)).toEqual([1, 2])
  })
})