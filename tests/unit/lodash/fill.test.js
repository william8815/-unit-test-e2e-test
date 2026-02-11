import { describe, it, expect } from 'vitest'
import { fill } from '@/utils/array/fill.js'

describe.concurrent('fill', () => {
  it('test 1', async ({ expect }) => {
    expect(fill([1, 2, 3, 4, 5], 'a')).toEqual(['a', 'a', 'a', 'a', 'a'])
  })
  it('test 2', async ({ expect }) => {
    expect(fill(Array(3), 2)).toEqual([2, 2, 2])
  })
  it('test 3', async ({ expect }) => {
    expect(fill([1, 2, 3, 4, 5], '*', 1, 3)).toEqual([1, '*', '*', 4, 5])
  })
})