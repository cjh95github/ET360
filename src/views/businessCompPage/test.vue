<template>
  <div class="business-page">
    <h1>业务组件</h1>
    <FbMyButton>测试按钮1</FbMyButton>
    <br>
    <Fb-my-button>测试按钮2</Fb-my-button>
    <br/>
    <FbBouncedArrows :arrowBoxClass="{ 'boxClassName':'bgGray padding-20' }" :arrowSrc="arrowSrc"/>
  </div>
</template>
<script setup>
import { onUnmounted } from 'vue'
import { useMainStore } from '@/stores/main.ts'

const useMain = useMainStore()
initData()
function initData (){
  useMain.setAllBlackStatus(true)
  useMain.setHeaderLogoClass('requirement-page-header-logo')
}
const arrowSrc={
  firArrow:'/images/bouncedArrows/guide-arrow01.png',
  secArrow:'/images/bouncedArrows/guide-arrow02.png'
}
onUnmounted(()=>{
  useMain.setAllBlackStatus(false)
  useMain.setHeaderLogoClass('')
})
</script>
<style scoped lang="scss">
.business-page {
  position: relative;
  min-height: 100vh;
  width: 100%;
  background-color: #f5f5f5;
  h1{
    margin-top: 80px;
  }
}
</style>