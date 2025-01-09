<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import Header from './header.vue'
import { Layout } from '@design-middle-center/fused-design-vue'
</script>

<template>
  <div>
    <Header></Header>
    <Layout>
      <RouterView></RouterView>
    </Layout>
  </div>
</template>

<style scoped></style>
