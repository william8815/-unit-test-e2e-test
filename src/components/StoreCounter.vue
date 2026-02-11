<script setup>
import { computed } from 'vue'
import { useCounterStore } from '@/store/counter'
const counterStore = useCounterStore()
const count = computed(() => counterStore.count)
</script>

<template>
  <div>
    <button @click="counterStore.increment">Increment</button>
    <p>Count: {{ count }}</p>
  </div>
</template>