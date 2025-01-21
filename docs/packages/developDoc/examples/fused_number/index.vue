<template>
  <div>
    <FusedNumber :value="12345.6789" :style="{ color: '#ff00ff' }" /><br />
    <FusedNumber :value="'14/50'" /><br />
    <FusedNumber :value="-123456789" isBig /><br />
    <FusedNumber :value="1234567890" isAmount /><br />
    <FusedNumber :value="'+1234567891'" clearFont /><br />
    <FusedNumber :value="1234567893" isAmount isInChart clearFont /><br />
    <FusedNumber :value="1234567892" isPercent fontFamily="MiSans-Regular" />
  </div>
</template>

<script setup>
import { FusedNumber } from '../../../../../fused-design-vue/dist/fused-design-vue-es.js'
import '../../../../../fused-design-vue/dist/style.css'
</script>
