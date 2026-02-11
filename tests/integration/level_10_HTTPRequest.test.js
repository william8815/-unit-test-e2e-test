// 發起 HTTP 請求 測試
import { vi, describe, it, test, expect } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import axios from 'axios'
import PostList from '@/components/BlogList.vue'

/**
 * Vue Test Utils 不需要特殊工具來測試 HTTP 請求。唯一需要考慮的是測試異步行為。
 * 測試不應依賴於外部服務。使用模擬工具如 jest.mock 來避免這種情況。
 * flushPromises() 是一個有用的工具，可以確保在異步操作後 DOM 更新。
 * 通過與組件進行交互來直接觸發 HTTP 請求，可以讓測試更加穩健。
*/

// 請注意，我們在變量 mockPostList 前添加了前綴 mock。如果不這樣做，我們將收到錯誤。
const mockPostList = [
  { id: 1, title: 'title1' },
  { id: 2, title: 'title2' }
]

// 模擬任何對 axios.get 的調用並返回 mockPostList
vi.spyOn(axios, 'get').mockResolvedValue(mockPostList)

test('loads posts on button click', async () => {
  const wrapper = mount(PostList)

  await wrapper.get('button').trigger('click')

  // 斷言我們已正確調用 axios.get 的次數和參數。
  expect(axios.get).toHaveBeenCalledTimes(1)
  expect(axios.get).toHaveBeenCalledWith('/api/posts')

  // 等待 DOM 更新。
  await flushPromises()

  // 最後，確保我們已渲染 API 的內容。
  const posts = wrapper.findAll('[data-test="post"]')

  expect(posts).toHaveLength(2)
  expect(posts[0].text()).toContain('title1')
  expect(posts[1].text()).toContain('title2')
})
