<template>
  <div class="footer">
    <div class="container">
      <div class="design" v-for="(item, index) in footerList" :key="index">
        <p class="mainTitle" v-if="item.mainTitle" @click="toggleItem(index)">
          <span class="word">{{ item.mainTitle }}</span>
          <span class="arrow" :class="{ rotate_180: unfolderArr.indexOf(index) > -1 }"></span>
        </p>
        <div
          class="subList"
          :class="{ active: unfolderArr.indexOf(index) > -1 }"
          v-if="item.subTitleList"
        >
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
    <div class="contact">
      <img src="../assets/images/feishu.png" class="feishu"></img>
      <p class="words">飞书扫码加入群聊</p>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { message } from '@design-middle-center/fuse-design-vue'
import { footerList as _footerList } from './data.js'
const footerList = ref(_footerList)
const unfolderArr = reactive([])

const toggleItem = (index) => {
  const postion = unfolderArr.indexOf(index)
  if (postion > -1) unfolderArr.splice(postion, 1)
  else unfolderArr.push(index)
  console.log('toggleItem:', unfolderArr)
}

const goPage = (item) => {
  if (item.alertInfo) {
    message.info({
      content: item.alertInfo,
      duration: 3,
      icon: ' ',
      prefixCls: 'my-message'
    })
  } else if (item.url) {
    location.href = item.url
  }
}
</script>

<style scoped lang="scss" src="./footerMobile.scss"></style>
