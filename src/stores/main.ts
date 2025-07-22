import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useMainStore = defineStore('main', () => {
  const headBlackStatus = ref(false)
  const handleAllBlackStatus = ref(false)
  function setHeadStatus(status: boolean) {
    headBlackStatus.value = status
  }
  function setAllBlackStatus(status: boolean) {
    handleAllBlackStatus.value = status
  }
  return { headBlackStatus, handleAllBlackStatus, setHeadStatus, setAllBlackStatus }
})
