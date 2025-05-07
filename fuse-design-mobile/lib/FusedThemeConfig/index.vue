<script setup lang="ts">
import { ConfigProvider } from 'vant'
import { computed } from 'vue'
import { themeVars, themeVarsDark, themeVarsLight } from './themes'
const props = defineProps<{
  theme: {
    themeVars?: object
    themeVarsDark?: object
    themeVarsLight?: object
  }
}>()

const currentThemeVars = computed(() => {
  return {
    ...themeVars,
    ...(props.theme.themeVars || {})
  }
})

const currentThemeVarsDark = computed(() => {
  return {
    ...themeVarsDark,
    ...(props.theme.themeVarsDark || {})
  }
})

const currentThemeVarsLight = computed(() => {
  return {
    ...themeVarsLight,
    ...(props.theme.themeVarsLight || {})
  }
})
</script>

<template>
  <config-provider
    v-bind="$attrs"
    :themeVars="currentThemeVars"
    :themeVarsDark="currentThemeVarsDark"
    :themeVarsLight="currentThemeVarsLight"
  >
    <slot></slot>
  </config-provider>
</template>
<style>
@import './miSans-Bold.css';
@import './miSans-Regular.css';
@import './miSans-Thin.css';
</style>
