<!--
 * @Author: panchen panchen1@mychery.com
 * @Date: 2025-04-08 15:19:06
 * @LastEditors: panchen panchen1@mychery.com
 * @LastEditTime: 2025-04-08 15:21:09
 * @Description: 
-->
<template>
  <div class="page-container">
    <slot></slot>
  </div>
</template>

<style lang="scss" scoped>
.page-container {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #f5f5f5;
}
</style>
