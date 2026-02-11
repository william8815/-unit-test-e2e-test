import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', {
  state: () => ({
    count: 0
  }),
  actions: {
    increment(num=1) {
      this.count += num
    },
    decrement(num=1) {
      this.count -= num
    }
  }
})