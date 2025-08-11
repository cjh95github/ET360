<!--
 * @Author: panchen panchen1@mychery.com
 * @Date: 2025-03-21 16:31:58
 * @LastEditors: panchen panchen1@mychery.com
 * @LastEditTime: 2025-05-09 15:20:44
 * @Description: 
-->
<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { RouterView } from 'vue-router'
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
const showHeadFootList = ['/', '/requirementPage', '/businessCompTest', '/businessComp']
showHeadFoot.value = showHeadFootList.includes(location.pathname)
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
    <!-- 不显示footer -->
    <!-- <FooterPC v-if="showHeadFoot && !isMobile" /> -->
    <!-- <FooterMobile v-if="showHeadFoot && isMobile" /> -->
    <CopyrightPC v-if="!isMobile" />
    <CopyrightMobile v-else />
  </div>
</template>

<style scoped></style>
