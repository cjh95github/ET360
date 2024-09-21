<script setup lang="ts">
  import {ConfigProvider, Button} from 'ant-design-vue'
</script>

<template>
  <ConfigProvider  :theme="{
      token: {
        colorPrimary: '#ff0000',
      },
    }">
    <Button>里面的</Button>
    <slot></slot>
  </ConfigProvider>
</template>


