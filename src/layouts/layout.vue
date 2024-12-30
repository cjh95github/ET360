<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import Header from './header.vue'
import {Layout} from 'ant-design-vue'
</script>

<template>
 <div>
   <Header></Header>
   <a-layout>
     <RouterView></RouterView>
   </a-layout>
 </div>
</template>

<style scoped>

</style>