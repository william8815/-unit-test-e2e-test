import { describe, it, test, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import Counter from '@/components/Counter.vue'

/**
 * 重點整理 : 
 * Vue 以非同步方式更新 DOM；測試運行器以同步方式執行代碼。
 * 使用 await nextTick() 確保在測試繼續之前 DOM 已更新。
 * 可能更新 DOM 的函數（如 trigger 和 setValue）返回 nextTick，因此你需要 await 它們。
 * 使用 Vue Test Utils 的 flushPromises 來解決來自非 Vue 依賴（如 API 請求）的任何未解決的 Promise。
 * 使用 Suspense 在異步測試函數中測試具有異步 setup 的組件。
 * */ 

// DOM 更新在 Vue 中是異步的，可是 Jest 是同步的，所以需要使用 async/await 來等待 DOM 更新。
test('increments by 1', async () => {
  const wrapper = mount(Counter)

  // Vue 不會在下個事件循環中更新 DOM
  // 因此 Vue 提供了 nextTick() 來等待 DOM 更新
  // 而 Vue Test Utils 也提供了一个快捷方式，trigger 和 setValue 返回 nextTick，所以可以直接 await
  // await nextTick()
  await wrapper.find('button').trigger('click')


  expect(wrapper.find('[data-test="count"]').text()).toContain('Count: 1')
})