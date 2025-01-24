<template>
  <div class="header" :class="[blackHeader ? 'blackHeader' : '']">
    <img v-if="!blackHeader" class="platform" src="../assets/images/Fuse.png" />
    <img v-else class="platform" src="../assets/images/Fuse-black.png" />
    <div class="menuList">
      <a class="menuItem" @click="goPage(item)" v-for="(item, index) in headerList" :key="index"
        >{{ item.title }}
        <div class="line"></div>
      </a>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
// import { useRouter } from 'vue-router'
const isDev = process.env.NODE_ENV === 'development'
const blackHeader = ref(false)
const headerList = ref([
  {
    title: '设计规范',
    url: isDev
      ? 'http://106.15.106.115/vitePress/designDoc'
      : 'http://106.15.106.115/vitePress/designDoc'
  },
  {
    title: '研发资产',
    url: isDev
      ? 'http://106.15.106.115/vitePress/developDoc'
      : 'http://106.15.106.115/vitePress/developDoc'
  },
  {
    title: '换肤工具',
    url: isDev ? 'http://106.15.106.115/themeConfigPage' : 'http://106.15.106.115/themeConfigPage'
  },
  { title: '运营推广', url: isDev ? '' : '' },
  {
    title: '创意生成',
    url: isDev ? 'http://106.15.106.115/bannerEditor/#' : 'http://106.15.106.115/bannerEditor/#'
  }
])

// const router = useRouter()

const goPage = (item) => {
  location.href = item?.url
}

onMounted(() => {
  // console.log('headerList', headerList)
  document.addEventListener('scroll', function () {
    blackHeader.value = window.scrollY > 50
  })
})
</script>

<style scoped lang="scss" src="./header.scss"></style>
