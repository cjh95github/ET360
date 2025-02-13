<script setup lang="ts">
import { RouterView } from 'vue-router'
import HeaderPC from './header.vue'
import HeaderMobile from './headerMobile.vue'
import FooterPC from './footer.vue'
import FooterMobile from './footerMobile.vue'
import CopyrightPC from './copyright.vue'
import CopyrightMobile from './copyrightMobile.vue'
import isMobile from '../utils/isMobile.js'

const Header = isMobile() ? HeaderMobile : HeaderPC
const Footer = isMobile() ? FooterMobile : FooterPC
const Copyright = isMobile() ? CopyrightMobile : CopyrightPC
import { ref } from 'vue'
import { useRoute } from 'vue-router'
const showHeadFoot = ref(false)
const router = useRoute()
console.log(router)
if (router.path === '/') {
  showHeadFoot.value = true
}
</script>

<template>
  <div>
    <Header
      v-if="showHeadFoot"
      :cssStyle="{ position: 'fixed', top: 0, left: 0, zIndex: 3 }"
    ></Header>
    <RouterView></RouterView>
    <Footer v-if="showHeadFoot"></Footer>
    <Copyright></Copyright>
  </div>
</template>

<style scoped></style>
