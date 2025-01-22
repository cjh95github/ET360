<template>
<div class="footer">
  <div class="left">

  </div>
  <div class="right">
    <div class="design" v-for="(item, index) in footerList" :key="index">
      <p class="mainTitle" v-if="item.mainTitle">{{ item.mainTitle }}</p>
      <div class="subList" v-if="item.subTitleList">
        <p class="subItem" v-for="(sub, k) in item.subTitleList" :key="k">{{ sub.title }}</p>
      </div>
    </div>
  </div>
</div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const footerList = ref([
  {
    mainTitle: '设计',
    subTitleList: [
      {
        title: "设计原则"
      },
      {
        title: "设计规范"
      }
    ]
  },
  {
    mainTitle: '生态产品',
    subTitleList: [
      {
        title: "Fuse.Design"
      },
      {
        title: "Fuse.Skin"
      },
      {
        title: "Fues.Promote"
      },
      {
        title: "Fues.Editor"
      }
    ]
  },
  {
    mainTitle: '资源',
    subTitleList: [
      {
        title: "Web 组件库 MasterGo资源"
      },
      {
        title: "Mobile 组件库 MasterGo资源"
      },
      {
        title: "图标 MasterGo资源"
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
