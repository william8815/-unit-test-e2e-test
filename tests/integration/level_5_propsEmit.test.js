import { describe, it, test, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Password from '@/components/Password.vue'

/**
 * 使用 props 和 data 的掛載選項預設組件的狀態。
 * 使用 setProps() 在測試期間更新屬性。
 * 在 setProps() 前使用 await 關鍵字，以確保 Vue 在測試繼續之前會更新 DOM。
 * 直接與組件交互可以提供更大的覆蓋率。考慮結合使用 setValue 或 trigger 以及 data 來確保一切正常工作。
 * */ 

// 最小字數限制
test('renders an error if length is too short', () => {
  const wrapper = mount(Password, {
    props: {
      minLength: 10
    },
    data() {
      return {
        password: 'short'
      }
    }
  })

  expect(wrapper.html()).toContain('密碼必須至少包含 10 個字符。')
})

// 最大字數限制
test('renders an error if length is too long', async () => {
  const wrapper = mount(Password)

  await wrapper.setProps({ maxLength: 20 })
  await wrapper.find('input').setValue('this is a very long password')

  expect(wrapper.html()).toContain('密碼必須最多包含 20 個字符。')
})