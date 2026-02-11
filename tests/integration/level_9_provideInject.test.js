import { describe, it, test, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { defineComponent, inject, h } from 'vue'
import ParentComponent from '@/components/Provide.vue'
import InjectComponent from '@/components/Inject.vue'

/**
 * 重點整理 : 
 * 使用 provide 來提供數據。
 * 使用 inject 來注入數據。
 * 使用 h 來渲染組件。
 * */ 

/**
 * 重點整理 : 
 * 創建輔助測試組件以測試你的組件是否通過 provide 提供正確的數據
 * 使用 global.provide 將數據傳遞給使用 inject 的組件
 * */ 

// 測試 provide
test('provides correct data', () => {
  const TestComponent = defineComponent({
    template: '<span id="provide-test">{{value}}</span>',
    setup() {
      const value = inject('my-key')
      return { value }
    }
  })

  const wrapper = mount(ParentComponent, {
    slots: {
      default: () => h(TestComponent)
    }
  })

  expect(wrapper.find('#provide-test').text()).toBe('some-data')
})

// 測試 inject : 可以使用 global.provide 來提供數據。
test('renders correct data', () => {
  const wrapper = mount(InjectComponent, {
    global: {
      provide: {
        'my-key': 'some-data'
      }
    }
  })

  expect(wrapper.text()).toBe('some-data')
})