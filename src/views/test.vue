<template>
  <div>
    <div id="PDF" class="skin-test"></div>
  </div>
</template>
<script lang="ts" setup>
import Pdfh5 from 'pdfh5'
import 'pdfh5/css/pdfh5.css'
import { onMounted } from 'vue'
onMounted(() => {
  let pdfurl = decodeURIComponent('/test.pdf')
  let pdfh5 = null
  pdfh5 = new Pdfh5('#PDF', {
    pdfurl: pdfurl
  })
})
</script>
<style scoped>
.skin-test {
  width: 100%;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
