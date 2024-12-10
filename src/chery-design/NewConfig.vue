<script setup lang="ts">
import { ConfigProvider } from 'ant-design-vue'
import { reactive } from 'vue'
const theme = reactive({token:{}})
const initTheme = ({type,}) => {
  if(type &&type === 'chery') {
    theme.token = {...theme.token,colorPrimary:'#01c2c3'}
  }
}
defineExpose({
  initTheme
})
</script>

<template>
  <ConfigProvider
    :theme="theme"
  >
    <slot></slot>
  </ConfigProvider>
</template>
