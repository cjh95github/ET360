<template>
  <HomeViewPC v-if="!useMedia.isMobile" />
  <HomeViewMobile v-else />
</template>

<script setup>
import HomeViewPC from './HomeViewPC.vue'
import HomeViewMobile from './HomeViewMobile.vue'
import { useMediaStore } from '../stores/media.ts'

const useMedia = useMediaStore()
</script>
<style scoped></style>
