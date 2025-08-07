import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useMainStore = defineStore('main', () => {
  const headBlackStatus = ref(false)
  const headLogoClass = ref('')
  const handleAllBlackStatus = ref(false)
  function setHeadStatus(status: boolean) {
    headBlackStatus.value = status
  }
  function setAllBlackStatus(status: boolean) {
    handleAllBlackStatus.value = status
  }
  function setHeaderLogoClass(logoClass: string) {
    headLogoClass.value = logoClass
  }
  return { headBlackStatus, headLogoClass, handleAllBlackStatus, setHeadStatus, setAllBlackStatus, setHeaderLogoClass }
})
