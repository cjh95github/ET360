<template>
  <van-nav-bar title="highlight" />

  <div class="h2">基础用法</div>
  <div class="wrapper">
    <van-highlight :keywords="keywords" :source-string="text" />
  </div>

  <div class="h2">多字符匹配</div>
  <div class="wrapper">
    <van-highlight :keywords="keywords1" :source-string="text" />
  </div>

  <div class="h2">设置高亮标签类名</div>
  <div class="wrapper">
    <van-highlight :keywords="keywords2" :source-string="text" highlight-class="custom-class" />
  </div>
</template>

<script setup>
const text = '慢慢来，不要急，生活给你出了难题，可也终有一天会给出答案。'
const keywords = '难题'

const keywords1 = ['难题', '终有一天', '答案']

const keywords2 = '生活';
</script>

<style lang="scss" scoped>
.wrapper {
  padding: 0 16px;
}

:deep(.custom-class) {
  color: red;
}
</style>
