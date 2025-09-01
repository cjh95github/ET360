<template>
  <div
    class="fuse-theme-editor-enter-btn"
    :style="{
      left: `${x}px`,
      top: `${y}px`,
      position: isFixed ? 'fixed' : '',
      cursor: isDragging ? 'move' : 'pointer',
      ...(props.options.style || {})
    }"
    @mousedown.prevent="startDrag"
    @click="openModal"
  >
    <svg
      class="skin-icon"
      xmlns="http://www.w3.org/2000/svg"
      xmlns:xlink="http://www.w3.org/1999/xlink"
      version="1.1"
      width="16"
      height="16"
      fill="currentColor"
      viewBox="0 0 16 16"
    >
      <defs>
        <clipPath id="master_svg0_2581_236480">
          <rect x="0" y="0" width="16" height="16" rx="0" />
        </clipPath>
      </defs>
      <g clip-path="url(#master_svg0_2581_236480)">
        <g>
          <path
            d="M13.59375,1.968750865562C13.59375,1.968750865562,10.37187,1.968750865562,10.37187,1.968750865562C10.1,1.968750865562,9.85781,2.154688,9.79375,2.426563C9.59844,3.25156,8.85937,3.84375,8,3.84375C7.14063,3.84375,6.40156,3.25156,6.20625,2.426563C6.17578,2.296162,6.10205,2.179923,5.99707,2.096788C5.89208,2.0136524,5.76204,1.968522084,5.6281300000000005,1.968750865562C5.6281300000000005,1.968750865562,2.40625,1.968750865562,2.40625,1.968750865562C2.2239139999999997,1.968750865562,2.049045,2.0411837,1.9201139999999999,2.170115C1.7911828,2.299046,1.71875,2.473915,1.71875,2.656251C1.71875,2.656251,1.71875,6.59375,1.71875,6.59375C1.71875,6.77609,1.7911828,6.95096,1.9201139999999999,7.07989C2.049045,7.20882,2.2239139999999997,7.28125,2.40625,7.28125C2.40625,7.28125,3.57813,7.28125,3.57813,7.28125C3.57813,7.28125,3.57813,13.34375,3.57813,13.34375C3.57813,13.52605,3.65056,13.70095,3.77949,13.82985C3.90842,13.95885,4.08329,14.03125,4.26563,14.03125C4.26563,14.03125,11.73435,14.03125,11.73435,14.03125C11.91675,14.03125,12.09155,13.95885,12.22055,13.82985C12.34945,13.70095,12.42185,13.52605,12.42185,13.34375C12.42185,13.34375,12.42185,7.28125,12.42185,7.28125C12.42185,7.28125,13.59375,7.28125,13.59375,7.28125C13.77605,7.28125,13.95095,7.20882,14.07985,7.07989C14.20885,6.95096,14.28125,6.77609,14.28125,6.59375C14.28125,6.59375,14.28125,2.656251,14.28125,2.656251C14.28125,2.473915,14.20885,2.299046,14.07985,2.170115C13.95095,2.0411837,13.77605,1.968750865562,13.59375,1.968750865562C13.59375,1.968750865562,13.59375,1.968750865562,13.59375,1.968750865562ZM13.15625,6.15625C13.15625,6.15625,11.29687,6.15625,11.29687,6.15625C11.29687,6.15625,11.29687,12.90625,11.29687,12.90625C11.29687,12.90625,4.70313,12.90625,4.70313,12.90625C4.70313,12.90625,4.70313,6.15625,4.70313,6.15625C4.70313,6.15625,2.84375,6.15625,2.84375,6.15625C2.84375,6.15625,2.84375,3.09375,2.84375,3.09375C2.84375,3.09375,5.23906,3.09375,5.23906,3.09375C5.67969,4.20625,6.7625,4.96875,8,4.96875C9.2375,4.96875,10.32031,4.20625,10.76094,3.09375C10.76094,3.09375,13.15625,3.09375,13.15625,3.09375C13.15625,3.09375,13.15625,6.15625,13.15625,6.15625Z"
          />
        </g>
      </g>
    </svg>
  </div>
</template>

<script setup>
import { ref, onBeforeUnmount, onMounted } from 'vue'

const props = defineProps({
  options: {}
})
console.log('rops.options.domElement', props.options.domElement)
const isFixed = ref(!(props.options.domElement && document.querySelector(props.options.domElement)))
const { top, left, right, bottom } = props.options
const emits = defineEmits(['showModal'])
// 解析位置字符串，返回数值
const parsePosition = (position, value) => {
  if (!value) return 0
  if (value.endsWith('%')) {
    const percentage = parseFloat(value) / 100
    return percentage * (position === 'y' ? window.innerHeight : window.innerWidth)
  }
  return parseFloat(value)
}
const x = ref(left ? parsePosition('x', left) : window.innerWidth - parsePosition('x', right) - 60)
const y = ref(top ? parsePosition('y', top) : window.innerHeight - parsePosition('y', bottom) - 60)
const isDragging = ref(false)

// 记录拖动初始位置
const startX = ref(0)
const startY = ref(0)
const elementStartX = ref(0)
const elementStartY = ref(0)

const openModal = () => {
  console.log('openModal')
  if (isFixed.value || props.options.allowDrag) return
  emits('showModal')
}
const startDrag = (event) => {
  if (!isFixed.value && !props.options.allowDrag) {
    return
  }
  isDragging.value = true

  // 记录初始位置
  startX.value = event.clientX
  startY.value = event.clientY
  elementStartX.value = x.value
  elementStartY.value = y.value

  // 添加文档级监听
  if (props.options.allowDrag && isFixed.value) {
    // 允许拖拽，并且是固定位置
    document.addEventListener('mousemove', drag)
    document.addEventListener('mouseup', endDrag)
  }
}

const resizeDrag = () => {
  // 边界检查
  // const maxX = window.innerWidth - 70 // 60为元素宽度
  x.value = left ? parsePosition('x', left) : window.innerWidth - parsePosition('x', right) - 60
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
  console.log('asd')
  if (!isDragging.value) return

  isDragging.value = false

  // 自动吸附到右侧
  // x.value = window.innerWidth - 70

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
  width: 16px;
  height: 16px;
  pointer-events: none; /* 防止图片干扰拖动事件 */
}
</style>
