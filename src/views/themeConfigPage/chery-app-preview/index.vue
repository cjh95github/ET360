<!--
 * @Author: panchen panchen1@mychery.com
 * @Date: 2025-04-01 17:06:58
 * @LastEditors: panchen panchen1@mychery.com
 * @LastEditTime: 2025-04-02 16:35:39
 * @Description: 
-->
<template>
  <preview-container name="首页">
    <div class="app-page-index">
      <div class="header" :style="{ 'background-image': `url(${dataSource.indexTopBgImage[0].url})` }">
        <img class="foreground-image" :src="getAssetsFile('images/preview/index-top.png')" />
      </div>
      <div class="content">
        <div class="first-carousel">
          <img class="foreground-image" :src="getAssetsFile('images/preview/carousel.png')" />
        </div>
        <div class="jin-gang">
          <div
            class="jin-gang-item"
            v-for="(item, index) in defaultTheme.jinGangIconList"
            :key="index"
            :style="{ 'background-image': `url(${item.url[0].url})` }"
          >
            {{ iconNames[index] }}
          </div>
        </div>
        <div class="default-img">
          <img class="foreground-image" :src="getAssetsFile('images/preview/index-middle.png')" />
        </div>
      </div>
      <app-bottom actived="index"></app-bottom>
    </div>
  </preview-container>
</template>

<script setup lang="ts">
import { defineProps, onBeforeMount } from 'vue'
import { getAssetsFile } from '@/utils/util.js'
import AppBottom from './appBottom.vue'
import PreviewContainer from './previewContainer.vue'

const props = defineProps<{
  dataSource: object
}>()

const defaultTheme = {
  name: '',
  iconList: [],
  timePeriodType: '1',
  timePeriod: [],
  themeType: '1',
  bottomIconList: {
    default: [
      {
        key: 'index-default',
        text: '首页',
        url: [{ url: '' }]
      },
      {
        key: 'index-default',
        text: '同学',
        url: [{ url: '' }]
      },
      {
        key: 'index-default',
        text: '爱车',
        url: [{ url: '' }]
      },
      {
        key: 'index-default',
        text: '购车',
        url: [{ url: '' }]
      },
      {
        key: 'index-default',
        text: '商城',
        url: [{ url: '' }]
      },
      {
        key: 'index-default',
        text: '我的',
        url: [{ url: '' }]
      }
    ],
    actived: [
      {
        key: 'index-actived',
        text: '首页',
        url: [{ url: '' }]
      }
    ]
  },
  indexTopBgImage: [],
  studentTopBgImage: [],
  mallTopBgImage: [],
  myTopBgImage: [],
  jinGangIconList: [
    {
      url: [{ url: getAssetsFile('images/preview/jinGangIcon1.png') }]
    },
    {
      url: [{ url: getAssetsFile('images/preview/jinGangIcon2.png') }]
    },
    {
      url: [{ url: getAssetsFile('images/preview/jinGangIcon3.png') }]
    }
  ],
  indexFirstCarousel: []
}

const iconNames = ['热门话题', '奇瑞风云', '推荐汇聚']
</script>

<style lang="scss" scoped>
.app-page-index {
  position: relative;
  height: 100%;
  .header {
    background-size: 100% 100%;
  }

  .content {
    max-height: calc(100% - 170px);
    overflow-y: hidden;
    .first-carousel {
      margin: 13px;
    }
    .jin-gang {
      margin: 13px;
      display: flex;
      justify-content: space-between;
      .jin-gang-item {
        width: 84px;
        height: 64px;
        background-size: 100% 100%;
        padding: 6px 10px;
        font-size: 12px;
        font-weight: 380;
        color: #ffffff;
      }
    }
  }
  .foreground-image {
    width: 100%;
  }
}
</style>
