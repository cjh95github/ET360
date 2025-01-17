<template>
  <LayoutHeader id="header">
    <img
      @click="goPage"
      class="logo-img"
      src="https://dmstest-template.omodaglobal.com/node_modules/@shsdt/web-shell/assets/img/themeConfigLogo2.png"
      alt=""
    />
    <a-menu v-model:selectedKeys="activeIndex" mode="horizontal">
      <a-menu-item @click="goPage(item)" v-for="(item, index) in headerList" :key="index">
        {{ item.title }}
      </a-menu-item>
    </a-menu>
  </LayoutHeader>
</template>

<script setup>
import { LayoutHeader, Menu, MenuItem } from '@design-middle-center/fused-design-vue'
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
const route = useRoute()
const activeIndex = ref([0])
const isMounted = ref(false)
const headerList = ref([
  { title: '首页', path: '/' },
  { title: '配置平台', path: '/themeConfigPage' },
  { title: '组件库', path: '/componentLibPage' },
  { title: 'banner配置平台', path: '/bannerConfigPage' }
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
