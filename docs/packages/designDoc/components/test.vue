<script setup>
import { ref } from 'vue'
const test = ref('123')
</script>

<template>
  <div>{{ test }}</div>
  <div style="width: 100%; height: 500px; background: #3d3d3d"></div>
</template>

<style>
.aside {
  display: none !important;
}
.VPSidebar {
  display: none !important;
}
</style>
