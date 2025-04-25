<!--
 * @Author: panchen panchen1@mychery.com
 * @Date: 2025-04-02 13:20:17
 * @LastEditors: panchen panchen1@mychery.com
 * @LastEditTime: 2025-04-08 20:09:24
 * @Description: 
-->
<template>
  <preview-container name="同学">
    <div class="app-page-index">
      <div
        class="content"
        :style="{ 'background-image': `url(${dataSource.studentTopBgImage[0].url})` }"
      >
        <div class="default-img">
          <img class="foreground-image" :src="getAssetsFile('images/preview/chery/student.png')" />
        </div>
      </div>
      <app-bottom actived="student" :bottomIconList="dataSource.bottomIconList"></app-bottom>
    </div>
  </preview-container>
</template>

<script setup lang="ts">
import { defineProps } from 'vue'
import { getAssetsFile } from '@/utils/util.js'
import AppBottom from './appBottom.vue'
import PreviewContainer from '../../common/previewContainer.vue'

const props = defineProps<{
  dataSource: object
}>()
</script>

<style lang="scss" scoped>
.app-page-index {
  position: relative;
  height: 100%;
  .content {
    overflow-y: hidden;
    height: 100%;
    background-size: contain;
    background-repeat: no-repeat;
    border-radius: 6px;
  }
  .foreground-image {
    width: 100%;
  }
}
</style>
