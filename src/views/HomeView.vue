<template>
  <a-layout style="height: 100%">
    <a-card class="main-container">
      <div class="moveIn-container">
        <h1 :class="[isMounted && 'displayed']" class="index-title">WELCOME TO FUSE DESIGN!</h1>
        <h1 :class="[isMounted && 'displayed']" class="index-title">WHAT FUSE DESIGN?</h1>
        <h1 :class="[isMounted && 'displayed']" class="index-title">THE BEST UI&TECH TEAM IN WUHOO!</h1>
        <SliderModuleEffectContainer></SliderModuleEffectContainer>
      </div>
    </a-card>
  </a-layout>
</template>

<script setup>
import { useRouter, useRoute } from 'vue-router'
import SliderModuleEffectContainer from '@/chery-design/higherComponents/slideModuleEffectContainer/index.vue'
import {onMounted,watch,ref } from 'vue'
const router = useRouter()
const isMounted = ref(false)
const route = useRoute()

const mounted = async () => {
  // await api.getData('sss')
  console.log(route, 'router')
  isMounted.value = true
}
onMounted(mounted)

</script>
<style scoped>
.index-title{
  text-align: center;
  font-size: 48px;
  cursor: default;
}
.main-container{
  height: 100%;
}
.moveIn-container{
  h1{
    opacity: 0;
  }
}
.displayed{
  opacity: 1!important;
}

</style>
