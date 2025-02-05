<script setup lang="ts">
import { RouterView } from 'vue-router'
import Header from './header.vue'
import Footer from './footer.vue'
import Copyright from './copyright.vue'
</script>

<template>
<div>
  <Header :cssStyle="{ position: 'fixed', top: 0, left: 0, zIndex: 3 }"></Header>
  <RouterView></RouterView>
  <Footer></Footer>
  <Copyright></Copyright>
</div>
</template>

<style scoped></style>
