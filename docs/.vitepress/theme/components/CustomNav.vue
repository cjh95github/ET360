<template>
  <a class="custom-nav" :href="hostUrl">
    <div class="home-menu">
      <img src="/vitePress/web-home.png" alt="" />
    </div>
  </a>
</template>
<script lang="ts" setup>
const hostUrl = 'http://fuse.pengbishenghui.top/'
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
.home-menu:hover {
  background-color: #f0f3f4;
}
.home-menu img {
  width: 18px;
  height: 18px;
}
</style>
