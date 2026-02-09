<script setup lang="ts">
import Header from './(main)/-components/Header.vue'

definePage({
  redirect: '/teachers',
})
</script>

<template>
  <Header />
  <RouterView />
</template>
