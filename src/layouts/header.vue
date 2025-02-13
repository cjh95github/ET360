<template>
  <div class="header" :class="[blackHeader ? 'blackHeader' : '']" :style="cssStyle">
    <div class="leftContainer">
      <img v-if="!blackHeader" class="platform" src="../assets/images/Fuse.png" />
      <img v-else class="platform" src="../assets/images/Fuse-black.png" />
      <span :class="{ divide: true, black: blackHeader }"></span>
      <span :class="{ word: true, black: blackHeader }">奇瑞数字化设计体系平台</span>
    </div>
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
import { headerList as _headerList } from './data.js'
defineProps({
  cssStyle: Object
})
const blackHeader = ref(false)
const headerList = ref(_headerList)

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

<style scoped lang="scss" src="./header.scss"></style>
