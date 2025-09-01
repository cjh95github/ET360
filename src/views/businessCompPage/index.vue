<template>
  <div class="configQuestionnaire">
  </div>
</template>
<script setup lang="ts">
import { onMounted, onUnmounted } from "vue";
import { initSDK } from '/chery-questionnaire-sdk/chery-questionnaire-sdk';
import { useMainStore } from '@/stores/main.ts'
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
