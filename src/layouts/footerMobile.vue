<template>
  <div class="footer">
    <div class="top">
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
    <div class="bottom">
      <div class="feishu"></div>
      <p class="words">飞书扫码加入群聊</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { footerList as _footerList } from './data.js'
const footerList = ref(_footerList)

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

<style scoped lang="scss" src="./footerMobile.scss"></style>
