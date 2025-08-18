<!--组件复用深度分析-->
<template>
  <div>
    <div class="part-header">
      <h1>组件复用深度分析</h1>
    </div>
    <div class="part-content">
      <div class="left">
        <a-card title="敬请期待" :bordered="false" style="width: 300px">
          <p>...</p>
          <p>...</p>
        </a-card>
      </div>
      <div class="right"></div>
    </div>
  </div>
</template>
<script setup></script>

<style scoped lang="scss">
.part-content {
  min-height: 400px;
}
</style>
