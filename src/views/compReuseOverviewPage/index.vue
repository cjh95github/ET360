<template>
  <div class="reuse-overview-page">
    <div>
      <partOverview></partOverview>
    </div>
    <div>
      <partRankingList :originData="originData"></partRankingList>
    </div>
    <div>
      <partCompDistribution
        :originData="originData"
        :libList="libList"
        :projectList="projectList"
      ></partCompDistribution>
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
import { computed, onUnmounted } from 'vue'
import { useMainStore } from '@/stores/main.ts'
const useMain = useMainStore()
const originData = [
  {
    projectName: '@wanxiang/wanxiang-website',
    libName: '@wanxiang/chery-b-ui',
    libVersion: 'unknown',
    totalLibUsages: 651,
    latestCreateAt: '2025-08-18T10:24:25.000Z'
  },
  {
    projectName: '@wanxiang/wanxiang-website',
    libName: 'ant-design-vue',
    libVersion: '4.2.6',
    totalLibUsages: 32,
    latestCreateAt: '2025-08-18T09:49:59.000Z'
  },
  {
    projectName: 'fused-design',
    libName: '@design-middle-center/fuse-design-vue',
    libVersion: '0.0.17',
    totalLibUsages: 787,
    latestCreateAt: '2025-08-29T07:23:05.000Z'
  },
  {
    projectName: 'icar-official-website',
    libName: '@design-middle-center/fuse-design-vue',
    libVersion: '0.0.17',
    totalLibUsages: 1044,
    latestCreateAt: '2025-08-28T12:10:26.000Z'
  }
]
const getLibList = (list) => {
  const result = new Set()
  list.map((item) => {
    result.add(item.libName)
  })
  return [...result]
}
const getProjectList = (list) => {
  const result = new Set()
  list.map((item) => {
    result.add(item.projectName)
  })
  return [...result]
}
const libList = getLibList(originData)
const projectList = getProjectList(originData)
console.log('libList', libList)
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
