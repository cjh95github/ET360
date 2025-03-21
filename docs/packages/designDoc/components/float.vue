<script setup></script>
<template>
  <div style="width: 100%; display: flex; justify-content: space-between; align-items: center">
    <div style="width: 49%">
      <slot name="left"></slot>
    </div>
    <div style="width: 49%">
      <slot name="right"></slot>
    </div>
  </div>
</template>
