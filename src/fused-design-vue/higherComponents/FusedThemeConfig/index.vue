<script setup lang="ts">
import { ConfigProvider } from 'ant-design-vue'
import { reactive, watch } from 'vue'
const props = defineProps<{
  theme: any
}>()
const currentTheme = reactive({ token: {} })
watch(
  () => props.theme,
  (newTheme) => {
    // 外界传入的主题，将会覆盖默认主题
    currentTheme.token = { ...newTheme.token }
  },
  { deep: true }
)

const initTheme = ({ type }) => {
  // 初始化主题，外部执行改方法，将会触发chery特定主题，或者使用传入的主题
  if (type && type === 'chery') {
    currentTheme.token = { ...currentTheme.token, colorPrimary: '#01c2c3' }
  } else {
    currentTheme.token = { ...props.theme.token }
  }
}
defineExpose({
  initTheme
})
</script>

<template>
  <ConfigProvider :theme="currentTheme">
    <slot></slot>
  </ConfigProvider>
</template>
