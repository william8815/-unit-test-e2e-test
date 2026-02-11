import { describe, it, test, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import FormComponent from '@/components/Form.vue'

/**
 * 要點整理 : 
 * 使用 setValue 給 DOM 輸入元素和 Vue 組件賦值。
 * 使用 trigger 觸發 DOM 事件，包括帶有不帶修飾符的事件。
 * 使用第二個參數向 trigger 添加額外的事件數據。
 * 斷言 DOM 發生了變化，並且發出了正確的事件。盡量不要對組件實例上的數據進行斷言。
 * */ 

// 操作表單
test('submits the form', async () => {
  const wrapper = mount(FormComponent)

  const email = 'name@mail.com'
  const description = 'Lorem ipsum dolor sit amet'
  const city = 'moscow'

  await wrapper.find('input[type=email]').setValue(email)
  // await wrapper.find('textarea').setValue(description)
  // 操作組件中的 component
  await wrapper.findComponent({ ref: 'description' }).setValue(description)
  await wrapper.find('select').setValue(city)
  await wrapper.find('input[type=checkbox]').setValue()
  await wrapper.find('input[type=radio][value=monthly]').setValue()

  await wrapper.find('form').trigger('submit.prevent')

  expect(wrapper.emitted('submit')[0][0]).toStrictEqual({
    email,
    description,
    city,
    subscribe: true,
    interval: 'monthly'
  })
})
