<!--
 * @Author:
  components: { pageContainer }, panchen panchen1@mychery.com
 * @Date: 2025-03-31 14:25:21
 * @LastEditors: panchen panchen1@mychery.com
 * @LastEditTime: 2025-04-15 08:55:33
 * @Description: 
-->
<template>
  <page-container title="预览" @goback="returnBack">
    <div class="preview-content">
      <div class="prev-btn" :class="{ disabled: currentIndex === 0 }" @click="prevPage">
        <LeftOutlined />
      </div>

      <div class="viewport">
        <div class="slides-container" :style="containerStyle">
          <div class="slider-page first">
            <index-preview :data-source="dataSource"></index-preview>
            <student-preview :data-source="dataSource"></student-preview>
            <mycar-preview :data-source="dataSource"></mycar-preview>
          </div>
          <div class="slider-page second">
            <buycar-preview :data-source="dataSource"></buycar-preview>
            <mall-preview :data-source="dataSource"></mall-preview>
            <my-preview :data-source="dataSource"></my-preview>
          </div>
        </div>
      </div>

      <div class="next-btn" :class="{ disabled: currentIndex === 1 }" @click="nextPage">
        <RightOutlined />
      </div>
    </div>
  </page-container>
</template>

<script setup lang="ts">
import { defineEmits, ref, computed, onBeforeMount } from 'vue'
import mockData from '../mockData'
import { LeftOutlined, RightOutlined } from '@ant-design/icons-vue'
import PageContainer from '../../common/pageContainer.vue'
import IndexPreview from './index.vue'
import StudentPreview from './student.vue'
import MycarPreview from './myCar.vue'
import BuycarPreview from './buyCar.vue'
import MallPreview from './mall.vue'
import MyPreview from './my.vue'

// 轮播数据
const pageCount = ref(2)

const currentIndex = ref(0)
const isAnimating = ref(false)

const dataSource = {}

// 容器样式计算
const containerStyle = computed(() => ({
  transform: `translateX(-${currentIndex.value * 100}%)`,
  transition: 'transform 0.3s ease-in-out'
}))

const nextPage = () => {
  if (isAnimating.value) return
  if (currentIndex.value === 1) return
  isAnimating.value = true
  currentIndex.value = (currentIndex.value + 1) % pageCount.value
  setTimeout(() => {
    isAnimating.value = false
  }, 300)
}

const prevPage = () => {
  if (isAnimating.value) return
  if (currentIndex.value === 0) return
  isAnimating.value = true
  currentIndex.value = (currentIndex.value - 1 + pageCount.value) % pageCount.value
  setTimeout(() => {
    isAnimating.value = false
  }, 300)
}

onBeforeMount(() => {
  Object.assign(dataSource, mockData.themeData)
})

const emit = defineEmits(['goback'])
const returnBack = () => {
  emit('goback')
}
</script>

<style scoped lang="scss">
.preview-content {
  height: calc(100% - 50px);
  position: relative;
  padding: 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  .viewport {
    position: relative;
    flex: 1;
    height: 100%;
    overflow: hidden;
    margin: 0 60px;
    /* 滑动容器 */
    .slides-container {
      display: flex;
      height: 100%;
      width: 100%;
      /* 单页样式 */
      .slider-page {
        flex: 0 0 100%;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 24px;
      }
    }
  }
  .prev-btn,
  .next-btn {
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    background: rgba(0, 0, 0, 0.5);
    border-radius: 50%;
    color: #fff;
    transition: background-color 0.3s;
    &:hover {
      background: rgba(0, 0, 0, 0.7);
    }
    &.disabled {
      cursor: not-allowed;
      background: rgba(0, 0, 0, 0.3);
      &:hover {
        background: rgba(0, 0, 0, 0.3);
      }
    }
  }
}
</style>
