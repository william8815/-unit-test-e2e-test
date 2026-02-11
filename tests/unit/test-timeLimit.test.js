import { test } from 'vitest'

// 可以設定測試的 timeout，超過時間就會報錯，預設為 5000ms
test.concurrent('timer 1', async () => {
  await new Promise(resolve => setTimeout(resolve, 500))
  console.log('timer 1')
  expect(true).toBe(true)
}, 1000)

test.concurrent('timer 2', async () => {
  console.log('timer 2')
  expect(true).toBe(true)
})