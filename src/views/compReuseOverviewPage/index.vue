<template>
  <div class="reuse-overview-page">
    <div>
      <partOverview></partOverview>
    </div>
    <div>
      <partRankingList></partRankingList>
    </div>
    <div>
      <partCompDistribution></partCompDistribution>
    </div>
    <div>
      <partDeepAnalysis></partDeepAnalysis>
    </div>
    <div>
      <partTrendAnalysis></partTrendAnalysis>
    </div>
  </div>
</template>
<script setup>
import partRankingList from './part/partRankingList.vue'
import partOverview from './part/partOverview.vue'
import partCompDistribution from './part/partCompDistribution.vue'
import partDeepAnalysis from './part/partDeepAnalysis.vue'
import partTrendAnalysis from './part/partTrendAnalysis.vue'
import { onUnmounted } from 'vue'
import { useMainStore } from '@/stores/main.ts'
const useMain = useMainStore()
initData()
function initData() {
  // useMain.setAllBlackStatus(true)
  // useMain.setHeaderLogoClass('requirement-page-header-logo')
}
onUnmounted(() => {
  // useMain.setAllBlackStatus(false)
  // useMain.setHeaderLogoClass('')
})
</script>
<style scoped lang="scss">
.reuse-overview-page {
  position: relative;
  min-height: 100vh;
  width: 100%;
  background-color: #f5f5f5;
}
</style>
