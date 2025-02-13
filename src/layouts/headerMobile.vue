<template>
  <div class="header" :class="[blackHeader ? 'blackHeader' : '']" :style="cssStyle">
    <div class="leftContainer">
      <div class="front">
        <img v-if="!blackHeader" class="platform" src="../assets/images/Fuse.png" />
        <img v-else class="platform" src="../assets/images/Fuse-black.png" />
        <span :class="{ divide: true, black: blackHeader }"></span>
        <span :class="{ word: true, black: blackHeader }">奇瑞数字化设计体系平台</span>
      </div>
      <span class="menuOutlined" @click="isShowMenu = !isShowMenu"></span>
    </div>
    <div class="menuList" :class="{ showMenu: isShowMenu }">
      <a class="menuItem" @click="goPage(item)" v-for="(item, index) in headerList" :key="index"
        >{{ item.title }}
        <div class="line"></div>
      </a>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
const VITE_HOST_URL = import.meta.env.VITE_HOST_URL
defineProps({
  cssStyle: Object
})

const isShowMenu = ref(false)
const isDev = process.env.NODE_ENV === 'development'
const blackHeader = ref(false)
const headerList = ref([
  {
    title: '设计规范',
    url: isDev ? `${VITE_HOST_URL}/vitePress/designDoc` : `${VITE_HOST_URL}/vitePress/designDoc`,
    disable: false
  },
  {
    title: '研发资产',
    url: isDev ? `${VITE_HOST_URL}/vitePress/developDoc` : `${VITE_HOST_URL}/vitePress/developDoc`,
    disable: false
  },
  {
    title: '换肤工具',
    url: isDev ? `${VITE_HOST_URL}/themeConfigPage` : `${VITE_HOST_URL}/themeConfigPage`,
    disable: false
  },
  { title: '运营推广', url: isDev ? '' : '', disable: true },
  {
    title: '创意生成',
    url: isDev ? `${VITE_HOST_URL}/bannerEditor/#` : `${VITE_HOST_URL}/bannerEditor/#`,
    disable: true
  }
])

// const router = useRouter()

const goPage = (item) => {
  if (item.disable) {
    // message.info({
    //   content: '正在研发中，敬请期待!',
    //   duration: 20000,
    //   icon: h(ExclamationCircleOutlined, {
    //     style: {
    //       color: 'black' // 设置图标颜色为黑色
    //     }
    //   })
    // })
    return
  }
  location.href = item?.url
}

onMounted(() => {
  // console.log('headerList', headerList)
  document.addEventListener('scroll', function () {
    blackHeader.value = window.scrollY > 50
  })
})
</script>

<style scoped lang="scss" src="./headerMobile.scss"></style>
