<template>
<div class="footer">
  <div class="left">
    <div class="feishu"></div>
    <p class="words">飞书扫码加入群聊</p>
  </div>
  <div class="right">
    <div class="design" v-for="(item, index) in footerList" :key="index">
      <p class="mainTitle" v-if="item.mainTitle">{{ item.mainTitle }}</p>
      <div class="subList" v-if="item.subTitleList">
        <a class="subItem" v-for="(sub, k) in item.subTitleList" :href="sub.url" :key="k">{{ sub.title }}</a>
      </div>
    </div>
  </div>
</div>
</template>

<script setup>
import { ref } from 'vue'

const isDev = process.env.NODE_ENV === 'development'
//设计
const pricipleUrl = isDev ? 'http://106.15.106.115/vitePress/designDoc/border.html' : 'http://106.15.106.115/vitePress/designDoc/border.html'
const formatUrl = isDev ? 'http://106.15.106.115/vitePress/designDoc/' : 'http://106.15.106.115/vitePress/designDoc/'

//生态产品
const designUrl = isDev ? 'http://106.15.106.115/vitePress/developDoc' : 'http://106.15.106.115/vitePress/developDoc'
const skinUrl = isDev ? 'http://106.15.106.115/themeConfigPage' : 'http://106.15.106.115/themeConfigPage'
const editorUrl = isDev ? 'http://106.15.106.115/bannerEditor/#' : 'http://106.15.106.115/bannerEditor/#'

//资源
const web_mastergo_url = isDev ? 'https://mastergo.com/goto/GF1GGVtw?page_id=2565:147804&file=137376088182701' : 'https://mastergo.com/goto/GF1GGVtw?page_id=2565:147804&file=137376088182701'
const mobile_mastergo_url = isDev ? 'https://mastergo.com/goto/GF1FQ73g?page_id=0:92&file=119802558162705' : 'https://mastergo.com/goto/GF1FQ73g?page_id=0:92&file=119802558162705'
const icon_mastergo_url = isDev ? 'https://mastergo.com/goto/GF1Hkx5G?page_id=1:4723&file=150236202454308' : 'https://mastergo.com/goto/GF1Hkx5G?page_id=1:4723&file=150236202454308'

const footerList = ref([
  {
    mainTitle: '设计',
    subTitleList: [
      {
        title: "设计原则",
        url: pricipleUrl
      },
      {
        title: "设计规范",
        url: formatUrl
      }
    ]
  },
  {
    mainTitle: '生态产品',
    subTitleList: [
      {
        title: "Fuse.Design",
        url: designUrl
      },
      {
        title: "Fuse.Skin",
        url: skinUrl
      },
      {
        title: "Fues.Promote"
      },
      {
        title: "Fues.Editor",
        url: editorUrl
      }
    ]
  },
  {
    mainTitle: '资源',
    subTitleList: [
      {
        title: "Web 组件库 MasterGo资源",
        url: web_mastergo_url
      },
      {
        title: "Mobile 组件库 MasterGo资源",
        url: mobile_mastergo_url
      },
      {
        title: "图标 MasterGo资源",
        url: icon_mastergo_url
      }
    ]
  }
])

// const router = useRouter()

// const goPage = (item) => {
//   if (item.path === '/componentLibPage') {
//     if (process.env.NODE_ENV === 'development') {
//       location.href = 'http://localhost:5174/vitePress/developDoc/'
//     } else {
//       location.href = location.origin + '/vitePress/developDoc/'
//     }
//   } else if (item.path === '/bannerConfigPage') {
//     location.href = location.origin + '/bannerEditor'
//   } else {
//     router.push(item?.path || '/')
//   }
// }
</script>

<style scoped lang="scss" src="./footer.scss"></style>
