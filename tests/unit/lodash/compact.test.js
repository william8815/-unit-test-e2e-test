import { describe, it, expect } from 'vitest'
import { compact } from '@/utils/array/compact.js'

describe.concurrent('compact', () => {
  it('test 1', async ({ expect }) => {
    expect(compact([0, 1, false, 2, '', 3, null, 4, undefined, 5])).toEqual([1, 2, 3, 4, 5])
  })
})