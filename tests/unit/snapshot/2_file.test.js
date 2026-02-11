import { expect, it } from 'vitest'
import { h } from 'vue'
import { mount } from '@vue/test-utils'

const wrapper = mount({
  render() {
    return h('div', { class: 'foo3' })
  }
})

it('render basic', async () => {
  expect(wrapper.html()).toMatchFileSnapshot('./test/basic.output.html')
})