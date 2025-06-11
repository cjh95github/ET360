<template>
  <a class="custom-nav" :href="hostUrl" target="_self">
    <div class="home-menu">
      <img class="home-icon-black" :src="imgUrl" alt="" />
      <img class="home-icon-white" :src="imgUrlWhite" alt="" />
    </div>
  </a>
</template>
<script lang="ts" setup>
import imgUrl from '/web-home.png'
import imgUrlWhite from '/web_home_white.png'
const env = import.meta.env.MODE === 'development' ? 'development' : process.env.VP_MODE
const hostUrl = env === 'production' ? 'https://fuse.mychery.com' : 'https://sit-fuse.mychery.com'
console.log('hostUrl', hostUrl, import.meta.env.MODE)
</script>
<style scoped>
.custom-nav {
  line-height: var(--vp-nav-height);
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 12px;
}
.home-menu {
  display: inline-block;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  transition: 0.3s ease-in-out;
  cursor: pointer;
}
.home-menu .home-icon-white {
  display: none;
}
.dark .home-menu .home-icon-black {
  display: none;
}
.dark .home-menu .home-icon-white {
  display: block !important;
}
.home-menu:hover {
  background-color: #f0f3f4;
}
.dark .home-menu:hover {
  background-color: rgba(255, 255, 255, 0.1);
}
.home-menu img {
  width: 18px;
  height: 18px;
}

@media screen and (max-width: 768px) {
  .custom-nav {
    line-height: var(--vp-nav-height);
    text-align: center;
    display: flex;
    align-items: center;
    justify-content: flex-start;
    padding: 12px 12px 12px 0;
  }
}
</style>
