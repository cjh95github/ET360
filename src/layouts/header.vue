<template>
  <div class="header" :class="[useMain.headBlackStatus || useMain.handleAllBlackStatus ? 'blackHeader' : '']" :style="cssStyle">
    <div class="leftContainer" @click="handleLeftIconWrapClick">
      <div class="front" :class="[useMain.headBlackStatus || useMain.handleAllBlackStatus ? 'black': '', useMain.headLogoClass]"></div>
    </div>
    <div class="menuList">
      <a
        class="menuItem"
        :class="{ disabled: item.disable }"
        @click="goPage(item)"
        v-for="(item, index) in headerList"
        :key="index"
        >{{ item.title }}
        <div class="line"></div>
      </a>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router';
const router = useRouter();
import { headerList as _headerList } from './data.js'
defineProps({
  cssStyle: Object
})
import { useMainStore } from '@/stores/main.ts'

const useMain = useMainStore()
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
  // location.href = item?.url
  // 切换方式改成打开新窗口
  window.open(item?.url)
}
const handleLeftIconWrapClick = () => {
  router.push('/')
}
onMounted(() => {
  // console.log('headerList', headerList)
  document.addEventListener('scroll', function () {
    useMain.setHeadStatus(window.scrollY > 50)
  })
})
</script>

<style scoped lang="scss" src="./header.scss"></style>
