import { beforeEach, afterEach, test, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import TeleportComponent from '@/components/TeleportComponent.vue'
import Password from '@/components/Password.vue'

/**
 * 要點整理 : 
 * 使用 document.createElement 創建一個 teleport 目標。
 * 使用 getComponent 或 findComponent 查找傳送的組件，這些方法會在虛擬 DOM 層面上操作。
 * */ 

beforeEach(() => {
  // 创建 teleport 的目标
  const el = document.createElement('div')
  document.body.appendChild(el)
})

afterEach(() => {
  // 清理
  document.body.innerHTML = ''
})

test('teleport', async () => {
  const wrapper = mount(TeleportComponent,{
    global: {
      stubs: {
        teleport: true,
      },
    },
  })

  const password = wrapper.getComponent(Password)
  await password.get('input').setValue('valid_password')

  const passwordText = wrapper.find('[data-test="password"]')

  expect(passwordText.text()).toBe('valid_password')
})