<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useRoute, RouterView } from 'vue-router'
import HeaderPC from './header.vue'
import HeaderMobile from './headerMobile.vue'
import FooterPC from './footer.vue'
import FooterMobile from './footerMobile.vue'
import CopyrightPC from './copyright.vue'
import CopyrightMobile from './copyrightMobile.vue'
import _isMobile from '../utils/isMobile.js'
import { useMediaStore } from '../stores/media.ts'

const useMedia = useMediaStore()

const showHeadFoot = ref(false)
let isMobile = ref(_isMobile())

const handleResize = () => {
  const val = window.innerWidth <= 768
  if (isMobile.value != val) {
    isMobile.value = val
    useMedia.change(val)
  }
}

const mounted = async () => {
  window.addEventListener('resize', handleResize)
}

onMounted(mounted)

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize)
})

const router = useRoute()
if (router.path === '/') {
  showHeadFoot.value = true
}
</script>

<template>
  <div>
    <HeaderPC
      v-if="showHeadFoot && !isMobile"
      :cssStyle="{ position: 'fixed', top: 0, left: 0, zIndex: 3 }"
    />
    <HeaderMobile
      v-if="showHeadFoot && isMobile"
      :cssStyle="{ position: 'fixed', top: 0, left: 0, zIndex: 3 }"
    />
    <RouterView></RouterView>
    <FooterPC v-if="showHeadFoot && !isMobile" />
    <FooterMobile v-if="showHeadFoot && isMobile" />
    <CopyrightPC v-if="!isMobile" />
    <CopyrightMobile v-else />
  </div>
</template>

<style scoped></style>
