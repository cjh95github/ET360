<!--
 * @Author: panchen panchen1@mychery.com
 * @Date: 2025-04-02 08:50:30
 * @LastEditors: panchen panchen1@mychery.com
 * @LastEditTime: 2025-04-09 13:54:34
 * @Description: 
-->
<template>
  <div class="bottom">
    <div class="bottom-icons">
      <div class="icon-item" v-for="(icon, index) in bottomIcons.default" :key="icon.key">
        <img class="icom-image" :src="getIconSrc(index)" />
        <span class="icon-name"> {{ icon.text }}</span>
      </div>
    </div>
    <img class="foreground-image" :src="getAssetsFile('images/preview/navigator.png')" />
  </div>
</template>

<script setup lang="ts">
import { getAssetsFile } from '@/utils/util.js'
import { onBeforeMount } from 'vue'

const props = defineProps<{
  bottomIconList: object
  actived: string
  icons?: object
}>()

// 底部默认图标
const bottomIcons = {
  default: [
    {
      key: 'index-default',
      text: '首页',
      url: [{ url: getAssetsFile('images/preview/icar/icon/icon-index.png') }]
    },
    {
      key: 'mall-default',
      text: '商城',
      url: [{ url: getAssetsFile('images/preview/icar/icon/icon-mall.png') }]
    },
    {
      key: 'buyCar-default',
      text: '购车',
      url: [{ url: getAssetsFile('images/preview/icar/icon/icon-buyCar.png') }]
    },
    {
      key: 'carControl-default',
      text: '车控',
      url: [{ url: getAssetsFile('images/preview/icar/icon/icon-carControl.png') }]
    },
    {
      key: 'service-default',
      text: '服务',
      url: [{ url: getAssetsFile('images/preview/icar/icon/icon-service.png') }]
    },
    {
      key: 'my-default',
      text: '我的',
      url: [{ url: getAssetsFile('images/preview/icar/icon/icon-my.png') }]
    }
  ],
  actived: [
  {
      key: 'index-actived',
      text: '首页',
      url: [{ url: getAssetsFile('images/preview/icar/icon/icon-index-actived.png') }]
    },
    {
      key: 'mall-actived',
      text: '商城',
      url: [{ url: getAssetsFile('images/preview/icar/icon/icon-mall-actived.png') }]
    },
    {
      key: 'buyCar-actived',
      text: '购车',
      url: [{ url: getAssetsFile('images/preview/icar/icon/icon-buyCar-actived.png') }]
    },
    {
      key: 'carControl-actived',
      text: '车控',
      url: [{ url: getAssetsFile('images/preview/icar/icon/icon-carControl-actived.png') }]
    },
    {
      key: 'service-actived',
      text: '服务',
      url: [{ url: getAssetsFile('images/preview/icar/icon/icon-service-actived.png') }]
    },
    {
      key: 'my-actived',
      text: '我的',
      url: [{ url: getAssetsFile('images/preview/icar/icon/icon-my-actived.png') }]
    }
  ]
}

const getIconSrc = (index) => {
  const key = bottomIcons.default[index].key
  const keyPage = key.split('-')[0]
  if (keyPage === props.actived) {
    return bottomIcons.actived[index].url[0]?.url
  }
  return bottomIcons.default[index].url[0]?.url
}

onBeforeMount(() => {
  if (props.bottomIconList) {
    // 本地调试时使用深拷贝避免数据污染 实际场景每次都从接口查数据的话 应该没有这个问题
    const bottomIconList = JSON.parse(JSON.stringify(props.bottomIconList))
    Object.assign(bottomIcons, bottomIconList)
  }

  // 爱车和购车图标2选1
  if (props.actived === 'carControl') {
    bottomIcons.default.splice(2, 1)
    bottomIcons.actived.splice(2, 1)
  } else {
    bottomIcons.default.splice(3, 1)
    bottomIcons.actived.splice(3, 1)
  }
})
</script>

<style lang="scss" scoped>
.bottom {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  .bottom-icons {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 20px;
    display: flex;
    padding: 8px 20px;
    justify-content: space-between;
    .icon-item {
      cursor: pointer;
      display: flex;
      flex-direction: column;
      .icom-image {
        width: 24px;
      }
      .icon-name {
        font-size: 12px;
        transform: scale(0.9);
      }
    }
  }
  .foreground-image {
    width: 100%;
    border-bottom-left-radius: 6px;
    border-bottom-right-radius: 6px;
  }
}
</style>
