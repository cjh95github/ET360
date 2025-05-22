<!--
 * @Author:
  components: panchen panchen1@mychery.com
 * @Date: 2025-03-31 14:25:21
 * @LastEditors: panchen panchen1@mychery.com
 * @LastEditTime: 2025-05-22 08:59:45
 * @Description: 
-->
<template>
  <page-container title="预览" @goback="returnBack">
    <div class="preview-content">
      <div class="pc preview">
        <div class="title">PC端</div>
        <img class="bg-image" :src="getAssetsFile('images/preview/nextAI/pc.jpeg')" />
        <div class="theme-content">
          <img class="title-icon" :src="dataSource.iconList[0]?.url" />
          <div class="btn-list">
            <div
              class="btn-item"
              v-for="(btn, index) in buttons"
              :key="index"
              :style="{ backgroundImage: `url(${dataSource.bottomIconList.pc[0].url})` }"
            >
              {{ btn }}
            </div>
          </div>
        </div>
      </div>
      <div class="mobile preview">
        <div class="title">移动端</div>
        <img class="bg-image" :src="getAssetsFile('images/preview/nextAI/mobile.jpeg')" />
        <div class="theme-content">
          <img class="title-icon" :src="dataSource.iconList[0]?.url" />
          <div class="btn-list">
            <div
              class="btn-item"
              v-for="(btn, index) in buttons"
              :key="index"
              :style="{ backgroundImage: `url(${dataSource.bottomIconList.mobile[0].url})` }"
            >
              {{ btn }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </page-container>
</template>

<script setup lang="ts">
import ThemeApi from '@/api/theme'
import { getAssetsFile } from '@/utils/util.js'
import { defineEmits, reactive, onBeforeMount } from 'vue'
import PageContainer from '../../common/pageContainer.vue'

const props = defineProps<{
  themeId: number
}>()

const buttons = ['看趋势', '看行业', '看奇瑞', '看客户']

const dataSource = reactive({
  iconList: [{ url: '' }],
  bottomIconList: { pc: [{ url: '' }], mobile: [{ url: '' }] }
})

ThemeApi.getThemeConfig({ id: props.themeId }).then((res) => {
  Object.assign(dataSource, JSON.parse(res.imagesStr))
  console.log('dataSource>>>', dataSource)
})

const emit = defineEmits(['goback'])
const returnBack = () => {
  emit('goback', false)
}
</script>

<style scoped lang="scss">
.preview-content {
  height: calc(100% - 50px);
  position: relative;
  padding: 12px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  .preview {
    display: flex;
    height: 100%;
    flex-direction: column;
    position: relative;
    .theme-content {
      box-sizing: border-box;
      position: absolute;
      z-index: 99;
      top: 36px;
      left: 0;
      right: 0;
      bottom: 0;
      .title-icon,
      .btn-list {
        position: absolute;
      }
    }
    .title {
      font-size: 16px;
      font-weight: 380;
      line-height: 24px;
      text-align: center;
      color: #081225;
      margin-bottom: 12px;
    }
    &.pc {
      .theme-content {
        .title-icon {
          top: 13%;
          left: 52%;
          width: 13%;
        }
        .btn-list {
          display: flex;
          top: 62%;
          left: 29%;
          width: 59%;
          height: 6%;
          gap: 1%;
          .btn-item {
            flex: 1;
            display: flex;
            font-size: 12px;
            font-weight: 330;
            color: #ffecc8;
            align-items: center;
            justify-content: center;
            background-size: 100%;
          }
        }
      }
    }
    &.mobile {
      .theme-content {
        .title-icon {
          top: 24%;
          left: 32%;
          width: 37%;
        }
        .btn-list {
          display: grid;
          grid-template-columns: repeat(2, calc(50% - 18px));
          grid-row-gap: 6%;
          grid-column-gap: 8px;
          top: 48%;
          left: 6%;
          width: 96%;
          height: 8%;
          .btn-item {
            flex: 1;
            display: flex;
            font-size: 12px;
            font-weight: 330;
            color: #ffecc8;
            align-items: center;
            justify-content: center;
            background-size: 100%;
          }
        }
      }
    }
    .bg-image {
      border-radius: 12px;
      height: calc(100% - 36px);
      background-size: 100% 100%;
      border: 6px solid #e1e1e1;
    }
  }
}
</style>
