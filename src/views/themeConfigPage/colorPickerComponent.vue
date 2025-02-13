<script setup lang="ts">
import { Sketch } from '@ckpack/vue-color'
import { Popover } from '@design-middle-center/fuse-design-vue'
import { ref, onMounted, watch } from 'vue'
const props = defineProps<{
  value: string
  onChange: (value: string) => void
}>()
const emits = defineEmits(['change'])
const color = ref('')

const changeColor = (val: string) => {
  color.value = val.hex
  emits('change', val.hex)
}
onMounted(() => {
  color.value = props.value
})

watch(
  () => props.value,
  (val) => {
    color.value = val
    console.log('asd')
  },
  {
    immediate: true
  }
)
</script>

<template>
  <Popover placement="bottomRight" trigger="click">
    <template #content>
      <Sketch v-model="color" @update:modelValue="changeColor" />
    </template>
    <div class="color-picker-container">
      <div :style="{ backgroundColor: color }" class="theme-config-color-container"></div>
      <div class="theme-config-color-text">{{ color }}</div>
    </div>
  </Popover>
</template>

<style scoped>
.color-picker-container {
  cursor: pointer;
  border: 1px solid #dee0e4;
  pointer-events: auto;
  height: 32px;
  border-radius: 2px;
  display: flex;
  width: 100px;
  align-items: center;
  justify-content: space-between;
  padding: 3px;
}
.theme-config-color-container {
  width: 24px;
  cursor: pointer;
  border: 1px solid rgba(0, 0, 0, 0.1);
  height: 24px;
  border-radius: 2px;
}
.theme-config-color-text {
  font-size: 14px;
  min-width: 50px;
  margin-inline-start: 8px;
  margin-inline-end: 8px;
  color: rgba(0, 0, 0, 0.7);
  display: inline-block;
}
</style>
