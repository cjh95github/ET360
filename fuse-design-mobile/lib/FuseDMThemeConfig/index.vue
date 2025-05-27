<script setup lang="ts">
import { ConfigProvider } from 'vant'
import { computed } from 'vue'
import { themeVars, themeVarsDark, themeVarsLight } from './themes'
const props = defineProps<{
  themeVars?: object
  themeVarsDark?: object
  themeVarsLight?: object
}>()

const currentThemeVars = computed(() => {
  return {
    ...themeVars,
    ...(props.themeVars || {})
  }
})

const currentThemeVarsDark = computed(() => {
  return {
    ...themeVarsDark,
    ...(props.themeVarsDark || {})
  }
})

const currentThemeVarsLight = computed(() => {
  return {
    ...themeVarsLight,
    ...(props.themeVarsLight || {})
  }
})
</script>

<template>
  <config-provider
    theme-vars-scope="global"
    v-bind="$attrs"
    :themeVars="currentThemeVars"
    :themeVarsDark="currentThemeVarsDark"
    :themeVarsLight="currentThemeVarsLight"
  >
    <slot></slot>
  </config-provider>
</template>
