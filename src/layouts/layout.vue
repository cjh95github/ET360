<script setup lang="ts">
import { RouterView } from 'vue-router'
import Header from './header.vue'
import Footer from './footer.vue'
import Copyright from './copyright.vue'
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
