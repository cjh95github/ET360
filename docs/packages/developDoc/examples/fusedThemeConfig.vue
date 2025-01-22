<script setup>
import { ref } from 'vue'
import FusedThemeConfig from '../../../../fuse-design-vue/higherComponents/FusedThemeConfig/index.vue'
import Button from './button/baseButton.vue'
</script>

<template>
  <FusedThemeConfig :theme="{ token: { colorPrimary: '#176BF8' } }">
    <Button></Button>
  </FusedThemeConfig>
</template>

<style scoped></style>
