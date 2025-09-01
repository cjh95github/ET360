<template>
  <div class="buried-page">
   <div>
     <lineGraph></lineGraph>
   </div>
   
  </div>
</template>
<script setup>
import lineGraph from './part/lineGraph.vue'
import partCompDistribution from './part/partCompDistribution.vue'
import partDeepAnalysis from './part/partDeepAnalysis.vue'
import partTrendAnalysis from './part/partTrendAnalysis.vue'
import { onUnmounted } from 'vue'
import { useMainStore } from '@/stores/main.ts'
const useMain = useMainStore()
initData()
function initData (){
  // useMain.setAllBlackStatus(true)
  // useMain.setHeaderLogoClass('requirement-page-header-logo')
}
onUnmounted(()=>{
  // useMain.setAllBlackStatus(false)
  // useMain.setHeaderLogoClass('')
})
</script>
<style scoped lang="scss">
.buried-page {
  position: relative;
  min-height: 100vh;
  width: 100%;
  background-color: #f5f5f5;
}
</style>