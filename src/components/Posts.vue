<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()


const posts = ref([
  { id: 1, name: 'Post 1' },
  { id: 2, name: 'Post 2' },
  { id: 3, name: 'Post 3' }
])

const goToEdit = (id) => {
  router.push(`/posts/${id}/edit`)
}
</script>

<template>
  <div>
    <h1>Posts</h1>
    <ul>
      <li v-for="post in posts" :key="post.id">
        {{ post.name }}
        <button @click="goToEdit(post.id)">Edit</button>
      </li>
    </ul>
  </div>
</template>