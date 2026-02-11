import { test, expect, vi, beforeEach, describe, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { createTestingPinia } from '@pinia/testing'
import StoreCounter from '@/components/StoreCounter.vue'
import { useCounterStore } from '@/store/counter'

// 單元測試
describe('Counter Store', () => {
  beforeEach(() => {
    // 創建一個新 pinia，並使其處於激活狀態，這樣它就會被任何 useStore() 調用自動接收
    // 而不需要手動傳遞：
    // `useStore(pinia)`
    setActivePinia(createPinia())
  })

  it('increments', () => {
    const counter = useCounterStore()
    expect(counter.count).toBe(0)
    counter.increment()
    expect(counter.count).toBe(1)
  })

  it('increments by amount', () => {
    const counter = useCounterStore()
    counter.increment(10)
    expect(counter.count).toBe(10)
  })
})

// 組件 單元測試
describe('component unit test', () => {
  
  it('click button to increment count', async () => {
    const wrapper = mount(StoreCounter, {
      global: {
        plugins: [createTestingPinia({
          // 設定 store 的初始 state
          initialState: {
            counter: { count: 20 }, // 從 20 開始計數，而不是 0
          },
        })],
      },
    })

    const store = useCounterStore() // 使用 pinia 的測試實例!

    // 設定 store mock event handler
    vi.spyOn(store, 'increment').mockImplementation(() => {
      store.count = store.count + 1
    })

    expect(store.count).toBe(20)
    await wrapper.find('button').trigger('click')

    expect(store.count).toBe(21)  // ✅ 現在會從 20 變成 21
  })

})