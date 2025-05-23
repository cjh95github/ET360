<template>
  <van-nav-bar title="floatingPanel" />
  <van-tabs v-model:active="active">
    <van-tab title="基础用法">
      <van-floating-panel>
        <van-cell-group>
          <van-cell v-for="i in 26" :key="i" :title="String.fromCharCode(i + 64)" size="large" />
        </van-cell-group>
      </van-floating-panel>
    </van-tab>
    <van-tab title="自定义锚点">
      <van-floating-panel v-model:height="height" :anchors="anchors">
        <div style="text-align: center; padding: 15px">
          <p>面板显示高度 {{ height.toFixed(0) }} px</p>
        </div>
      </van-floating-panel>
    </van-tab>
    <van-tab title="头部拖拽">
      <van-floating-panel :content-draggable="false">
        <div style="text-align: center; padding: 15px">
          <p>内容不可拖拽</p>
        </div>
      </van-floating-panel>
    </van-tab>
  </van-tabs>
</template>
<script setup>
import { ref } from 'vue'
const active = ref(0)

const anchors = [100, Math.round(0.4 * window.innerHeight), Math.round(0.7 * window.innerHeight)]
const height = ref(anchors[0])
</script>
