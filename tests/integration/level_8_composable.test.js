import { describe, it, test, expect } from 'vitest'
import { useCounter } from '@/composables/useCounter.js'

/**
 * 重點整理 : 
 * 測試簡單的組合式函數時無需額外的組件或 @vue/test-utils
 * 創建輔助測試組件以測試更複雜的組合式函數
 * */ 

test('increase counter on call', () => {
  const { counter, increase } = useCounter()

  expect(counter.value).toBe(0)

  increase()

  expect(counter.value).toBe(1)
})