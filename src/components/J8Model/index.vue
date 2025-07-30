<template>
  <div class="unity-3D-car">
    <KeepAlive :includes="['BaseAppearance', 'BaseInterior', 'BaseCarMode']">
      <component 
        ref="BaseModelRef"
        :is="activeComponent" 
        :key="activeTab" 
        :video-url="activeVideoUrl" 
      />
    </KeepAlive>
    <!-- 控制区 -->
    <div class="controller-bar">
      <!-- 颜色 -->
      <template v-if="activeTab === 'appearance'">
        <div class="color-name">{{ activeColor?.en }}</div>
        <div class="color-list">
          <div 
            class="color-list--radius"
            v-for="color in colorList"
            :key="color.index"
            :style="{ background: color.value }"
            :class="{ 'circle-light': activeIndex === color.index }"
            @click="toggleColor(color.index)"
          ></div>
        </div>
      </template>
      <!-- 驾驶模式 -->
      <div 
        v-if="activeTab === 'mode'"
        class="drive-mode-wrap drive-mode">
        <img 
          :src="`${currentSwiperIndex < 3 ? arrow_dark : arrow_white}`" 
          class="drive-mode--img" 
          @click="toggleModeGroup('prev')"
          style="display: none;"
        />
        <Swiper 
          class="flex-1 overflow-hidden mx-[0.86rem] drive-mode--loop"
          init 
          ref="modeChangeRef"
          :slides-per-view="3"
          :slidesPerGroup="3"
          :simulate-touch="false"
          space-between="5%"
          :breakpoints="{
            '1600': {
              slidesPerView: 4,
              slidesPerGroup: 4
            }
          }"
        >
          <SwiperSlide
            v-for="(item, idx) in modeList"
            :key="idx"
          >
            <div class="drive-mode--item"
              @click="toggleMode(item)"
            >
              <img 
                :src="item.img"
                class="w48" 
              />
              <span class="text-16">{{ item.title }}</span>
              <div 
                class="drive-mode--line" 
                :class="{ 'showline': activeMode === item.title }"
              ></div>
            </div>
          </SwiperSlide>
        </Swiper>
        <img
          :src="currentSwiperIndex >= modeList.length - slidePreviewCount ? arrow_dark : arrow_white"  
          class="w48" 
          @click="toggleModeGroup('next')"
          style="display: none;"
        />
      </div>
      <!-- 选择 -->
      <div class="tab-list">
        <div 
          class="tab-item"
          v-for="tab in tabLit"
          :key="tab.type"
        >
          <img 
            class="tab-item--img"
            :src="activeTab === tab.type ? tab.iconSelectedUrl : tab.iconUrl" 
            @click="toggleTab(tab.type)"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import { ref, computed, onMounted, onBeforeMount } from 'vue';
  import { Swiper, SwiperSlide } from 'swiper/vue';
  import 'swiper/swiper-bundle.css';
  import type BaseModel from './BaseAppearance.vue';
  import BaseAppearance from './BaseAppearance.vue';
  import BaseInterior from './BaseInterior.vue';
  import BaseCarMode from './BaseCarMode.vue';
  import appearance from '@/assets/images/model-icon/appearance.png';
  import appearance_selected from '@/assets/images/model-icon/appearance_selected.png';
  import interior from '@/assets/images/model-icon/interior.png';
  import interior_selected from '@/assets/images/model-icon/interior_selected.png';
  import mode from '@/assets/images/model-icon/mode.png';
  import mode_selected from '@/assets/images/model-icon/mode_selected.png';
  import arrow_dark from '@/assets/images/common/arrow_dark.svg';
  import arrow_white from '@/assets/images/common/arrow_white.svg';
  import eco from '@/assets/images/drive-mode/eco.png';
  import sand from '@/assets/images/drive-mode/sand.png';
  import road from '@/assets/images/drive-mode/off-road.png';
  import sport from '@/assets/images/drive-mode/sport.png';
  import snow from '@/assets/images/drive-mode/snow.png';
  import mud from '@/assets/images/drive-mode/mud.png';
  import nor from '@/assets/images/drive-mode/nor.png';

  defineOptions({
    name: 'J8Model'
  })

  type TabType = 'appearance' | 'interior' | 'mode'

  interface TabItem {
    iconUrl: string;
    iconSelectedUrl: string;
    type: TabType;
  }

  const colorList = [
    {
      name: '橄榄灰',
      en: 'Olive gray',
      value: '#5D717A',
      index: 0
    },
    {
      name: '新卡其白',
      en: 'New khaki white',
      value: '#BEBFC1',
      index: 1
    },
    {
      name: '碳晶黑',
      en: 'Carbon crystal black',
      value: '#3C3B3D',
      index: 2
    },
    {
      name: '铱泽银',
      en: 'Silver',
      value: '#8D9295',
      index: 3
    },
    {
      name: '海岩灰',
      en: 'Searock gray',
      value: '#819397',
      index: 4
    },
  ]

  const tabLit: TabItem[] = [
    {
      iconUrl: appearance,
      iconSelectedUrl: appearance_selected,
      type: 'appearance',
    },
    {
      iconUrl: interior,
      iconSelectedUrl: interior_selected,
      type: 'interior',
    },
    {
      iconUrl: mode,
      iconSelectedUrl: mode_selected,
      type: 'mode',
    },
  ]

  const modeList = [
    {img: eco,title: 'eco'},
    {img: sand,title: 'sand'},
    {img: road,title: 'off-road'},
    {img: nor,title: 'nor'},
    {img: sport,title: 'sport'},
    {img: snow,title: 'snow'},
    {img: mud,title: 'mud'},
  ]

  const activeTab = ref<TabType>('appearance');
  const activeMode = ref('eco');

  const BaseModelRef = ref<InstanceType<typeof BaseModel>>();
  const modeChangeRef = ref();
  const currentSwiperIndex = ref(0);
  const slidePreviewCount = ref(3)

  const activeIndex = ref(0);
  const activeColor = computed(() => {
    const findItem = colorList.find(item => item.index === activeIndex.value);
    return findItem || null;
  })
  const activeVideoUrl = computed(() => {
    return `https://cms-uat.obs.ap-southeast-1.myhuaweicloud.com/design-middle-center/${activeMode.value}.mp4`
    // const API_HOST = import.meta.env.VITE_HOST_URL
    // console.log(import.meta.env, 'import.meta.env=========');
    
    // return `${API_HOST}/videos/mode/${activeMode.value}.mp4`
  })

  const activeComponent = computed(() => {
    switch (activeTab.value) {
      case 'appearance':
        return BaseAppearance;
      case 'interior': 
        return BaseInterior;
      case 'mode': 
        return BaseCarMode;
    }
  })

  onMounted(() => {
    slidePreviewCount.value = window.innerWidth > 1600 ? 4 : 3;
  })
  onBeforeMount(() => {
    document.documentElement.style.fontSize = '100px';
  })

  const toggleColor = (idx: number) => {
    activeIndex.value = idx;
    if (!BaseModelRef.value) return;
    BaseModelRef.value.setColor(idx);
  }

  const setShotScreen = () => {
    if (!BaseModelRef.value) return;
    BaseModelRef.value.setShotScreen();
  }

  const toggleTab = (data: TabType) => {
    activeTab.value = data;
    if (activeTab.value !== 'mode') {
      currentSwiperIndex.value = 0;
    }
  }

  const toggleMode = (mode: string) => {
    activeMode.value = mode.title;
  }

  const toggleModeGroup = (type: 'next' | 'prev') => {
    if (!modeChangeRef.value) return;
    const swiperInst = modeChangeRef.value.swiper;
    if (type === 'next') {
      swiperInst.slideNext();
    } else {
      swiperInst.slidePrev();
    }
    currentSwiperIndex.value = swiperInst.activeIndex;
    console.log('currentSwiperIndex', currentSwiperIndex.value, slidePreviewCount.value);
  }
  // 暴露方法和类型，供父组件调用
defineExpose({
  setShotScreen
});
</script>
<style scoped lang='scss'>
  .drive-mode-wrap {
    background: linear-gradient(to right, transparent, rgba(0, 0, 0, 0.7), transparent);
    color: #fff;
    font-size: .24rem;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 88.5%;
    height: .68rem;
    margin-left: auto;
    margin-right: auto;
  }
  .color-list {
    background: linear-gradient(to right, transparent, rgba(0, 0, 0, 0.7), transparent);
  }
  .drive-mode {
      &--img {
        width: .48rem;
        cursor: pointer;
        transform: translate(180);
      }
      &--loop {
        overflow: hidden;
        flex:1;
        margin-left: .86rem;
        margin-right: .86rem;
      }
      &--item {
        text-transform: uppercase;
        display: flex;
        justify-content: center;
        align-items: center;
        cursor: pointer;
        height: .68rem;
        position: relative;
      }
      .drive-mode--line {
        background-color: rgba(103, 176, 196,1);
        width: 100%;
        height: 3px;
        display: none;
        bottom: 0;
        position: absolute;
      }
  }
  .w48 {
    width: 0.48rem;
  }
  .text-16 {
    font-size: 0.16rem
  }
  .unity-3D-car {
    height: 100vh;
    position: relative;
    .controller-bar {
      color: #fff;
      width: 100%;
      padding-left: 1.08rem;
      padding-right: 1.08rem;
      position: absolute;
      bottom: 0.4rem;
      left: 0;
    }
    .color-name {
      font-size: 0.16rem;
      text-align: center;
    }
    .color-list {
      background: linear-gradient(90deg,transparent,rgba(0,0,0,.7),transparent);
      column-gap: 0.4rem;
      display: flex;
      justify-content: center;
      align-items: center;
      height: .68rem;
      margin-top: .16rem;
      &--radius {
        width: 0.3rem;
        height: 0.3rem;
        cursor: pointer;
        border-color: transparent;
        border-width: 2px;
        border-radius: 9999px;
      }
    }
    .circle-light {
      border: 2px solid #fff !important;
    }
  }
  .tab-list {
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: .28rem;
    height: 0.48rem;
    .tab-item {
      padding-left: .48rem;
      padding-right: .48rem;
      &--img {
        cursor: pointer;
        width: .48rem;
      }
    }
  }
  .showline {
    display: block !important;
  }
</style>