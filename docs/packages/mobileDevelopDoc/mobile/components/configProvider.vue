<template>
  <van-nav-bar title="configProvider" />

  <div class="h2">默认主题</div>
  <van-field name="rate" label="评分">
    <template #input>
      <van-rate v-model="value" />
    </template>
  </van-field>
  <van-field name="slider" label="滑块">
    <template #input>
      <van-slider v-model="value1" />
    </template>
  </van-field>
  <van-button style="margin-top: 8px" size="large" type="primary">提交</van-button>

  <div class="h2">定制主题</div>
  <van-config-provider :theme-vars="themeVars">
    <van-field name="rate" label="评分">
      <template #input>
        <van-rate v-model="value" />
      </template>
    </van-field>
    <van-field name="slider" label="滑块">
      <template #input>
        <van-slider v-model="value1" />
      </template>
    </van-field>
    <van-button style="margin-top: 8px" size="large" type="primary">提交</van-button>
  </van-config-provider>
</template>
<script setup>
import { ref } from 'vue'

const value = ref(3)

const value1 = ref(50)

const themeVars = {
  rateIconFullColor: "green",
  sliderActiveBackground: "green",
  buttonPrimaryBackground: "green",
  buttonPrimaryBorderColor: "green"
}
</script>
