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
  Radio,
  FusedThemeConfig
} from '@design-middle-center/fuse-design-vue'
import { reactive, ref, watch, onBeforeMount, computed } from 'vue'
import { Sketch } from '@ckpack/vue-color'
import { generate } from '@ant-design/colors'
import 'vue3-colorpicker/style.css'
import { disable, enable } from 'darkreader'
import DraggableImage from './components/DraggableImage.vue'
const props = defineProps({
  options: {
    type: Object,
    default: () => {}
  }
})
console.log(props.top, 'props')
const isShowModal = ref(false)
const openConfirmModal = ref(false)
const showDarkModel = ref(!props.options.closeDarkMode)
const showSizeOption = ref(!props.options.closeSizeOption)
const showFontOption = ref(!props.options.closeFontOption)
const showBorderOption = ref(!props.options.closeBorderOption)
const formToken = reactive({
  colorPrimary: '#0079FF',
  theme: 0,
  paddingSizeStep: 4,
  marginSizeStep: 4,
  sizeUnit: 4,
  tableLineHeight: 42,
  fontSize: 14,
  tableFontSize: 14,
  borderRadius: 2,
  hideHeader: false
})
const showModal = (val) => {
  isShowModal.value = val
}
const theme = [
  {
    img: 'https://static-resource-data.obs.cn-east-3.myhuaweicloud.com/design-middle-center/lightTheme222.png',
    title: '默认'
  },
  {
    img: 'https://static-resource-data.obs.cn-east-3.myhuaweicloud.com/design-middle-center/darkTheme.png',
    title: '暗黑'
  }
]
const themeIndex = ref(0)
const colors = ['#0079FF', '#5B54FF', '#AC27A4', '#FF2894', '#F4001F', '#FF7800']
const skinColor = ref('#0079FF')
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
  console.log(formToken, 'hhhhhhh')
}
const changeColor = (color: string) => {
  skinColor.value = color
  formToken.colorPrimary = color
  setPrimaryThemeSeries(color)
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
      sepia: 0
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
    colorPrimary: transformColor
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
  props.options.systemName === 'odin' && handleOdinConfig(finalConfig)
  darkMode()
  localStorage.setItem('fuseDesignThemeConfig', JSON.stringify(finalConfig))
  message.success('保存成功')
  openConfirmModal.value = false
  showModal(false)
}

const reset = () => {
  const defaultColor = '#0079FF'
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
    skinColor.value = colors.includes(getThemeConfig.colorPrimary)
      ? getThemeConfig.colorPrimary
      : ''
    radiofontSize.value = `${getThemeConfig.fontSize}`
    formToken.borderRadius = getThemeConfig.borderRadius
    formToken.fontSize = getThemeConfig.fontSize
    formToken.colorPrimary = getThemeConfig.colorPrimary
    formToken.tableLineHeight = getThemeConfig.tableLineHeight
    formToken.tableFontSize = getThemeConfig.tableFontSize
    formToken.paddingSizeStep = getThemeConfig.paddingSizeStep
    formToken.marginSizeStep = getThemeConfig.marginSizeStep
  }
}

onBeforeMount(() => {
  const configObj = localStorage.getItem('fuseDesignThemeConfig')
  setSkinConfig(configObj, true)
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
        title="主题配置"
        class="panel-wrap"
        rootClassName="skin-panel-wrap"
      >
        <template v-slot:closeIcon>
          <img src="https://static-resource-data.obs.cn-east-3.myhuaweicloud.com/design-middle-center/CloseOutlined.svg" alt="" @click="showModal(false)" class="config-close">
        </template>
        <div class="token-panel-pro-token-item-seed" v-if="showDarkModel">
          <div class="color-title">主题色</div>
          <div class="token-panel-pro-token-list-seed-block">
            <div
              class="theme-content"
              @click="toogleDarkMode(index)"
              v-for="(item, index) in theme"
              :key="index"
            >
              <div :class="{ themeActive: themeIndex == index }" class="theme-border">
                <img :src="item.img" alt="" class="theme" />
              </div>
              <h5>{{ item.title }}</h5>
            </div>
          </div>
        </div>
        <div class="token-panel-pro-token-item-seed">
          <div class="color-title">主色</div>
          <div class="">
            <div class="color-content">
              <div
                class="color-bg"
                :class="{ 'color-bg-active': skinColor === color }"
                v-for="color in colors"
                :key="color"
                :style="{ background: color }"
                @click="changeColor(color)"
              ></div>
              <Popover placement="bottomRight" trigger="click">
                <template #content>
                  <Sketch v-model="formToken.colorPrimary" />
                </template>
                <div @click.stop="changeColor('')" :class="{ 'color-bg-active': skinColor == '' }">
                  <img src="./images/colorPanel.png" alt="" class="color-panel" />
                </div>
              </Popover>
            </div>
            <Input v-model:value="colorComputed" placeholder="" class="mt-12 color-input" />
          </div>
        </div>
        <div v-if="showBorderOption" class="token-panel-pro-token-item-seed">
          <div class="color-title">圆角</div>
          <div class="flex-align-center">
            <Slider
              style="width: 170px"
              v-model:value="formToken.borderRadius"
              :min="1"
              :max="20"
            ></Slider>
            <!-- <InputNumber v-model:value="formToken.borderRadius" prefix="px" /> -->
            <!-- suffix="px" -->
            <Input
              v-model:value="formToken.borderRadius"
              placeholder=""
              class="size-input"
            >
            <template #suffix>
              <span class="custom-suffix">px</span>
            </template>
            </Input>
          </div>
        </div>
        <div v-if="props.options.systemName === 'odin'" class="token-panel-pro-token-item-seed">
          <div class="color-title">表格行高</div>
          <div class="flex-align-center">
            <Slider
              style="width: 170px"
              v-model:value="formToken.tableLineHeight"
              :min="10"
              :max="50"
            ></Slider>
            <Input
              v-model:value="formToken.tableLineHeight"
              placeholder=""
              class="size-input"
              suffix="px"
            />
          </div>
        </div>
        <div v-if="props.options.systemName === 'odin'" class="token-panel-pro-token-item-seed">
          <div class="color-title">表格字体大小</div>
          <div class="flex-align-center">
            <Slider
              style="width: 170px"
              v-model:value="formToken.tableFontSize"
              :min="12"
              :max="18"
            ></Slider>
            <Input
              v-model:value="formToken.tableFontSize"
              placeholder=""
              class="size-input"
              suffix="px"
            />
          </div>
        </div>
        <div class="token-panel-pro-token-item-seed" v-if="showSizeOption">
          <div class="color-title">内间距</div>
          <div class="flex-align-center">
            <Slider
              style="width: 170px"
              v-model:value="formToken.paddingSizeStep"
              :min="3"
              :max="10"
            ></Slider>
            <!-- <InputNumber v-model:value="formToken.borderRadius" prefix="px" /> -->
            <Input
              v-model:value="formToken.paddingSizeStep"
              placeholder=""
              class="size-input"
              suffix="px"
            />
          </div>
        </div>
        <div class="token-panel-pro-token-item-seed" v-if="showSizeOption">
          <div class="color-title">外间距</div>
          <div class="flex-align-center">
            <Slider
              style="width: 170px"
              v-model:value="formToken.marginSizeStep"
              :min="3"
              :max="10"
            ></Slider>
            <!-- <InputNumber v-model:value="formToken.borderRadius" prefix="px" /> -->
            <Input
              v-model:value="formToken.marginSizeStep"
              placeholder=""
              class="size-input"
              suffix="px"
            />
          </div>
        </div>
        <div class="token-panel-pro-token-item-seed" v-if="showFontOption">
          <div class="color-title">字体大小</div>
          <div class="flex-align-center">
            <Radio.Group v-model:value="radiofontSize" name="radioGroup" @change="setRadioSize">
              <Radio value="14">默认</Radio>
              <Radio value="16">大号</Radio>
              <Radio value="12">小号</Radio>
            </Radio.Group>
            <Input
              v-model:value.number="formToken.fontSize"
              placeholder=""
              class="size-input"
              suffix="px"
            />
          </div>
        </div>
        <template v-slot:footer>
          <Button @click="saveConfirm" type="primary">保存</Button>
          <Button @click="reset" class="button-reset">重置</Button>
        </template>
      </Drawer>
      <Modal
        okText="确认"
        cancelText="取消"
        v-model:open="openConfirmModal"
        title="保存配置"
        @ok="save"
        @cancel="
          () => {
            openConfirmModal.value = false
          }
        "
      >
        <p>是否确认保存配置？</p>
      </Modal>
    </div>
  </FusedThemeConfig>
</template>

<style scoped>
.token-panel-pro-token-item-seed {
  padding-top:;
  /* display: flex; */
  margin-bottom: 24px;
  /* align-content: center;
  width: 100%;
  justify-content: space-between; */
}
.color-title {
  line-height: 22px;
  font-size: 14px;
  font-weight: 380;
  color: rgba(0, 0, 0, 0.88);
  font-family: MiSans-Medium;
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
  margin-top: 12px;
}
.theme-content {
  text-align: center;
  .theme {
    width: 58px;
    display: block;
    object-fit: cover;
  }
  > h5 {
    font-size: 14px;
    font-weight: 305;
    line-height: 1.4;
    margin-top: 4px;
    font-family: MiSans-Regular;
  }
  .themeActive {
    box-shadow: 0 0 0 2px #1677ff;
    /* border: 2px solid #1677ff; */
    border-radius: 2px;
    transform: none !important;
  }
  .theme-border {
    transition: all 0.3s;
    cursor: pointer !important;
  }
  .theme-border:hover {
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
  font-family: MiSans-Regular;
  width: 100%;
  border: 1px solid #d9d9d9;
  text-align: center;
}
.size-input {
  width: 64px;
  height: 28px;
  border: 1px solid #d9d9d9;
  font-size: 14px;
  margin-left: 8px;
}
.ant-radio-wrapper {
  padding-right: 6px !important;
  margin-inline-end: 0 !important;
}
.button-reset {
  margin-left: 12px;
}
.config-close {
  width: 16px;
  height: 16px;
}
</style>
<style>
.size-input .ant-input-suffix {
  margin-left: 2px;
}
.size-input .ant-input {
  width: 34%;
  text-align: right;
}
.panel-wrap {
  font-family: MiSans-normal;
}
.panel-wrap .ant-drawer-header {
  align-items: end;
  padding-bottom: 10px;
}
.panel-wrap .ant-drawer-title {
  font-size: 16px;
  font-weight: 520;
}
.panel-wrap .ant-drawer-close {
  color: #081225;
  padding: 0 !important;
}
.panel-wrap .ant-drawer-body {
  padding-top: 24px !important;
}
.skin-panel-wrap .ant-drawer-content-wrapper {
  width: 302px !important;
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
  font-size: 12px;
  font-weight: 305;
}
.panel-wrap .ant-radio-wrapper span.ant-radio + * {
  padding-inline-start: 6px !important;
}
</style>
