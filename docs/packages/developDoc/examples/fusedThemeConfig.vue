<script setup>
import { ref } from 'vue'
import { FusedThemeConfig } from '@design-middle-center/fuse-design-vue'
import Button from './button/baseButton.vue'
</script>

<template>
  <FusedThemeConfig :theme="{ token: { colorPrimary: '#176BF8' } }">
    <Button></Button>
  </FusedThemeConfig>
</template>

<style scoped></style>
