import { assert, describe, it } from 'vitest'

// 僅運行此測試套件（以及標記為 Only 的其他測試套件）
describe.only('suite', () => {
  it('test', () => {
    assert.equal(Math.sqrt(4), 2)
  })
})

describe('another suite', () => {
  it('skipped test', () => {
    // 已跳過測試，因為測試在 Only 模式下運行
    assert.equal(Math.sqrt(4), 3)
  })

  it.only('test', () => {
    // 僅運行此測試（以及標記為 Only 的其他測試）
    assert.equal(Math.sqrt(4), 2)
  })
})
