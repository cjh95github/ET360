<script setup>
import { ref } from 'vue'
import FuseThemeConfig from '../../../../fused-design-vue/higherComponents/FusedThemeConfig/index.vue'
import Button from './button/baseButton.vue'
</script>

<template>
  <FuseThemeConfig :theme="{ token: { colorPrimary: '#176BF8' } }">
    <Button></Button>
  </FuseThemeConfig>
</template>

<style scoped></style>
