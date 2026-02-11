import { describe, it, test, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Layout from '@/layouts/Default.vue'

/**
 * 使用 slots 掛載選項來測試使用 <slot> 的組件是否正確渲染內容。
 * 內容可以是字符串、渲染函數或導入的單文件組件 (SFC)。
 * 對於默認插槽使用 default，對於具名插槽使用對應的名稱。
 * 支持作用域插槽和 # 簡寫。
 * */ 

test('layout default slot', () => {
  const wrapper = mount(Layout, {
    slots: {
      default: 'Main Content',
      header: 'Header Content',
      footer: 'Footer Content'
    }
  })

  expect(wrapper.html()).toContain('Main Content')
  expect(wrapper.html()).toContain('Header Content')
  expect(wrapper.html()).toContain('Footer Content')
})