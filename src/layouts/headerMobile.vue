<template>
  <div class="header" :class="{ blackHeader: blackHeader && !isShowMenu }" :style="cssStyle">
    <div class="leftContainer">
      <div class="front" :class="{ black: blackHeader && !isShowMenu }"></div>
      <span
        class="menuOutlined"
        :class="{ close: isShowMenu, black: blackHeader && !isShowMenu }"
        @click="toggleMenu"
      >
        <span class="line"></span>
        <span class="line"></span>
        <span class="line"></span>
      </span>
    </div>
  </div>
  <div class="menuList" :class="{ showMenu: isShowMenu }">
    <a
      :class="{ menuItem: true, disable: item.disable }"
      @click="goPage(item)"
      v-for="(item, index) in headerList"
      :key="index"
      >{{ item.title }}
    </a>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { message } from '@design-middle-center/fuse-design-vue'
import { headerList as _headerList } from './data.js'
defineProps({
  cssStyle: Object
})

let isShowMenu = ref(false)
const blackHeader = ref(false)
const headerList = ref(_headerList)

const toggleMenu = () => {
  isShowMenu.value = !isShowMenu.value
  if (isShowMenu.value) document.body.style.overflow = 'hidden'
  else document.body.style.overflow = 'auto'
}

const goPage = (item) => {
  if (item.alertInfo) {
    message.info({
      content: item.alertInfo,
      duration: 3,
      icon: ' ',
      prefixCls: 'my-message'
    })
  } else {
    location.href = item?.url
  }
}

onMounted(() => {
  // console.log('headerList', headerList)
  document.addEventListener('scroll', function () {
    blackHeader.value = window.scrollY > 50
  })
})
</script>

<style scoped lang="scss" src="./headerMobile.scss"></style>
