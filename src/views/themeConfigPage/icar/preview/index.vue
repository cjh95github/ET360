<!--
 * @Author: panchen panchen1@mychery.com
 * @Date: 2025-04-01 17:06:58
 * @LastEditors: panchen panchen1@mychery.com
 * @LastEditTime: 2025-04-15 09:18:06
 * @Description: 
-->
<template>
  <preview-container name="首页">
    <div class="app-page-index">
      <div
        class="content"
        :style="{ 'background-image': `url(${dataSource.indexTopBgImage[0].url})` }"
      >
        <div class="default-img">
          <img class="foreground-image" :src="getAssetsFile('images/preview/icar/index.png')" />
        </div>
      </div>
      <app-bottom actived="index" :bottomIconList="dataSource.bottomIconList"></app-bottom>
    </div>
  </preview-container>
</template>

<script setup lang="ts">
import { defineProps, onMounted, watchEffect } from 'vue'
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
  .header {
    background-size: 100% 100%;
    border-top-left-radius: 6px;
    border-top-right-radius: 6px;
  }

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
