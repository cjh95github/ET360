<script setup lang="ts">
import { ConfigProvider } from 'ant-design-vue'
import { reactive, watch, onMounted } from 'vue'
import { defaultToken } from './defaultToken'
const props = defineProps<{
  theme: {
    token?: object
    components?: object
    inherit?: object
    algorithm?: object
  }
}>()
const currentTheme = reactive({ token: { ...defaultToken } })
onMounted(() => {
  defineTheme(props.theme)
})
watch(
  () => props.theme,
  (newTheme) => {
    // 外界传入的主题，将会覆盖默认主题
    defineTheme(newTheme)
  },
  { deep: true }
)

const defineTheme = (theme) => {
  console.log('defineTheme', theme)
  // 初始化主题，外部执行改方法，将会触发chery特定主题，或者使用传入的主题
  if (theme.token) {
    currentTheme.token = { ...currentTheme.token, ...theme.token }
  }
  if (theme.components) {
    currentTheme.components = { ...currentTheme.components, ...theme.components }
  }
  if (theme.inherit) {
    currentTheme.inherit = { ...currentTheme.inherit, ...theme.inherit }
  }
  if (theme.algorithm) {
    currentTheme.algorithm = theme.algorithm
  }
}
defineExpose({
  defineTheme
})
</script>

<template>
  <ConfigProvider :theme="currentTheme">
    <slot></slot>
  </ConfigProvider>
</template>
<style src="./miSans-Regular.css"></style>
<style src="./miSans-Thin.css"></style>
<style src="../FusedNumber/miSans-Bold.css"></style>
