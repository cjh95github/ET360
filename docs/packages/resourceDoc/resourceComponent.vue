<script setup>
import { Button } from '@design-middle-center/fuse-design-vue'
const openResource = (index) => {
  //资源
  const url = [
    'https://mastergo.com/goto/GF1GGVtw?page_id=2565:147804&file=137376088182701',
    'https://mastergo.com/goto/GF1FQ73g?page_id=0:92&file=119802558162705',
    'https://mastergo.com/goto/GF1Hkx5G?page_id=1:4723&file=150236202454308'
  ]
  window.open(url[index], '_blank')
}
</script>

<template>
  <div class="resource-container">
    <div class="resource-item">
      <img class="item-img" src="/assets/resourceDoc/5.png" alt="" />
      <div class="item-main-text">
        <img src="/assets/resourceDoc/4.png" class="item-icon" alt="" />
        <span class="item-title">Web组件库 MasterGo资源</span>
      </div>
      <Button class="open-btn" @click="openResource(1)" type="primary">打开</Button>
    </div>
    <div class="resource-item">
      <img class="item-img" src="/assets/resourceDoc/6.png" alt="" />
      <div class="item-main-text">
        <img src="/assets/resourceDoc/4.png" class="item-icon" alt="" />
        <span class="item-title">Web组件库 MasterGo资源</span>
      </div>
      <Button class="open-btn" @click="openResource(2)" type="primary">打开</Button>
    </div>
    <div class="resource-item">
      <img class="item-img" src="/assets/resourceDoc/7.png" alt="" />
      <div class="item-main-text">
        <img src="/assets/resourceDoc/4.png" class="item-icon" alt="" />
        <span class="item-title">Web组件库 MasterGo资源</span>
      </div>
      <Button class="open-btn" @click="openResource(3)" type="primary">打开</Button>
    </div>
  </div>
</template>

<style scoped>
.open-btn {
  width: 100%;
  height: 32px;
}
.resource-container {
  width: 100%;
  max-width: 920px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.resource-item {
  max-width: 296px;
  width: 32.5%;
  padding: 16px;
  border-radius: 8px;
  background: #ffffff;
  box-sizing: border-box;
  border: 1px solid #e8eaec;
}
.item-img {
  display: block;
  width: 100%;
  margin-bottom: 20px;
}
.item-main-text {
  display: flex;
  width: 100%;
  margin-bottom: 20px;
  align-items: center;
}
.item-icon {
  width: 32px;
  height: 32px;
  margin-right: 8px;
}
.item-title {
  font-size: 14px;
  font-weight: 520;
  line-height: 24px;
  color: #000000;
}

:deep(.VPDoc .container) {
  max-width: 1440px !important;
}
</style>
<style>
.VPDoc.has-aside:not(.has-sidebar) .content {
  max-width: 920px !important;
  padding: 0 !important;
}
.VPDoc.has-aside:not(.has-sidebar) .aside {
  display: none !important;
}
.VPDoc .has-aside .content {
  max-width: 1440px !important;
}
</style>
