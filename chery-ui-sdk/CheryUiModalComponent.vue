<script setup lang="ts">
import {
  Button,
  Drawer,
  Modal,
  Popover,
  Slider,
  Switch,
  message,
  Input,
  InputNumber,
  Radio,
  FusedThemeConfig
} from '@design-middle-center/fuse-design-vue'
import { reactive, ref, watch, onBeforeMount, computed } from 'vue'
import { Sketch } from '@ckpack/vue-color'
import { generate } from '@ant-design/colors'
import 'vue3-colorpicker/style.css'
import { disable, enable } from 'darkreader'
import DraggableImage from './components/DraggableImage.vue'
import { useLang } from './components/lang'
const { t, setLocale, locale } = useLang()

const props = defineProps({
  options: {
    type: Object,
    default: () => {}
  }
})
const isShowModal = ref(false)
const openConfirmModal = ref(false)
const showDarkModel = ref(!props.options.closeDarkMode)
const showSizeOption = ref(!props.options.closeSizeOption)
const showFontOption = ref(!props.options.closeFontOption)
const showBorderOption = ref(!props.options.closeBorderOption)
const showFontFamilyOption = ref(!props.options.closeFontFamilyOption)
const formToken = reactive({
  colorPrimary: '#165DFF',
  theme: 0,
  paddingSizeStep: 4,
  marginSizeStep: 4,
  sizeUnit: 4,
  tableLineHeight: 42,
  fontSize: 14,
  tableFontSize: 14,
  borderRadius: 2,
  hideHeader: false,
  locale: 'zh',
  fontFamilyConfig: 1
})
const showModal = (val) => {
  isShowModal.value = val
}
const theme = [
  {
    img: 'https://static-resource-data.obs.cn-east-3.myhuaweicloud.com/design-middle-center/sun-theme.svg',
    title: 'defaultTheme'
  },
  {
    img: 'https://static-resource-data.obs.cn-east-3.myhuaweicloud.com/design-middle-center/moon-theme.svg',
    title: 'dark'
  }
]
const themeIndex = ref(0)
const colors = ['#165DFF', '#5B54FF', '#AC27A4', '#FF2894', '#F4001F', '#FF7800']
const skinColor = ref('#165DFF')
const colorComputed = computed(() => {
  const { colorPrimary } = formToken
  return typeof colorPrimary === 'object' ? colorPrimary.hex8 : colorPrimary
})
const setRadioSize = () => {
  formToken.fontSize = +radiofontSize.value
}
const setPrimaryThemeSeries = (color) => {
  const colorPlatte = generate(color)
  const list = [
    {
      title: '主色浅色背景色',
      key: 'colorPrimaryBg'
    },
    {
      title: '主色浅色背景悬浮态',
      key: 'colorPrimaryBgHover'
    },
    {
      title: '主色描边色',
      key: 'colorPrimaryBorder'
    },
    {
      title: '主色描边色悬浮态',
      key: 'colorPrimaryBorderHover'
    },
    {
      title: '主色悬浮态',
      key: 'colorPrimaryHover'
    },
    {
      title: '主色激活态',
      key: 'colorPrimaryActive'
    },
    {
      title: '主色文本悬浮态',
      key: 'colorPrimaryTextHover'
    },
    {
      title: '主色文本',
      key: 'colorPrimaryText'
    },
    {
      title: '主色文本激活态',
      key: 'colorPrimaryTextActive'
    }
  ]
  const indexMap = {
    5: 6,
    6: 4,
    7: 5,
    8: 6
  }
  list.map(({ key }, index) => {
    const target = index < 5 ? colorPlatte[index] : colorPlatte[indexMap[index] || index]
    formToken[key] = target
  })
}
const colorsBtn = ref([])
const changeColor = (color: string) => {
  skinColor.value = color
  formToken.colorPrimary = color
  setPrimaryThemeSeries(color)
  getGenerate(color)
}
const onChangeColor = (color: string) => {
  formToken.colorPrimary = color.hex
  setPrimaryThemeSeries(color.hex)
  getGenerate(color.hex)
}
const getGenerate = (color) => {
  colorsBtn.value = generate(color);
}
const genSizeMapToken2 = (token2) => {
  const { sizeUnit, marginSizeStep, paddingSizeStep } = token2
  const compactMarginSizeStep = Math.max(marginSizeStep - 2, 0)
  const compactPaddingSizeStep = Math.max(paddingSizeStep - 2, 0)
  return {
    marginXXL: sizeUnit * (compactMarginSizeStep + 10),
    marginXL: sizeUnit * (compactMarginSizeStep + 6),
    marginLG: sizeUnit * (compactMarginSizeStep + 2),
    marginMD: sizeUnit * (compactMarginSizeStep + 2),
    marginMS: sizeUnit * (compactMarginSizeStep + 1),
    margin: sizeUnit * compactMarginSizeStep,
    marginSM: sizeUnit * compactMarginSizeStep,
    marginXS: sizeUnit * (compactMarginSizeStep - 1),
    marginXXS: sizeUnit * (compactMarginSizeStep - 1),
    paddingXXL: sizeUnit * (compactPaddingSizeStep + 10),
    paddingXL: sizeUnit * (compactPaddingSizeStep + 6),
    paddingLG: sizeUnit * (compactPaddingSizeStep + 2),
    paddingMD: sizeUnit * (compactPaddingSizeStep + 2),
    paddingMS: sizeUnit * (compactPaddingSizeStep + 1),
    padding: sizeUnit * compactPaddingSizeStep,
    paddingSM: sizeUnit * compactPaddingSizeStep,
    paddingXS: sizeUnit * (compactPaddingSizeStep - 1),
    paddingXXS: sizeUnit * (compactPaddingSizeStep - 1)
  }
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
const saveConfirm = () => {
  openConfirmModal.value = true
}
const darkMode = () => {
  if (themeIndex.value === 1) {
    enable({
      brightness: 200,
      contrast: 100,
      sepia: 0,
    },{
        ignoreInlineStyle: ['.ignore-inline-style']
      })
  } else {
    disable()
  }
}
const handleOdinConfig = (config) => {
  const { hideHeader } = config
  if (hideHeader) {
  }
}
const save = () => {
  const { colorPrimary } = formToken
  const transformColor = typeof colorPrimary === 'object' ? colorPrimary.hex8 : colorPrimary
  setPrimaryThemeSeries(transformColor)
  let sizeConfig = {}
  if (showSizeOption.value) {
    sizeConfig = genSizeMapToken2(formToken)
  }

  const finalConfig = {
    ...formToken,
    ...sizeConfig,
    colorPrimary: transformColor,
    // locale: locale.locale
  }
  if (!showFontOption.value) {
    delete finalConfig.fontSize
  }
  if (!showBorderOption.value) {
    delete finalConfig.borderRadius
  }
  if (!showBorderOption.value) {
    delete finalConfig.sizeStep
    delete finalConfig.sizeUnit
  }
  if (!showFontFamilyOption.value) {
    delete finalConfig.fontFamilyConfig
  }
  props.options.systemName === 'odin' && handleOdinConfig(finalConfig)
  darkMode()
  localStorage.setItem('fuseDesignThemeConfig', JSON.stringify(finalConfig))
  message.success('保存成功')
  openConfirmModal.value = false
  showModal(false)
}

const reset = () => {
  const defaultColor = '#165DFF'
  setPrimaryThemeSeries(defaultColor)
  const defaultConfig = JSON.stringify({
    ...formToken,
    colorPrimary: defaultColor,
    fontSize: 14,
    borderRadius: 6,
    theme: 0
  })
  setSkinConfig(defaultConfig, false)
}

const setSkinConfig = (configObj, isPublish) => {
  if (configObj) {
    const getThemeConfig = JSON.parse(configObj)
    if (isPublish) {
      toogleDarkMode(getThemeConfig.theme)
      darkMode()
    } else {
      toogleDarkMode(getThemeConfig.theme)
    }
    // skinColor.value = colors.includes(getThemeConfig.colorPrimary)
    //   ? getThemeConfig.colorPrimary
    //   : ''
    radiofontSize.value = `${getThemeConfig.fontSize}`
    formToken.borderRadius = getThemeConfig.borderRadius
    formToken.fontSize = getThemeConfig.fontSize
    formToken.colorPrimary = getThemeConfig.colorPrimary
    formToken.tableLineHeight = getThemeConfig.tableLineHeight
    formToken.tableFontSize = getThemeConfig.tableFontSize
    formToken.paddingSizeStep = getThemeConfig.paddingSizeStep
    formToken.marginSizeStep = getThemeConfig.marginSizeStep
    formToken.fontFamilyConfig = getThemeConfig.fontFamilyConfig
    getGenerate(getThemeConfig.colorPrimary)
    // locale.locale = getThemeConfig.locale
    // setLocale(getThemeConfig.locale)
  } else {
    getGenerate('#165DFF')
  }
}

onBeforeMount(() => {
  if(showFontFamilyOption && props.options.systemName === 'odin') {
    formToken.fontFamilyConfig = 0
  }
  const configObj = localStorage.getItem('fuseDesignThemeConfig')
  setSkinConfig(configObj, true)
})
const setLocaleFun = (language) => {
  if(language) {
   locale.locale = language
   setLocale(language)
  }
}

const fontRegularClass = computed(() =>
  formToken.fontFamilyConfig === 1 ? 'font-misans-regular' : 'font-yahei'
)

defineExpose({
  setLocaleFun
})
</script>

<template>
  <FusedThemeConfig :theme="{ cssVar: { key: 'themeConfig' } }">
    <div class="fuse-theme-config-sdk-container">
      <DraggableImage :options="props.options" @showModal="showModal(true)"></DraggableImage>
      <Drawer
        zIndex="1001"
        v-model:open="isShowModal"
        @close="showModal(false)"
        :title="t('themeEditor')"
        class="panel-wrap"
        :class="[formToken.fontFamilyConfig == 1 ? 'font-misans-wrap' : 'font-yahei-wrap']"
        rootClassName="skin-panel-wrap"
      >
        <template v-slot:closeIcon>
          <img src="https://static-resource-data.obs.cn-east-3.myhuaweicloud.com/design-middle-center/CloseOutlined.svg" alt="" @click="showModal(false)" class="config-close">
        </template>
        <div class="token-panel-pro-token-item-seed" v-if="showFontFamilyOption">
          <div class="color-title" :class="[formToken.fontFamilyConfig == 1 ? 'font-misans-bolder' : 'font-yahei font-bold']">{{t('font')}}</div>
          <div class="flex-align-center justify-between switch-content">
            <h5 class="color-title" :class="fontRegularClass">Fusefont</h5>
            <Popover placement="topRight" color="rgba(0, 0, 0, 0.88)" trigger="hover">
              <template #content>
                <div class="font-tooltip-title" :class="fontRegularClass">{{formToken.fontFamilyConfig == 1 ? t('fontSwitchTooltip') : t('closeFontSwitchTooltip') }}</div>
              </template>
               <!-- font:0 微软雅黑、1表示misans字体 -->
                <Switch 
                  v-model:checked="formToken.fontFamilyConfig" 
                  :checked-value="1"
                  :unCheckedValue="0"
                />
             </Popover>
          </div>
        </div>
        <div class="token-panel-pro-token-item-seed flex justify-between" v-if="showDarkModel">
          <div class="color-title" :class="[formToken.fontFamilyConfig == 1 ? 'font-misans-bolder' : 'font-yahei font-bold']">{{t('color')}}</div>
          <div class="token-panel-pro-token-list-seed-block ignore-inline-style">
            <div
              class="theme-content"
              @click="toogleDarkMode(index)"
              v-for="(item, index) in theme"
              :key="index"
            >
              <div :class="{ themeActive: themeIndex == index }" class="theme-border">
                <img :src="item.img" alt="" class="theme" />
              </div>
            </div>
          </div>
        </div>
        <div class="token-panel-pro-token-item-seed">
          <div class="color-title" :class="[formToken.fontFamilyConfig == 1 ? 'font-misans-bolder' : 'font-yahei font-bold']">{{t('colorPrimary')}}</div>
          <div class="mt-12">
            <Popover placement="bottomLeft" trigger="click">
              <template #content>
                <Sketch v-model="formToken.colorPrimary" @update:modelValue="onChangeColor" class="color-pick-wrap" />
              </template>
              <div class="color-picker-container">
                <div class="color-picker-container--btn" :style="{'backgroundColor': formToken.colorPrimary}"></div>
                <div class="color-picker-container--text" :class="fontRegularClass">{{formToken.colorPrimary}}</div>
              </div>
            </Popover>
            <div class="mt-12">
              <span v-for="color in colorsBtn" :style="{'backgroundColor': color}" class="color-btn ignore-inline-style"></span>
            </div>
            <h5 class="color-desc" :class="fontRegularClass">{{t('colorDesc')}}</h5>
          </div>
        </div>
        <div class="contain-size" :class="[formToken.fontFamilyConfig == 1 ? 'font-misans-bolder' : 'font-yahei']">{{t('size')}}</div>
        <div v-if="showBorderOption" class="token-panel-pro-token-item-seed">
          <div class="color-title" :class="fontRegularClass">{{t('borderRadius')}}</div>
          <div class="flex-align-center">
            <Slider
              style="width: 170px"
              v-model:value="formToken.borderRadius"
              :min="1"
              :max="20"
            ></Slider>
            <!-- <InputNumber v-model:value="formToken.borderRadius" prefix="px" /> -->
            <!-- suffix="px" -->
            <InputNumber
              v-model:value="formToken.borderRadius"
              placeholder=""
              class="size-input"
              :class="fontRegularClass"
              :min="1"
            >
            </InputNumber>
          </div>
        </div>
        <div v-if="['odin','odin_global'].includes(props.options.systemName)" class="token-panel-pro-token-item-seed">
          <div class="color-title" :class="fontRegularClass">{{t('rowHeight')}}</div>
          <div class="flex-align-center">
            <Slider
              style="width: 170px"
              v-model:value="formToken.tableLineHeight"
              :min="10"
              :max="50"
            ></Slider>
            <InputNumber
              v-model:value="formToken.tableLineHeight"
              placeholder=""
              class="size-input"
              :class="fontRegularClass"
              :min="1"
            />
          </div>
        </div>
        <div v-if="['odin','odin_global'].includes(props.options.systemName)" class="token-panel-pro-token-item-seed">
          <div class="color-title" :class="fontRegularClass">{{t('tableFontSize')}}</div>
          <div class="flex-align-center">
            <Slider
              style="width: 170px"
              v-model:value="formToken.tableFontSize"
              :min="12"
              :max="18"
            ></Slider>
            <InputNumber
              v-model:value="formToken.tableFontSize"
              placeholder=""
              class="size-input"
              :class="fontRegularClass"
              :min="1"
            />
          </div>
        </div>
        <div class="token-panel-pro-token-item-seed" v-if="showSizeOption">
          <div class="color-title" :class="fontRegularClass">{{t('padding')}}</div>
          <div class="flex-align-center">
            <Slider
              style="width: 170px"
              v-model:value="formToken.paddingSizeStep"
              :min="3"
              :max="10"
            ></Slider>
            <!-- <InputNumber v-model:value="formToken.borderRadius" prefix="px" /> -->
            <InputNumber
              v-model:value="formToken.paddingSizeStep"
              placeholder=""
              class="size-input"
              :class="fontRegularClass"
              :min="1"
            />
          </div>
        </div>
        <div class="token-panel-pro-token-item-seed" v-if="showSizeOption">
          <div class="color-title" :class="fontRegularClass">{{t('margin')}}</div>
          <div class="flex-align-center">
            <Slider
              style="width: 170px"
              v-model:value="formToken.marginSizeStep"
              :min="3"
              :max="10"
            ></Slider>
            <!-- <InputNumber v-model:value="formToken.borderRadius" prefix="px" /> -->
            <InputNumber
              v-model:value="formToken.marginSizeStep"
              placeholder=""
              class="size-input"
              :class="fontRegularClass"
              :min="1"
            />
          </div>
        </div>
        <div class="token-panel-pro-token-item-seed" v-if="showFontOption">
          <div class="color-title" :class="fontRegularClass">{{t('fontSize')}}</div>
          <div>
            <Radio.Group v-model:value="radiofontSize" name="radioGroup" @change="setRadioSize">
              <Radio value="14">{{t('default')}}(14px)</Radio>
              <Radio value="16">{{t('large')}}(16px)</Radio>
              <Radio value="12">{{t('small')}}(12px)</Radio>
            </Radio.Group>
          </div>
        </div>
        <template v-slot:footer>
          <Button @click="saveConfirm" type="primary">{{t('save')}}</Button>
          <Button @click="reset" class="button-reset">{{t('reset')}}</Button>
        </template>
      </Drawer>
      <Modal
        :okText="t('confirm')"
        :cancelText="t('cancel')"
        v-model:open="openConfirmModal"
        :title="t('saveSettings')"
        @ok="save"
        @cancel="
          () => {
            openConfirmModal.value = false
          }
        "
      >
        <p>{{t('isSave')}}</p>
      </Modal>
    </div>
  </FusedThemeConfig>
</template>

<style scoped>
.font-misans-regular {
  font-family: "MiSansRegularSDK", sans-serif; 
}
.font-misans-bolder {
  font-family: "MiSansBoldSDK", sans-serif;
}
.font-yahei {
  font-family: "Microsoft YaHei", sans-serif;
}
.font-bold {
  font-weight: 520 !important;
}
.token-panel-pro-token-item-seed {
  margin-bottom: 24px;
}
.color-title {
  line-height: 22px;
  font-size: 14px;
  font-weight: 380;
  color: rgba(0, 0, 0, 0.88);
}
.flex-align-center {
  display: flex;
  align-items: center;
  margin-top: 12px;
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
  width: 64px; 
  height: 24px;
  border-radius: 2px; 
  background-color: #F5F5F5;
  align-items: center;
}
.flex {
  display: flex;
}
.justify-between {
  justify-content: space-between;
}
.theme-content {
  text-align: center;
  .theme {
    width: 14px;
    height: 14px;
    display: block;
    object-fit: cover;
  }
  > h5 {
    font-size: 14px;
    font-weight: 305;
    line-height: 1.4;
    margin-top: 4px;
  }
  .themeActive {
    border-radius: 2px; 
    background: #FFFFFF; 
    box-shadow: 0px 1px 2px 0px rgba(0, 0, 0, 0.03),0px 1px 6px -1px rgba(0, 0, 0, 0.02),0px 2px 4px 0px rgba(0, 0, 0, 0.02);
  }
  .theme-border {
    transition: all 0.3s;
    cursor: pointer !important;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 30px;
    height: 20px;
  }
}
.theme-content:first-child {
  margin-left: 2px;
}
.theme-content:last-child {
  margin-right: 2px;
}
.color-content {
  margin-top: 12px;
  display: flex;
  margin-left: 6px;
}
.color-bg {
  position: relative;
  cursor: pointer;
  background: #0079ff;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  margin-right: 18px;
  transition: all 0.1s;
}
.color-bg-active::before {
  content: '';
  position: absolute;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  box-shadow:
    0 0 0 2px #fff,
    0 0 0 6px #0079ff;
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
  font-size: 14px;
  width: 100%;
  border: 1px solid #d9d9d9;
  text-align: center;
}
.size-input {
  width: 64px;
  height: 32px;
  border: 1px solid #d9d9d9;
  font-size: 14px;
  margin-left: 8px;
}
.ant-radio-wrapper {
  padding-right: 6px !important;
  margin-inline-end: 0 !important;
  display: flex;
  height: 22px;
  margin-top: 12px;
}
.button-reset {
  margin-left: 12px;
}
.config-close {
  width: 16px;
  height: 16px;
}
.color-btn {
  width: 26px; 
  height: 26px;
  display: inline-block;
}
.color-picker-container {
    cursor: pointer;
    border: 1px solid rgba(0, 0, 0, 0.15);
    pointer-events: auto;
    height: 32px;
    border-radius: 2px;
    display: flex;
    width: 260px;
    align-items: center;
    padding: 4px;
    background-color: #fff;
    .color-picker-container--btn {
      width: 88px;
      cursor: pointer;
      border: 1px solid rgba(0, 0, 0, 0.06);
      height: 24px;
      border-radius: 2px;
    }
    .color-picker-container--text {
      font-size: 14px; 
      font-weight: 330; 
      line-height: 22px; 
      color: rgba(0, 0, 0, 0.88);
      margin-inline-start: 8px;
      margin-inline-end: 8px;
    }
}
.color-desc {
  font-size: 12px; 
  line-height: 20px;
  color: rgba(0, 0, 0, 0.45);
  margin-top: 4px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
  padding-bottom: 24px;
}
.contain-size {
  font-size: 14px;
  color: rgba(0, 0, 0, 0.88);
  line-height: 22px;
  margin-bottom: 24px;
  font-weight: 520;
}
.font-tooltip-title {
  color: #fff;
  font-size: 14px;
  line-height: 1.5;
}
.switch-content {
  align-items: center;
  height: 22px;
}
</style>
<style>
@font-face {
  font-family: "MiSansNormalSDK";
  src: url(https://static-resource-data.obs.cn-east-3.myhuaweicloud.com/MiSans-Normal.woff2);
  font-weight: 305;
  font-display: swap;
}
@font-face {
  font-family: "MiSansRegularSDK";
  src: url(https://static-resource-data.obs.cn-east-3.myhuaweicloud.com/MiSans-Regular.woff2);
  font-weight: 330;
  font-display: swap;
}
@font-face {
  font-family: "MiSansBoldSDK";
  src: url(https://static-resource-data.obs.cn-east-3.myhuaweicloud.com/MiSans-Semibold.woff2);
  font-weight: 520;
  font-display: swap;
}
.panel-wrap .ant-drawer-header {
  align-items: end;
  padding-bottom: 10px;
}
.panel-wrap .ant-drawer-title {
  font-size: 16px;
  font-weight: 520;
}
.font-misans-wrap .ant-drawer-title {
  font-family: "MiSansBoldSDK", sans-serif;
}
.font-yahei-wrap .ant-drawer-title {
  font-family: "Microsoft YaHei", sans-serif;
}
.panel-wrap .ant-drawer-close {
  color: #081225;
  padding: 0 !important;
}
.panel-wrap .ant-drawer-body {
  padding-top: 24px !important;
}
.skin-panel-wrap .ant-drawer-content-wrapper {
  width: 308px !important;
}
.panel-wrap .ant-slider .ant-slider-track {
  background-color: #7fccff !important;
}
.panel-wrap .ant-slider .ant-slider-handle::after {
  box-shadow: 0 0 0 2px #91c5ff !important;
  width: 8px !important;
  height: 8px !important;
}
.panel-wrap .ant-slider-horizontal .ant-slider-track {
  height: 2px !important;
}
.panel-wrap .ant-slider .ant-slider-handle::before {
  width: 12px !important;
  height: 12px !important;
}
.panel-wrap .ant-slider-horizontal .ant-slider-rail {
  height: 2px !important;
}
.panel-wrap .ant-radio-wrapper span.ant-radio + * {
  font-size: 14px;
  font-weight: 330;
}
.font-misans-wrap .ant-radio-wrapper span.ant-radio + * {
  font-family: "MiSansRegularSDK", sans-serif; 
}
.font-yahei-wrap .ant-radio-wrapper span.ant-radio + * {
  font-family: "Microsoft YaHei", sans-serif;
} 
.panel-wrap .ant-radio-wrapper span.ant-radio + * {
  padding-inline-start: 6px !important;
}
.color-pick-wrap {
  box-shadow: unset !important;
  padding: 0 !important;
}
.size-input input {
  height: 32px !important;
  line-height: 32px;
}
</style>
