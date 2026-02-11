<template>
  <div>
    <Teleport to="body">
      <Password :minLength="8" :maxLength="16" v-model="password" />
       <!-- <input v-model="password" /> -->
    </Teleport>
    <span data-test="password">{{ password }}</span>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Password from './Password.vue'
const password = ref('')
</script>