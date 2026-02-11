import { describe, it, test, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import TodoApp from '@/views/Home.vue'

/**
 * 要點整理 : 
 * 使用 mount() 渲染組件。
 * 使用 get() 和 findAll() 查詢 DOM。
 * trigger() 和 setValue() 是模擬用戶輸入的助手。
 * 更新 DOM 是一個異步操作，因此請確保使用 async 和 await。
 * 測試通常由三個階段組成：安排(Arrange)、執行(Act)和斷言(Assert)。
 * */ 

// 渲染 todo
test('renders a todo', () => {
  const wrapper = mount(TodoApp)

  const todo = wrapper.get('[data-test="todo"]')

  expect(todo.text()).toBe('Learn Vue.js 3')
})

// 新增 todo
test('creates a todo', async () => {
  const wrapper = mount(TodoApp)
  expect(wrapper.findAll('[data-test="todo"]')).toHaveLength(1)

  await wrapper.get('[data-test="new-todo"]').setValue('New todo')
  await wrapper.get('[data-test="form"]').trigger('submit')

  expect(wrapper.findAll('[data-test="todo"]')).toHaveLength(2)
})

// 勾選 todo 
test('completes a todo', async () => {
  const wrapper = mount(TodoApp)

  await wrapper.get('[data-test="todo-checkbox"]').setValue(true)

  expect(wrapper.get('[data-test="todo"]').classes()).toContain('completed')
})
