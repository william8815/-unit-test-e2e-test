<!-- Password.vue -->
<script setup>
import { ref, computed } from 'vue'

const props = defineProps(['minLength', 'maxLength'])
const password = defineModel({type: String, default: ''})

const error = computed(() => {
  // 最少字數限制
  if (password.value.length < props.minLength) {
    return `密碼必須至少包含 ${props.minLength} 個字符。`
  }
  // 最大字數限制
  if (password.value.length > props.maxLength) {
    return `密碼必須最多包含 ${props.maxLength} 個字符。`
  }
  return
})
</script>

<template>
  <div>
    <input v-model="password" />
    <div v-if="error">{{ error }}</div>
  </div>
</template>