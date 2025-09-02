<script setup>
import { ref } from 'vue'
const overviewData = ref([
  {
    title: '组件复用次数',
    count: 100,
    prefix: '次',
    bgColor: 'linear-gradient(180deg, #EEF9FF 0%, #E4F5FF 100%)'
  },
  {
    title: '开发成本减少',
    count: 100,
    prefix: 'h',
    bgColor: 'linear-gradient(180deg, #F0FEF1 0%, #E1FFED 100%)'
  },
  {
    title: '设计成本减少',
    count: 100,
    prefix: 'h',
    bgColor: 'linear-gradient(180deg, #EFF9FF 0%, #E4F5FF 100%)'
  },
  {
    title: '测试成本减少',
    count: 100,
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
      <div class="item-title">{{ item.title }}</div>
      <div class="item-count">
        {{ item.count }}<span class="item-prefix">{{ item.prefix }}</span>
      </div>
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
</style>
