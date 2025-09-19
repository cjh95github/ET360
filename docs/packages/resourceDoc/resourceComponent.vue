<script setup>
const openResource = (index) => {
  //资源
  const url = [
    'https://mastergo.com/goto/MLjRTJTN?page_id=2565:147804&file=136984977843337',
    'https://mastergo.com/goto/MLjXqXUL?page_id=0:2&layer_id=106:25529&file=134360733411810',
    'https://mastergo.com/goto/GF1Hkx5G?page_id=1:4723&file=150236202454308',
    'https://static-resource-data.obs.cn-east-3.myhuaweicloud.com/design-middle-center/%E4%B8%9A%E5%8A%A1%E7%B3%BB%E7%BB%9FPC%E9%80%9A%E7%94%A8%E7%BB%84%E4%BB%B6.rplib',
    'https://static-resource-data.obs.cn-east-3.myhuaweicloud.com/design-middle-center/%E4%B8%9A%E5%8A%A1%E7%B3%BB%E7%BB%9FAPP%E9%80%9A%E7%94%A8%E7%BB%84%E4%BB%B6.rplib'
  ]
  window.open(url[index], '_blank')
}
</script>

<template>
  <div class="resource-container">
    <div class="resource-item">
      <img class="item-img" src="/assets/resourceDoc/5.webp" alt="" />
      <div class="item-main-text">
        <img src="/assets/resourceDoc/4.png" class="item-icon" alt="" />
        <span class="item-title">B端Web组件库 MasterGo资源</span>
      </div>
      <a-button type="primary" class="open-btn" @click="openResource(0)">打开</a-button>
    </div>
    <div class="resource-item">
      <img class="item-img" src="/assets/resourceDoc/6.webp" alt="" />
      <div class="item-main-text">
        <img src="/assets/resourceDoc/4.png" class="item-icon" alt="" />
        <span class="item-title">B端Mobile组件库 MasterGo资源</span>
      </div>
      <a-button type="primary" class="open-btn" @click="openResource(1)">打开</a-button>
    </div>
    <div class="resource-item">
      <img class="item-img" src="/assets/resourceDoc/7.webp" alt="" />
      <div class="item-main-text">
        <img src="/assets/resourceDoc/4.png" class="item-icon" alt="" />
        <span class="item-title">图标 MasterGo资源</span>
      </div>
      <a-button type="primary" class="open-btn" @click="openResource(2)">打开</a-button>
    </div>
    <div class="resource-item">
      <img class="item-img" src="/assets/resourceDoc/8.webp" alt="" />
      <div class="item-main-text">
        <img src="/assets/resourceDoc/4.png" class="item-icon" alt="" />
        <span class="item-title">B端Web Axure元件库资源</span>
      </div>
      <a-button type="primary" class="open-btn" @click="openResource(3)">下载</a-button>
    </div>
    <div class="resource-item">
      <img class="item-img" src="/assets/resourceDoc/8.webp" alt="" />
      <div class="item-main-text">
        <img src="/assets/resourceDoc/4.png" class="item-icon" alt="" />
        <span class="item-title">B端Web Axure元件库资源</span>
      </div>
      <a-button type="primary" class="open-btn" @click="openResource(4)">下载</a-button>
    </div>
  </div>
</template>

<style scoped>
.open-btn {
  color: #fff;
  background-color: #1677ff;
  box-shadow: 0 2px 0 rgba(5, 145, 255, 0.1);
  width: 100%;
  height: 32px;
}
.open-btn:hover {
  background-color: #4096ff;
}
.resource-container {
  width: 100%;
  max-width: 920px;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  justify-content: flex-start;
}
.resource-item {
  max-width: 296px;
  width: 32%;
  margin-right: 1%;
  margin-bottom: 1%;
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
