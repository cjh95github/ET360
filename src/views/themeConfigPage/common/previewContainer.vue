<!--
 * @Author: panchen panchen1@mychery.com
 * @Date: 2025-04-02 10:59:39
 * @LastEditors: panchen panchen1@mychery.com
 * @LastEditTime: 2025-04-08 19:54:09
 * @Description: 
-->
<template>
  <div class="preview-container">
    <div class="page-name">{{ name }}</div>
    <div class="page-content">
      <slot></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  name: string
}>()
</script>

<style lang="scss" scoped>
.preview-container {
  width: 320px;
  height: 100%;
  .page-name {
    font-size: 16px;
    font-weight: 380;
    line-height: 24px;
    text-align: center;
    color: #081225;
    margin-bottom: 12px;
  }
  .page-content {
    height: calc(100% - 44px);
    border-radius: 12px;
    background: #ffffff;
    border: 6px solid #e1e1e1;
    display: flex;
    flex-direction: column;
    gap: 20px;
  }
}
</style>
