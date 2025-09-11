<template>
  <div class="configQuestionnaire">
    <h1>业务组件</h1>
    <fbMyButton>测试按钮1</fbMyButton>
    <br>
    <fb-my-button>测试按钮2</fb-my-button>
    <br/>
    <fbBouncedArrows :arrowBoxClass="{ 'boxClassName':'bgGray padding-20' }" :arrowSrc="arrowSrc"/>
  </div>
</template>
<script setup lang="ts">
import { onMounted, onUnmounted } from "vue";
// @ts-ignore 外部 SDK 导入
import { initSDK } from '/chery-questionnaire-sdk/chery-questionnaire-sdk';
import { useMainStore } from '../../stores/main'
import { useMeta } from '../../composables/useMeta'

const useMain = useMainStore()
const { setDescription, setTitle } = useMeta()

initData()
function initData (){
  useMain.setAllBlackStatus(true)
  useMain.setHeaderLogoClass('requirement-page-header-logo')
  
  // 设置页面特定的 meta 信息
  setDescription('业务组件配置问卷页面 - 通过智能问卷收集业务需求，快速生成定制化组件配置方案，提升开发效率与用户体验。')
  setTitle('业务组件配置问卷 - Fuse.')
}

onUnmounted(()=>{
  useMain.setAllBlackStatus(false)
  useMain.setHeaderLogoClass('')
  // meta 信息会在 useMeta composable 的 onUnmounted 中自动恢复
})

onMounted(() => { 
  initSDK('ConfigQuestionnaire', (data) => {
      console.log('Drawer1 数据变化', data)
  }, { domElement: ".configQuestionnaire" })
})
</script>
<style scoped>
.skin-test {
  width: 100%;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
