<script setup lang="js">
import { Button } from 'vant'
</script>
<template>
  <Button v-bind="$attrs">
    <slot></slot>
  </Button>
</template>
