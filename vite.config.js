/// <reference types="vitest/config" />
import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  test: {
    // 測試指定的資料夾
    include: [
      'tests/**/*.test.ts',  // 指定 tests 資料夾
    ],
    environment: 'jsdom', // 使用 vue-test-utils 需要使用 jsdom 環境
    globals: true, // 因為要使用 createTestingPinia 進行 mock pinia 測試
    /**
     * base(default) : 基礎報告
     * verbose : 詳細報告
     * dot : 會用 ... 省略，以提供最少的輸出
     * junit : XML 格式輸出測試結果報告，可配置 outputFile 輸出文檔查看
     * json : JSON 格式生成測試結果報告，可配置 outputFile 輸出文檔查看
     * html : 提供 GUI 界面查看測試結果
     * */ 
    reporters: ['verbose', "default" ], 
    // outputFile: './test-output.json', // 輸出測試報告到 json 檔案
    /**
     * 測試覆蓋率
     * npm i -D @vitest/coverage-v8
     * */ 
    // coverage: {
    //   provider: 'v8' // or 'istanbul'
    //   reporter: ['text', 'json', 'html'], 
    // },
  },
})
