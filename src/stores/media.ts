import { ref } from 'vue'
import { defineStore } from 'pinia'

const _isMobile = window.innerWidth <= 768

export const useMediaStore = defineStore('media', () => {
    const isMobile = ref(_isMobile)

    function change(val){
        console.log('store change:',val)
        isMobile.value = val
    }

    return { isMobile, change }
})