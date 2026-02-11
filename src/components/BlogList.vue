<template>
  <button @click="getPosts">Get posts</button>
  <ul>
    <li v-for="post in posts" :key="post.id" data-test="post">
      {{ post.title }}
    </li>
  </ul>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'

const posts = ref([])

const getPosts = async () => {
  posts.value = await axios.get('/api/posts')
}
</script>