// 在同的測試文件中，預設是會一個接著一個執行測試
// 如果希望所有測試會同時執行，可以使用 test.concurrent
import { test, expect } from 'vitest'

test.concurrent('the first test', () => {
  expect(1).toBe(1)
})

test.concurrent('the second test', () => {
  expect(2).toBe(2)
})