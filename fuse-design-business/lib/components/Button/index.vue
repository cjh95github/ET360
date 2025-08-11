<template>
  <button class="my-button" :class="[type, size]" @click="handleClick">
    <slot></slot>
  </button>
</template>

<script lang="ts">
import './style.css'
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'MyButton',
  props: {
    type: {
      type: String,
      default: 'default',
      validator: (val: string) => {
        return ['default', 'primary', 'success', 'warning', 'danger'].includes(val)
      }
    },
    size: {
      type: String,
      default: 'medium',
      validator: (val: string) => {
        return ['small', 'medium', 'large'].includes(val)
      }
    }
  },
  emits: ['click'],
  setup(props, { emit }) {
    const handleClick = (e: Event) => {
      emit('click', e)
    }

    return {
      handleClick
    }
  }
})
</script>

<style scoped>
.my-button {
  /* 基础样式 */
}
/* 其他样式 */
</style>
