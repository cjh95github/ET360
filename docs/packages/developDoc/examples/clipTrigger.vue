<template>
  <!-- 内饰切换容器 -->
  <div class="example-container" ref="container">
    <div class="module">
      <img src="/assets/banner1.jpg" alt="" />
    </div>
    <ClipTrigger :container="container" :imgUrls="imgUrls"></ClipTrigger>

    <div class="module">
      <img src="/assets/banner2.jpg" alt="" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ClipTrigger } from '../../../../fused-design-vue/index.js'
import '@design-middle-center/fused-design-vue/dist/style.css'
import { onMounted, onUnmounted, ref, reactive, nextTick } from 'vue'
const container = ref()
const imgUrls = reactive(['../assets/chair1.jpg', '../assets/chair2.jpg', '../assets/chair3.jpg'])
</script>
<style scoped>
.example-container {
  width: 100%;
  overflow: auto;
  height: 360px;
}
</style>
