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
          <a
            class="subItem"
            :class="[sub.disable ? 'disable' : 'active']"
            v-for="(sub, k) in item.subTitleList"
            @click="goPage(sub)"
            :key="k"
            >{{ sub.title }}</a
          >
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { h, ref } from 'vue'
import { message } from '@design-middle-center/fuse-design-vue'
import { ExclamationCircleOutlined } from '@ant-design/icons-vue'
const isDev = process.env.NODE_ENV === 'development'
const HOST_URL = import.meta.env.VITE_HOST_URL
console.log('isDev', isDev)
//设计
const pricipleUrl = isDev
  ? `${HOST_URL}/vitePress/designDoc/border.html`
  : `${HOST_URL}/vitePress/designDoc/border.html`
const formatUrl = isDev ? `${HOST_URL}/vitePress/designDoc/` : `${HOST_URL}/vitePress/designDoc/`

//生态产品
const designUrl = isDev ? `${HOST_URL}/vitePress/developDoc` : `${HOST_URL}/vitePress/developDoc`
const skinUrl = isDev ? `${HOST_URL}/themeConfigPage` : `${HOST_URL}/themeConfigPage`
const editorUrl = isDev ? `${HOST_URL}/bannerEditor/#` : `${HOST_URL}/bannerEditor/#`

//资源
const web_mastergo_url = isDev
  ? 'https://mastergo.com/goto/GF1GGVtw?page_id=2565:147804&file=137376088182701'
  : 'https://mastergo.com/goto/GF1GGVtw?page_id=2565:147804&file=137376088182701'
const mobile_mastergo_url = isDev
  ? 'https://mastergo.com/goto/GF1FQ73g?page_id=0:92&file=119802558162705'
  : 'https://mastergo.com/goto/GF1FQ73g?page_id=0:92&file=119802558162705'
const icon_mastergo_url = isDev
  ? 'https://mastergo.com/goto/GF1Hkx5G?page_id=1:4723&file=150236202454308'
  : 'https://mastergo.com/goto/GF1Hkx5G?page_id=1:4723&file=150236202454308'

const footerList = ref([
  {
    mainTitle: '设计',
    subTitleList: [
      {
        title: '设计原则',
        url: pricipleUrl
      },
      {
        title: '设计规范',
        url: formatUrl
      }
    ]
  },
  {
    mainTitle: '生态产品',
    subTitleList: [
      {
        title: 'Fuse.Design',
        url: designUrl,
        disable: false
      },
      {
        title: 'Fuse.Skin',
        url: skinUrl,
        disable: false
      },
      {
        title: 'Fues.Promote',
        disable: true
      },
      {
        title: 'Fues.Editor',
        url: editorUrl,
        disable: true
      }
    ]
  },
  {
    mainTitle: '资源',
    subTitleList: [
      {
        title: 'Web 组件库 MasterGo资源',
        url: web_mastergo_url
      },
      {
        title: 'Mobile 组件库 MasterGo资源',
        url: mobile_mastergo_url
      },
      {
        title: '图标 MasterGo资源',
        url: icon_mastergo_url
      }
    ]
  }
])

// const router = useRouter()

const goPage = (item) => {
  if (item.disable) {
    // message.info({
    //   content: '正在研发中，敬请期待!',
    //   icon: h(ExclamationCircleOutlined, {
    //     style: {
    //       color: 'black' // 设置图标颜色为黑色
    //     }
    //   })
    // })
    return
  } else if (item.url) {
    location.href = item.url
  }
}
</script>

<style scoped lang="scss" src="./footer.scss"></style>
