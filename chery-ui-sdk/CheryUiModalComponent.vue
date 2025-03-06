<script setup lang="ts">
import {
  Button,
  Drawer,
  InputNumber,
  Popover,
  Slider,
  Switch,
  message,
  Input,
  Radio,
  FusedThemeConfig
} from '@design-middle-center/fuse-design-vue'
import { reactive, ref, watch, onBeforeMount } from 'vue'
import { Sketch } from '@ckpack/vue-color'
import 'vue3-colorpicker/style.css'
import { disable, enable } from 'darkreader'
import DraggableImage from './components/DraggableImage.vue'

const isShowModal = ref(false)
const showDarkModel = ref(false)
const formToken = reactive({ colorPrimary: '', fontSize: 14, borderRadius: 6, theme: 0 })
const showModal = (val) => {
  isShowModal.value = val
}
const theme = [{img: "https://static-resource-data.obs.cn-east-3.myhuaweicloud.com/design-middle-center/lightTheme222.png", title: '默认'},{img: "https://static-resource-data.obs.cn-east-3.myhuaweicloud.com/design-middle-center/darkTheme.png", title: '暗黑&nbsp;（实验性）'}]
const themeIndex = ref(0)
const colors = ['#0079FF','#5B54FF','#AC27A4','#FF2894','#F4001F','#FF7800']
const skinColor = ref('#0079FF')
const setRadioSize = () => {
   formToken.fontSize = +radiofontSize.value 
}
const changeColor = (color:string) => {
  skinColor.value = color
  formToken.colorPrimary = color
}
const radiofontSize = ref<string>('14')
watch(
  () => formToken.colorPrimary,
  (newVal) => {
    console.log(newVal)
  },
  { deep: true, immediate: true }
)
// 0 默认 1 暗黑模式
const toogleDarkMode = (e) => {
  if (e == 0) {
    themeIndex.value = 0
    formToken.theme = 0
  } else {
    themeIndex.value = 1
    formToken.theme = 1
    
  }
}

const darkMode = () => {
  if(themeIndex.value === 1) {
    enable({
      brightness: 200,
      contrast: 100,
      sepia: 0
    })
  } else {
    disable()
  }
}

const save = () => {
  const { colorPrimary } = formToken
  const finalConfig = {
    ...formToken,
    colorPrimary: typeof colorPrimary === 'object' ? colorPrimary.hex8 : colorPrimary
  }
  darkMode()
  localStorage.setItem('fuseDesignThemeConfig', JSON.stringify(finalConfig))
  message.success('保存成功')
  showModal(false)
}

const reset = () => {
  const defaultConfig = JSON.stringify({ colorPrimary: '#0079FF', fontSize: 14, borderRadius: 6, theme: 0 })
  setSkinConfig(defaultConfig, false)
}

const setSkinConfig = (configObj, isPublish) => {
  if(configObj) {
    const getThemeConfig = JSON.parse(configObj)
    if(isPublish) {
      toogleDarkMode(getThemeConfig.theme)
      darkMode()
    } else {
      toogleDarkMode(getThemeConfig.theme)
    }
    skinColor.value = getThemeConfig.colorPrimary
    radiofontSize.value = `${getThemeConfig.fontSize}`
    formToken.borderRadius = getThemeConfig.borderRadius
    formToken.fontSize = getThemeConfig.fontSize
    formToken.colorPrimary = getThemeConfig.colorPrimary
  }
}

onBeforeMount(() => {
  const configObj = localStorage.getItem("fuseDesignThemeConfig")
  setSkinConfig(configObj, true)
})
</script>

<template>
  <FusedThemeConfig :theme="{ cssVar: { key: 'themeConfig' },}">
    <div>
      <DraggableImage @showModal="showModal(true)"></DraggableImage>
      <Drawer v-model:open="isShowModal" @close="showModal(false)" title="主题配置" class="panel-wrap" rootClassName="skin-panel-wrap">
        <div class="token-panel-pro-token-item-seed">
          <div class="color-title">主题色</div>
          <div class="token-panel-pro-token-list-seed-block">
            <div class="theme-content" @click="toogleDarkMode(index)" v-for="(item, index) in theme" :key="index">
              <div :class="{'themeActive': themeIndex == index}" class="theme-border">
                <img :src="item.img" alt="" class="theme">
              </div>
              <h5 v-html="item.title"></h5>
            </div>
          </div>
        </div>
        <div class="token-panel-pro-token-item-seed">
            <div class="color-title">主色</div>
            <div class="">
              <div class="color-content">
                <div 
                  class="color-bg" 
                  :class="{'color-bg-active': skinColor === color }" 
                  v-for="color in colors" 
                  :key="color"
                  :style="{background: color}"
                  @click="changeColor(color)">
                </div>
                <Popover placement="bottomRight" trigger="click">
                  <template #content>
                    <Sketch v-model="formToken.colorPrimary" />
                  </template>
                  <div @click.stop="changeColor('')" :class="{'color-bg-active': skinColor == ''}">
                    <img src="./images/colorPanel.png" alt="" class="color-panel">
                  </div>
                </Popover>
              </div>
              <Input v-model:value="skinColor" placeholder="" class="mt-12 color-input" />
            </div>
        </div>
        <div class="token-panel-pro-token-item-seed">
          <div class="color-title">圆角</div>
          <div class="flex-align-center">
            <Slider
              style="width: 154px"
              v-model:value="formToken.borderRadius"
              :min="1"
              :max="20"
            ></Slider>
            <!-- <InputNumber v-model:value="formToken.borderRadius" prefix="px" /> -->
            <Input v-model:value="formToken.borderRadius" placeholder="" class="size-input" suffix="px" />
          </div>
        </div>
        <div class="token-panel-pro-token-item-seed">
          <div class="color-title">字体大小</div>
          <div class="flex-align-center">
            <Radio.Group v-model:value="radiofontSize" name="radioGroup" @change="setRadioSize">
              <Radio value="14">默认</Radio>
              <Radio value="24">大号</Radio>
              <Radio value="12">小号</Radio>
            </Radio.Group>
            <Input v-model:value.number="formToken.fontSize" placeholder="" class="size-input" suffix="px" />
          </div>
        </div>
        <template v-slot:footer>
          <Button @click="save" type="primary">发布</Button>
          <Button @click="reset" class="button-reset">重置</Button>
        </template>
      </Drawer>
    </div>
  </FusedThemeConfig>
</template>

<style scoped>

.token-panel-pro-token-item-seed {
  padding-top: ;
  /* display: flex; */
  margin-bottom: 24px;
  /* align-content: center;
  width: 100%;
  justify-content: space-between; */
}
.color-title {
  line-height: 32px;
  font-size: 16px;
  font-weight: 380;
  color: #3D3D3D;
}
.flex-align-center {
  display: flex;
  align-items: center;
  margin-top: 20px;
}
.theme-config-color-container {
  width: 32px;
  cursor: pointer;
  height: 32px;
  border-radius: 4px;
  box-shadow:
    rgba(0, 0, 0, 0.2) 0px 2px 3px -1px,
    rgba(0, 0, 0, 0.09) 0px 0px 0px 1px inset;
}
.theme-config-color-text {
  font-size: 14px;
  color: rgba(0, 0, 0, 0.7);
  display: inline-block;
  margin-right: 8px;
}
body {
  --parimary-color: #ff0000;
}

.btn {
  background-color: var(--parimary-color);
}
.token-panel-pro-token-list-seed-block {
  display: flex;
  margin-top: 12px;
}
.theme-content {
  text-align: center;
  .theme {
    width: 58px;
    height: 44px;
    object-fit: cover;
  }
  > h5 {
    font-size: 12px;
    font-weight: 305;
    color: #3D3D3D;
    line-height: 1.4;
    margin-top: 4px;
  }
  .themeActive {
    box-shadow: 0 0 0 2px #1677ff;
    /* border: 2px solid #1677ff; */
    border-radius: 2px;
    transform: none !important;
  }
  .theme-border {
    width: 58px;
    height: 44px;
    transition: all 0.3s;
    cursor: pointer !important;
    margin-left: auto;
    margin-right: auto;
  }
  .theme-border:hover{
    transform: scale(1.1);
  }
}
.theme-content:first-child {
  margin-right: 16px;
}
.color-content {
  margin-top: 12px;
  display: flex;
  margin-left: 6px;
}
.color-bg {
  position: relative;
  cursor: pointer;
  background: #0079FF;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  margin-right: 12px;
  transition: all 0.1s;
}
.color-bg-active::before {
  content: "";
  position: absolute;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  box-shadow: 0 0 0 2px #fff, 0 0 0 6px #0079FF;
}
.color-panel {
  width: 20px;
  height: 20px;
  position: relative;
}
.mt-12 {
  margin-top: 12px;
}
.color-input {
  height: 28px;
  color: rgba(8, 18, 37, 0.88);
  font-size: 14px;
  font-family: MiSans-normal;
  width: 100%;
  border: 1px solid #D9D9D9;
  text-align: center;
}
.size-input {
  width: 64px;
  height: 28px;
  border: 1px solid #D9D9D9;
  color: rgba(8, 18, 37, 0.88);
  font-size: 14px;
  margin-left: 8px;
} 
.ant-radio-wrapper {
  margin-inline-end: 0 !important;
}
.button-reset {
  margin-left: 12px;
}
</style>
<style>
  .panel-wrap {
    font-family: MiSans-normal;
  }
  .panel-wrap .ant-drawer-header {
    height: 86px;
    min-height: 86px;
    align-items: end;
    padding-bottom: 10px;
  }
  .panel-wrap .ant-drawer-title {
    font-size: 14px;
    font-weight: 520;
  }
  .panel-wrap .ant-drawer-close {
    color: #A8A6B2;
  }
  .panel-wrap .ant-drawer-body {
    padding-top: 26px !important;
  }
  .skin-panel-wrap .ant-drawer-content-wrapper {
    width: 282px !important;
  }
  .panel-wrap .ant-slider .ant-slider-track {
    background-color: #7FCCFF !important;
  }
  .panel-wrap .ant-slider .ant-slider-handle::after {
    box-shadow: 0 0 0 2px #91c5ff !important;
    width: 9px !important;
    height: 9px !important;
  }
  .panel-wrap .ant-slider-horizontal .ant-slider-track {
    height: 3px !important;
  }
  .panel-wrap .ant-radio-wrapper span.ant-radio+* {
    font-size: 12px;
    font-weight: 305;
    color: #3D3D3D;
  }
  .panel-wrap .ant-radio-wrapper span.ant-radio+* {
    padding-inline-start: 6px !important;
  }
</style>