<script setup>
import { ref } from 'vue'
import FuseThemeConfig from '%/FusedThemeConfig/index.vue'
import Button from './button/baseButton.vue'
</script>

<template>
  <FuseThemeConfig :theme="{ token: { colorPrimary: '#01c2c3' } }">
    <Button></Button>
  </FuseThemeConfig>
</template>

<style scoped></style>
