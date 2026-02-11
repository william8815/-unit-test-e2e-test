import { describe, it, test, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Counter from '@/components/Counter.vue'

// Counter 组件包含一個按鈕，當點擊時，會增加一個內部計數變量並觸發該值的事件
/**
 * 要點整理 : 
 * 使用 emitted() 來訪問從 Vue 組件觸發的事件。
 * emitted(eventName) 返回一個數組，其中每個元素代表一個已觸發的事件。
 * 參數儲存在 emitted(eventName)[index] 中，按觸發順序以數組形式呈現。
 * */ 
test('emits an event with count when clicked', () => {
  const wrapper = mount(Counter)

  wrapper.find('button').trigger('click')
  wrapper.find('button').trigger('click')

  // `emitted()` 接受一個參數。它返回一個包含所有 `this.$emit('increment')` 發生情况的數組。
  const incrementEvent = wrapper.emitted('increment') // => [[1], [2]]

  // 我們“點擊”了兩次，所以 `increment` 的數組應該有兩個值。
  expect(incrementEvent).toHaveLength(2)

  // 斷言第一次點擊的结果。
  expect(wrapper.emitted('increment')[0]).toEqual([
    {
      count: 1,
      isEven: false
    }
  ])

  // 然後是第二次的結果。
  expect(wrapper.emitted('increment')[1]).toEqual([
    {
      count: 2,
      isEven: true
    }
  ])
})