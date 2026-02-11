<!-- CustomTextarea.vue -->
<script setup>
const description = defineModel({type: String})
</script>

<template>
  <textarea v-model="description" />
</template>