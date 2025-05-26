<template>
  <van-nav-bar title="FuseMD" />
  <template v-for="item in list">
    <div class="h2">{{ item.text }}</div>
    <van-cell v-for="i in item.items" :title="i.text" is-link @click="onCellClick(i.link)" />
  </template>
</template>
<script setup>
import { ref } from 'vue'
import data from '../../../../.vitepress/sidebars.json' with { type: 'json' }

const list = ref([])

if (Array.isArray(data['/mobileDevelopDoc/'])) {
  list.value = data['/mobileDevelopDoc/'].filter(v => v.text !== '简介' && v.text !== '组合式API')
}

const onCellClick = (link) => {
  window.parent.postMessage({type: 'FuseDM', link});
}
</script>
