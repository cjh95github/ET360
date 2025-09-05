<template>
  <div class="reuse-overview-page">
    <div>
      <partOverview :componentDetails="originData" :totalLibUsages="totalLibUsages"></partOverview>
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
    <!--    <div>-->
    <!--      <partDeepAnalysis></partDeepAnalysis>-->
    <!--    </div>-->
    <!--    <div>-->
    <!--      <partTrendAnalysis></partTrendAnalysis>-->
    <!--    </div>-->
  </div>
</template>
<script setup>
import partRankingList from './part/partRankingList.vue'
import partOverview from './part/partOverview.vue'
import partCompDistribution from './part/partCompDistribution.vue'
import partDeepAnalysis from './part/partDeepAnalysis.vue'
import partTrendAnalysis from './part/partTrendAnalysis.vue'
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useMainStore } from '@/stores/main.ts'
import api from '@/api/compReuse.ts'
const useMain = useMainStore()
const originData = ref([])
const libList = ref([])
const projectList = ref([])
const totalLibUsages = computed(() =>
  originData.value.reduce((acc, item) => acc + Number(item.totalLibUsages), 0)
)
const getLibList = (list) => {
  return [...new Set(list.map((item) => item.libName))]
}
const getProjectList = (list) => {
  return [...new Set(list.map((item) => item.projectName))]
}

console.log('libList', libList)
onMounted(() => {
  initData()
})

const initData = async () => {
  const data = await api.getAllProjectsLibUsages()

  originData.value = data
  libList.value = getLibList(originData.value)
  projectList.value = getProjectList(originData.value)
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
