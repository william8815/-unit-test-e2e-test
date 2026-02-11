<script setup>
import { ref } from 'vue'
const props = defineProps({
  modelValue: {
    type: String,
    required: true
  },
  label: {
    type: String,
    default: 'Editor'
  }
})
</script>

<template>
  <div>
    <label for="editor">{{ label }}</label>
    <input id="editor" :value="modelValue" @input="$emit('update:modelValue', $event.target.value)">
  </div>
</template>