<script setup lang="ts">
import {
  Button,
  Drawer,
  InputNumber,
  Popover,
  Slider,
  Switch,
  message
} from '@design-middle-center/fuse-design-vue'
import { reactive, ref, watch } from 'vue'
import { Sketch } from '@ckpack/vue-color'
import 'vue3-colorpicker/style.css'
import { disable, enable } from 'darkreader'

const isShowModal = ref(false)
const showDarkModel = ref(false)
const formToken = reactive({ colorPrimary: '#ff0000', fontSize: 14 })
const showModal = (val) => {
  isShowModal.value = val
}
watch(
  () => formToken.colorPrimary,
  (newVal) => {
    console.log(newVal)
  },
  { deep: true, immediate: true }
)
const toogleDarkMode = (e) => {
  if (!e) {
    disable()
  } else {
    enable({
      brightness: 200,
      contrast: 100,
      sepia: 0
    })
  }
}
// 定义按钮的 top 值
const buttonTop = ref(20)
// 标记是否正在拖拽
const isDragging = ref(false)
// 记录鼠标按下时的初始位置
const initialMouseY = ref(0)
// 记录鼠标按下时按钮的初始 top 值
const initialTop = ref(0)

// 鼠标按下事件处理函数
const handleMouseDown = (event: MouseEvent) => {
  isDragging.value = true
  console.log('handleMouseDown', isDragging.value)
  initialMouseY.value = event.clientY
  initialTop.value = buttonTop.value
  // 阻止默认行为和事件冒泡
  event.preventDefault()
  event.stopPropagation()
}

// 鼠标移动事件处理函数
const handleMouseMove = (event: MouseEvent) => {
  console.log('move')
  if (isDragging.value) {
    const offsetY = event.clientY - initialMouseY.value
    console.log(event.clientY, initialMouseY.value, initialTop.value, offsetY)
    buttonTop.value = initialTop.value - offsetY
  }
}

// 鼠标松开事件处理函数
const handleMouseUp = () => {
  isDragging.value = false
  console.log('handleMouseUp', isDragging.value)
}
const save = () => {
  const { colorPrimary } = formToken
  const finalConfig = {
    ...formToken,
    colorPrimary: typeof colorPrimary === 'object' ? colorPrimary.hex8 : colorPrimary
  }
  localStorage.setItem('fuseDesignThemeConfig', JSON.stringify(finalConfig))
  message.success('保存成功')
  showModal(false)
}
</script>

<template>
  <div>
    <div
      @mousedown="handleMouseDown"
      @mouseup="handleMouseUp"
      @mousemove="handleMouseMove"
      :style="{ bottom: buttonTop + 'px' }"
      class="fuse-theme-editor-enter-btn"
      @click="showModal(true)"
    ></div>
    <Drawer v-model:open="isShowModal" @close="showModal(false)" title="主题配置">
      <div class="token-panel-pro-token-item-seed">
        <div class="color-title">暗黑主题</div>
        <div class="token-panel-pro-token-list-seed-block">
          <Switch v-model:checked="showDarkModel" @change="toogleDarkMode"></Switch>
        </div>
      </div>
      <div class="token-panel-pro-token-item-seed">
        <div class="color-title">主题色</div>
        <div class="token-panel-pro-token-list-seed-block">
          <Popover placement="bottomRight" trigger="click">
            <template #content>
              <Sketch v-model="formToken.colorPrimary" />
            </template>
            <div class="flex-align-center">
              <span class="theme-config-color-text">{{ formToken.colorPrimary.hex8 }}</span>
              <div
                :style="{ backgroundColor: formToken.colorPrimary.hex8 }"
                class="theme-config-color-container"
              ></div>
            </div>
          </Popover>
        </div>
      </div>
      <div class="token-panel-pro-token-item-seed">
        <div class="color-title">字体大小</div>
        <div class="flex-align-center">
          <InputNumber v-model:value="formToken.fontSize" />
        </div>
      </div>
      <div class="token-panel-pro-token-item-seed">
        <div class="color-title">圆角</div>
        <div class="flex-align-center">
          <Slider
            style="width: 120px"
            v-model:value="formToken.borderRadius"
            :min="1"
            :max="20"
          ></Slider>
          <InputNumber v-model:value="formToken.borderRadius" />
        </div>
      </div>
      <template v-slot:footer>
        <Button @click="save">发布</Button>
      </template>
    </Drawer>
  </div>
</template>

<style scoped>
.fuse-theme-editor-enter-btn {
  background-color: rgba(0, 0, 0, 0.4);
  position: fixed;
  bottom: 20px;
  right: 20px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: 2px solid #ffffff;
}

.token-panel-pro-token-item-seed {
  display: flex;
  margin-bottom: 10px;
  align-content: center;
  width: 100%;
  justify-content: space-between;
}
.color-title {
  line-height: 32px;
}
.flex-align-center {
  display: flex;
  align-items: center;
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
</style>
