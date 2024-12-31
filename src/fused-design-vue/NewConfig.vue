<script setup lang="ts">
import { ConfigProvider } from 'ant-design-vue'
import { reactive, watch } from 'vue'
const props = defineProps<{
  theme: any;
}>()
const theme = reactive({token:{}})
watch(() => props.theme, (newTheme) => {
  theme.token = { ...newTheme.token };
}, { deep: true })

const initTheme = ({type,}) => {
  if(type &&type === 'chery') {
    theme.token = {...theme.token,colorPrimary:'#01c2c3'}
  }else{
    theme.token = {...props.theme.token}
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
