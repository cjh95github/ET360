<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import {
  calculateTotalCostReduction,
  getComplexityByComponentName
} from '../../../utils/costCalculation'
import type { ComponentDetail } from '../../../types/componentData'
import { Tooltip } from '@design-middle-center/fuse-design-vue'
const props = defineProps({
  totalLibUsages: {
    type: Number,
    default: 0
  },
  // 新增：组件详情数据，用于更精确的成本计算
  componentDetails: {
    type: Array as () => ComponentDetail[],
    default: () => []
  },
  // 新增：团队水平配置
  teamLevel: {
    type: String,
    default: 'middle', // 'junior' | 'middle' | 'senior'
    validator: (value: string) => ['junior', 'middle', 'senior'].includes(value)
  }
})

// 计算各项成本减少
const costReductions = computed(() => {
  if (props.componentDetails && props.componentDetails.length > 0) {
    // 如果有详细组件数据，使用精确计算
    let totalDev = 0,
      totalDesign = 0,
      totalTest = 0,
      totalMaintenance = 0

    props.componentDetails.forEach((component) => {
      const complexity = component.complexity || getComplexityByComponentName(component.libName)
      const costs = calculateTotalCostReduction(
        component.totalLibUsages || 1,
        complexity,
        props.teamLevel as 'junior' | 'middle' | 'senior'
      )
      totalDev += costs.development
      totalDesign += costs.design
      totalTest += costs.testing
      totalMaintenance += costs.maintenance
    })
    return {
      development: totalDev,
      design: totalDesign,
      testing: totalTest,
      maintenance: totalMaintenance
    }
  } else {
    // 如果没有详细数据，使用简化的估算方法
    // 假设平均每个组件复用 3 次，复杂度为中等
    const avgReusePerComponent = Math.max(1, props.totalLibUsages / 10) // 假设有10个组件
    const costs = calculateTotalCostReduction(
      avgReusePerComponent,
      'medium',
      props.teamLevel as 'junior' | 'middle' | 'senior'
    )

    // 按总复用次数比例放大
    const scaleFactor = props.totalLibUsages / avgReusePerComponent

    return {
      development: costs.development * scaleFactor,
      design: costs.design * scaleFactor,
      testing: costs.testing * scaleFactor,
      maintenance: costs.maintenance * scaleFactor
    }
  }
})

const overviewData = computed(() => [
  {
    title: '组件复用次数',
    count: props.totalLibUsages,
    prefix: '次',
    description: '组件复用次数是指在项目中重复使用组件的次数。',
    bgColor: 'linear-gradient(180deg, #EEF9FF 0%, #E4F5FF 100%)'
  },
  {
    title: '开发成本减少',
    count: Math.round(costReductions.value.development),
    prefix: 'h',
    description:
      '公式：<br/>' +
      '开发成本减少 = (首次开发成本 × 复用次数) - (首次开发成本 + (复用次数-1) × 复用成本)<br/>' +
      '成本构成：<br/>' +
      '- 首次开发成本：8小时<br/>' +
      '- 复用成本：1小时（组件复用）+ 2小时（适配）+ 1小时（集成）= 4小时<br/>' +
      '复杂度系数：<br/>' +
      '- 简单组件（Button、Input）：1.0<br/>' +
      '- 中等复杂度（Form、Table）：1.5  <br/>' +
      '- 复杂组件（Chart、Editor）：2.0',
    bgColor: 'linear-gradient(180deg, #F0FEF1 0%, #E1FFED 100%)'
  },
  {
    title: '设计成本减少',
    count: Math.round(costReductions.value.design),
    description:
      '公式：<br/>' +
      '设计成本减少 = (首次设计成本 × 复用次数) - (首次设计成本 + (复用次数-1) × 维护成本)<br/>' +
      '成本构成：<br/>' +
      '- 首次设计成本：4小时<br/>' +
      '- 维护成本：0.5小时（设计系统维护）+ 0.3小时（设计评审）= 0.8小时<br/>',
    prefix: 'h',
    bgColor: 'linear-gradient(180deg, #EFF9FF 0%, #E4F5FF 100%)'
  },
  {
    title: '测试成本减少',
    count: Math.round(costReductions.value.testing),
    description:
      '公式：<br/>' +
      '测试成本减少 = (完整测试成本 × 复用次数) - (完整测试成本 + (复用次数-1) × 回归测试成本)<br/>' +
      '成本构成：<br/>' +
      '完整测试成本：5.5小时（单元测试2h + 集成测试1.5h + 端到端测试2h）<br/>' +
      '回归测试成本：2小时（回归测试1h + 集成测试0.5h）',
    prefix: 'h',
    bgColor: 'linear-gradient(180deg, #F5F6FF 0%, #EDECFF 100%)'
  }
])
</script>

<template>
  <div class="overview-container">
    <div
      class="overview-content"
      :style="{ background: item.bgColor }"
      :key="index"
      v-for="(item, index) in overviewData"
    >
      <Tooltip>
        <template #title> <div v-html="item.description"></div></template>
        <div class="item-title">{{ item.title }}</div>
        <div class="item-count">
          {{ item.count }}<span class="item-prefix">{{ item.prefix }}</span>
        </div>
      </Tooltip>
    </div>
  </div>
</template>

<style scoped lang="scss">
.overview-container {
  width: 100%;
  padding: 16px;
  background: #fff;
  border-radius: 8px;
  display: flex;
  justify-content: space-between;
  margin-bottom: 16px;
  .overview-content {
    height: 100px;
    padding: 16px;
    width: calc((100% - 48px) / 4);
    .item-title {
      font-size: 16px;
    }
    .item-count {
      margin-top: 4px;
      font-size: 28px;
    }
    .item-prefix {
      font-size: 18px;
    }
  }
}
::deep(.ant-tooltip-inner) {
  white-space: pre-wrap;
}
</style>
