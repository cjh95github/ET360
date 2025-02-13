<script setup lang="ts">
import { RouterView } from 'vue-router'
import HeaderPC from './header.vue'
import HeaderMobile from './headerMobile.vue'
import FooterPC from './footer.vue'
import FooterMobile from './footer.vue'
import Copyright from './copyright.vue'
import isMobile from '../utils/isMobile.js'

const Header = isMobile() ? HeaderMobile : HeaderPC
const Footer = isMobile() ? FooterMobile : FooterPC
</script>

<template>
  <div>
    <Header :cssStyle="{ position: 'fixed', top: 0, left: 0, zIndex: 3 }"></Header>
    <RouterView></RouterView>
    <Footer></Footer>
    <Copyright></Copyright>
  </div>
</template>

<style scoped></style>
