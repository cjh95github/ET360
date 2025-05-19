<!--.vitepress/theme/MyLayout.vue-->
<script setup>
import { watch, ref, nextTick } from 'vue'
import VPDocAsideOutline from 'vitepress/dist/client/theme-default/components/VPDocAsideOutline.vue'
import { useData } from 'vitepress'

const { page } = useData()

const isShowNav = ref(true)

const basicSrc = '/vitePress/mobileDevelopDoc/mobile/index.html'

const iframeSrc = ref(basicSrc)

watch(
  page,
  (newPage) => {
    let filePath = newPage.filePath
    if (/mobile\/index.md/.test(filePath)) {
      return
    }

    let params = filePath.split('/').pop().split('.')[0]
    iframeSrc.value = `${basicSrc}?name=${params}`

    if (/mobileDevelopDoc/.test(filePath)) {
      isShowNav.value = false
    } else {
      isShowNav.value = true
    }
    nextTick(() => {
      if (typeof document !== 'undefined') {
        let oDom = document?.querySelector('.VPDoc .aside .aside-container')
        if (/mobileDevelopDoc/.test(filePath)) {
          if (oDom) {
            oDom.style.width = '360px'
            oDom.style.right = '10px'
          }
        } else {
          if (oDom) {
            oDom.style.width = ''
            oDom.style.right = ''
          }
        }
      }
    })
  },
  {
    immediate: true
  }
)
</script>

<template>
  <VPDocAsideOutline v-if="isShowNav" />
  <iframe v-else :src="iframeSrc" frameborder="0" width="100%" height="640px"></iframe>
</template>
