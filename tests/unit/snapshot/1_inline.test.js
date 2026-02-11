// 內聯快照
import { expect, it } from 'vitest'

it('toUpperCase inline', () => {
  const result = 'foobar2'.toUpperCase()
  expect(result).toMatchInlineSnapshot(`"FOOBAR2"`) // <= 快照結果會輸出在這裡 (一開始為空的話)
  // 如需更新快照，請使用 vitest -u 指令更新
})