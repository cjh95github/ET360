<!--
 * @Author: panchen panchen1@mychery.com
 * @Date: 2025-04-08 15:19:06
 * @LastEditors: panchen panchen1@mychery.com
 * @LastEditTime: 2025-04-09 15:07:54
 * @Description: 
-->
<template>
  <div class="page-container">
    <div class="theme-wrapper">
      <div class="theme-header">
        <div class="left" @click="returnBack">
          <img :src="getAssetsFile('svg/arrow.svg')" />
          <span>{{ title }}</span>
        </div>
      </div>
      <slot></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { defineEmits } from 'vue'
import { getAssetsFile } from '@/utils/util.js'

const props = defineProps<{
  title: string
}>()

const emit = defineEmits(['goback'])
const returnBack = () => {
  emit('goback')
}
</script>

<style lang="scss" scoped>
.page-container {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #f5f5f5;
  .theme-wrapper {
    position: absolute;
    top: 16px;
    left: 16px;
    right: 16px;
    bottom: 16px;
    border-radius: 8px;
    background: #ffffff;
    .theme-header {
      padding: 16px;
      border-bottom: 1px solid #f0f0f0;
      .left {
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 8px;
      }
    }
  }
}
</style>
