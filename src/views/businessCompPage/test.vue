<template>
  <div class="business-page">
    <h1>业务组件</h1>
    <MyButton>测试按钮1</MyButton>
    <br>
    <my-button>测试按钮2</my-button>
  </div>
</template>
<script setup>
import { onUnmounted } from 'vue'
import { useMainStore } from '@/stores/main.ts'
// import { MyButton } from '@design-middle-center/fuse-design-business'
const useMain = useMainStore()
initData()
function initData (){
  useMain.setAllBlackStatus(true)
  useMain.setHeaderLogoClass('requirement-page-header-logo')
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