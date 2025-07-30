<template>

  <div class="unity-header">
    <div class="unity-header--wrap">
      <img :src="bigTitle" alt="" class="unity-header--img">
      <div class="unity-header--content">
        <h5 v-for="(item, index) in carList" :class="{ 'light': activeIndex == index }"
          class="unity-header--content--item">{{ item }}</h5>
      </div>
      <img :src="back" alt="" class="header-back" @click="goHome">

     

     <Drawer @callBMethod="handleCallModel"/>

    </div>

  </div>
  <J8Model class="car-page" ref="J8ModelRef" />
</template>
<script lang="ts" setup>
import { ref, onMounted, onBeforeMount } from "vue";
import J8Model from '@/components/J8Model/index.vue';
import Drawer from '@/views/3DCar/drawer.vue';
import { useRouter } from 'vue-router';
const router = useRouter();
import back from '@/assets/images/common/back.svg';
import bigTitle from '@/assets/images/common/bigTitle.png';
//import type J8ModelIns from '@/components/J8Model/index.vue';
//import type { J8ModelIns } from '@/components/J8Model/index.vue';


const activeIndex = ref(0);

const carList = ['3D 看车', '3D可视化', 'AR看车', 'AR游戏', '3D手势交互']
// 获取ComponentB的引用
const J8ModelRef = ref<InstanceType<typeof J8Model>>();

const goHome = () => {
  const HOST_URL = import.meta.env.VITE_HOST_URL
  location.href = HOST_URL
}

const handleCallModel = () => {
  console.log('Received model from drawer:');
   if (!J8ModelRef.value) return;
  J8ModelRef.value.setShotScreen()
  // You can handle the model data here if needed
}

onMounted(() => {
  setTimeout(() => {
    const bottomFont = document.querySelector('.copyright');
    bottomFont.style.display = 'none';
  }, 500)
});




onBeforeMount(() => {
  document.documentElement.style.fontSize = 'unset';
})
</script>
<style scoped lang="scss">
.flex {
  display: flex;
}

.items-end {
  align-items: flex-end;
}



.demo-info {
  margin-top: 30px;
  font-size: 14px;
  color: #666;
  line-height: 1.6;
}

.selected-info {
  margin-top: 20px;
  padding: 15px;
  background-color: #f8f9fa;
  border-radius: 6px;
  font-size: 14px;
}

.car-page {
  width: 100%;
  height: 100vh;
  background: rgba(0, 0, 0, 0.9);
  overflow: hidden;
}

.unity-header {
  position: fixed;
  padding-left: 56px;
  padding-right: 56px;
  width: 100%;
  z-index: 10;

  &--img {
    height: 19px;
    width: 140.5px;
    object-fit: cover;
  }

  &--wrap {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 20.5px;
  }

  &--title {
    color: #FFFFFF;
    font-family: 'MiSans-Bold';
    font-size: 18px;
    font-weight: 520;
    padding-right: 12px;
  }

  &--subtitle {
    color: rgba(255, 255, 255, 0.8);
    ;
    font-family: MiSans;
    font-weight: 380 !important;
    border-left: 1px solid rgba(255, 255, 255, 0.7);
    padding-left: 12px;
    font-size: 16px;
  }

  &--content {
    color: #A5A5A5;
    font-size: 14px !important;
    font-weight: 330;
    font-family: 'MiSans-Regular';
    display: flex;

    &--item {
      margin-right: 60px;
      cursor: not-allowed;
      font-size: 14px !important;
    }
  }

  .light {
    color: #FFFFFF;
    border-bottom: 2px solid #fff;
    padding-bottom: 2px;
    cursor: pointer;
    opacity: 1;
  }
}

.header-back {
  width: 18px;
  height: 18px;
  cursor: pointer;
}
</style>