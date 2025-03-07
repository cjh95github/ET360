<template>
  <div
    class="fuse-theme-editor-enter-btn"
    :style="{
      left: `${x}px`,
      top: `${y}px`,
      position: 'fixed',
      cursor: isDragging ? 'move' : 'pointer'
    }"
    @mousedown.prevent="startDrag"
  >
    <img src="../images/skinIcon.svg" alt="可移动图片" class="skin-icon" />
  </div>
</template>

<script setup>
import { ref, onBeforeUnmount, onMounted } from 'vue'

const emits = defineEmits(['showModal'])

// 初始位置在右下角
const x = ref(window.innerWidth - 70)
const y = ref(window.innerHeight - 100)
const isDragging = ref(false)

// 记录拖动初始位置
const startX = ref(0)
const startY = ref(0)
const elementStartX = ref(0)
const elementStartY = ref(0)

const startDrag = (event) => {
  isDragging.value = true

  // 记录初始位置
  startX.value = event.clientX
  startY.value = event.clientY
  elementStartX.value = x.value
  elementStartY.value = y.value

  // 添加文档级监听
  document.addEventListener('mousemove', drag)
  document.addEventListener('mouseup', endDrag)
}

const resizeDrag = () => {
  // 边界检查
  const maxX = window.innerWidth - 70 // 60为元素宽度
  x.value = maxX
}

const drag = (event) => {
  if (!isDragging.value) return

  // 计算移动距离
  const dx = event.clientX - startX.value
  const dy = event.clientY - startY.value

  // 更新位置（保持边界在可视区域内）
  const newX = elementStartX.value + dx
  const newY = elementStartY.value + dy

  // 边界检查
  const maxX = window.innerWidth - 60 // 60为元素宽度
  const minX = 0
  const maxY = window.innerHeight - 60
  const minY = 0

  x.value = Math.max(minX, Math.min(newX, maxX))
  y.value = Math.max(minY, Math.min(newY, maxY))
}

const endDrag = (event) => {
  if (!isDragging.value) return

  isDragging.value = false

  // 自动吸附到右侧
  x.value = window.innerWidth - 70

  // 判断是否触发点击事件（移动距离小于5px视为点击）
  const moveDistance = Math.sqrt(
    (x.value - elementStartX.value) ** 2 + (y.value - elementStartY.value) ** 2
  )

  if (moveDistance < 5) {
    emits('showModal')
  }

  // 移除监听
  document.removeEventListener('mousemove', drag)
  document.removeEventListener('mouseup', endDrag)
}
onMounted(() => {
  window.addEventListener('resize', resizeDrag)
})
// 确保组件卸载时清除监听
onBeforeUnmount(() => {
  document.removeEventListener('mousemove', drag)
  document.removeEventListener('mouseup', endDrag)
  window.removeEventListener('resize', resizeDrag)
})
</script>

<style scoped>
.fuse-theme-editor-enter-btn {
  z-index: 9999;
}

.skin-icon {
  width: 60px;
  height: 60px;
  pointer-events: none; /* 防止图片干扰拖动事件 */
}
</style>
