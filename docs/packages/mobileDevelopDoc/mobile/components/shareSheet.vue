<template>
  <van-nav-bar title="shareSheet" />
  <div class="h2">基础用法</div>
  <van-cell title="显示分享面板" is-link @click="showShare = true" />
  <van-share-sheet
    v-model:show="showShare"
    title="立即分享给好友"
    :options="options"
    @select="onSelect"
  />

  <div class="h2">展示多行选项</div>
  <van-cell title="显示分享面板" is-link @click="showShare1 = true" />
  <van-share-sheet v-model:show="showShare1" title="立即分享给好友" :options="options1" />

  <div class="h2">自定义图标</div>
  <van-cell title="显示分享面板" is-link @click="showShare2 = true" />
  <van-share-sheet v-model:show="showShare2" title="立即分享给好友" :options="options2" />

  <div class="h2">展示描述信息</div>
  <van-cell title="显示分享面板" is-link @click="showShare3 = true" />
  <van-share-sheet
    v-model:show="showShare3"
    :options="options3"
    title="立即分享给好友"
    description="描述信息"
  />
</template>
<script setup>
import { ref } from 'vue'
import { showToast } from '@design-middle-center/fuse-design-mobile'

const showShare = ref(false)
const options = [
  { name: '微信', icon: 'wechat' },
  { name: '微博', icon: 'weibo' },
  { name: '复制链接', icon: 'link' },
  { name: '分享海报', icon: 'poster' },
  { name: '二维码', icon: 'qrcode' }
]
const onSelect = (option) => {
  showToast(option.name)
  showShare.value = false
}

const showShare1 = ref(false)
const options1 = [
  [
    { name: '微信', icon: 'wechat' },
    { name: '朋友圈', icon: 'wechat-moments' },
    { name: '微博', icon: 'weibo' },
    { name: 'QQ', icon: 'qq' }
  ],
  [
    { name: '复制链接', icon: 'link' },
    { name: '分享海报', icon: 'poster' },
    { name: '二维码', icon: 'qrcode' },
    { name: '小程序码', icon: 'weapp-qrcode' }
  ]
]

const showShare2 = ref(false)
const options2 = [
  {
    name: '名称',
    icon: 'https://fastly.jsdelivr.net/npm/@vant/assets/custom-icon-fire.png'
  },
  {
    name: '名称',
    icon: 'https://fastly.jsdelivr.net/npm/@vant/assets/custom-icon-light.png'
  },
  {
    name: '名称',
    icon: 'https://fastly.jsdelivr.net/npm/@vant/assets/custom-icon-water.png'
  }
]

const showShare3 = ref(false)
const options3 = [
  { name: '微信', icon: 'wechat' },
  { name: '微博', icon: 'weibo' },
  { name: '复制链接', icon: 'link', description: '描述信息' },
  { name: '分享海报', icon: 'poster' },
  { name: '二维码', icon: 'qrcode' }
]
</script>
