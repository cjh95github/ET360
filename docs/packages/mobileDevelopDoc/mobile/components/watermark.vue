<template>
  <van-nav-bar title="watermark" />

  <div class="h2">文字水印</div>
  <div class="water-wrapper">
    <van-watermark content="FuseDM" :full-page="false" />
  </div>

  <div class="h2">图片水印</div>
  <div class="water-wrapper">
    <van-watermark :image="image" opacity="0.9" :full-page="false" />
  </div>

  <div class="h2">自定义间隔</div>
  <div class="water-wrapper">
    <van-watermark content="FuseDM" :gap-x="30" :gap-y="10" :full-page="false" />
  </div>

  <div class="h2">自定义倾斜角度</div>
  <div class="water-wrapper">
    <van-watermark content="FuseDM" :full-page="false" rotate="22" />
  </div>

  <div class="h2">显示范围</div>
  <div class="water-wrapper">
    <van-button type="primary" @click="isFullPage = !isFullPage">切换</van-button>
    <van-watermark content="FuseDM" :full-page="isFullPage" />
  </div>

  <div class="h2">HTML 水印</div>
  <div class="water-wrapper">
    <van-watermark :width="150" :full-page="false">
      <template #content>
        <div style="background: linear-gradient(45deg, #000 0, #000 50%, #fff 50%)">
          <p style="mix-blend-mode: difference; color: #fff">FuseDM watermark</p>
        </div>
      </template>
    </van-watermark>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import image from '../../../../.vitepress/public/logo.png'

const isFullPage = ref(false)
</script>

<style lang="scss" scoped>
.water-wrapper {
  width: 100%;
  height: 150px;
  background-color: white;
  position: relative;
}
</style>
