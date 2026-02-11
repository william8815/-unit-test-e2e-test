import { describe, it, test, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Nav from '@/components/Navbar.vue'

/**
 * 要點整理 : 
 * 使用 find() 和 exists() 驗證元素是否在於 DOM 中。
 * 如果你確認元素在於 DOM 中，就使用 get()。
 * 使用 get() 和 isVisible() 驗證在 DOM 中元素的可見性。
 * */ 

// 測試 v-if 條件下的元素
test('test v-if element', () => {
  const wrapper = mount(Nav)

  // 使用 `wrapper.get` 會拋出錯誤並導致測試失敗。(因為 get 是基於元素存在的假設下工作)
  expect(wrapper.find('#admin').exists()).toBe(false)
})

// 測試 v-show 條件下的元素 (因為 v-show 元素依然存在，所以使用 get、find 會成功)
test('test v-show element', () => {
  const wrapper = mount(Nav)

  expect(wrapper.get('#user-dropdown').isVisible()).toBe(false)
})