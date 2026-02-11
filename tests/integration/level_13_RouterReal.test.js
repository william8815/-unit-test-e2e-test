

import { vi, test, expect, beforeEach } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import App from '@/App.vue'
import Posts from '@/components/Posts.vue'
import PostHome from '@/components/PostHome.vue'
import { createRouter, createWebHistory } from 'vue-router'

let router
beforeEach(async () => {
  // 在測試中使用同步導入的路由配置
  router = createRouter({
    history: createWebHistory(),
    routes: [
      {
        path: '/posts',
        component: Posts  // 直接使用導入的組件，而不是動態導入
      },
      {
        path: '/',
        component: PostHome
      }
    ]
  })

  router.push('/')
  await router.isReady()
})

// 使用 "真實路由器" 進行測試
test('routing', async () => {
  const wrapper = mount(App, {
    global: {
      plugins: [router]
    }
  })
  expect(wrapper.html()).toContain('Welcome to the blogging app')

  // 點擊連結導航到 /posts
  await wrapper.find('a').trigger('click')
  
  // 等待路由導航完成
  await flushPromises()
  
  expect(wrapper.html()).toContain('Posts')
})


// 使用 "真實路由器" Composition API 進行測試
import { useRouter, useRoute } from 'vue-router'
test('allows authenticated user to edit a post', async () => {
  router.push('/posts')
  await router.isReady()

  const wrapper = mount(Posts, {
    global: {
      plugins: [router]
    }
  })

  const push = vi.spyOn(router, 'push')
  await wrapper.find('button').trigger('click')

  expect(push).toHaveBeenCalledTimes(1)
  expect(push).toHaveBeenCalledWith('/posts/1/edit')
})


