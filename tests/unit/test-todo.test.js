import { describe, it } from 'vitest'

// 此測試套件的報告中將顯示一個條目
describe.todo('未實現的套件')

// 此測試的報告中將顯示一個條目
describe('suite', () => {
  it.todo('未實現的測試')
})