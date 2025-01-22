<template>
<div class="header">
  <img class="platform" src="../assets/images/Fuse.png" />
  <div class="menuList">
    <a class="menuItem" @click="goPage(item)" v-for="(item, index) in headerList" :key="index">{{ item.title }}</a>
  </div>
</div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const activeIndex = ref([0])
const isMounted = ref(false)
const headerList = ref([
  { title: '设计规范', path: '/' },
  { title: '研发资产', path: '/componentLibPage' },
  { title: '换肤工具', path: '/themeConfigPage' },
  { title: '运营推广', path: '/bannerConfigPage' },
  { title: '创意生成', path: '/themeConfigPage' },
])
onMounted(() => {
  isMounted.value = true
  const path = route.path
  activeIndex.value = [headerList.value.findIndex((item) => item.path === path) || 0]
})

const router = useRouter()

const goPage = (item) => {
  if (item.path === '/componentLibPage') {
    if (process.env.NODE_ENV === 'development') {
      location.href = 'http://localhost:5174/vitePress/developDoc/'
    } else {
      location.href = location.origin + '/vitePress/developDoc/'
    }
  } else if (item.path === '/bannerConfigPage') {
    location.href = location.origin + '/bannerEditor'
  } else {
    router.push(item?.path || '/')
  }
}
</script>

<style scoped lang="scss" src="./header.scss"></style>
