import { test, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Editor from '@/components/Editor.vue'

test('modelValue should be updated', async () => {
  const wrapper = mount(Editor, {
    props: {
      modelValue: 'initialText',
      'onUpdate:modelValue': e => wrapper.setProps({ modelValue: e }),
      // currency: '$',
      // 'onUpdate:currency': e => wrapper.setProps({ currency: e })
    }
  })

  const modelValueInput = wrapper.find('input')
  // 如果是多個 input 的情況
  // const [currencyInput, modelValueInput] = wrapper.findAll('input')

  await modelValueInput.setValue('test')

  expect(wrapper.props('modelValue')).toBe('test')
})