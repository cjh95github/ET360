<template>
  <van-nav-bar title="slider" />

  <div class="h2">基础用法</div>
  <van-signature @submit="onSubmit" @clear="onClear" />
  <van-image v-if="image" :src="image" />

  <div class="h2">自定义颜色</div>
  <van-signature pen-color="#ff0000" @submit="onSubmit" @clear="onClear" />

  <div class="h2">自定义线宽</div>
  <van-signature :line-width="6" @submit="onSubmit" @clear="onClear" />

  <div class="h2">自定义背景色</div>
  <van-signature background-color="#eee" @submit="onSubmit" @clear="onClear" />
</template>

<script setup>
import { ref } from 'vue'
import { showToast } from '@design-middle-center/fuse-design-mobile'

const image = ref('')
const onSubmit = (data) => {
  image.value = data.image
}
const onClear = () => showToast('clear')
</script>
