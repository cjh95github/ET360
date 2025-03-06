<template>
  <div
      class="fuse-theme-editor-enter-btn"
      @click="parentsModel"
      draggable="true"
      @mousedown="startDrag"
      @mousemove="drag"
      @mouseup="endDrag"
      :style="{ left: `${x}px`, top: `${y}px`, position: 'fixed', cursor: isDragging ? 'move' : ''}">
    <!-- 图片元素，绑定鼠标事件 -->
    <img 
      src="../images/skinIcon.svg"
      alt="可移动图片"
      draggable="true"
      class="skin-icon"
    />
  </div>
  <!-- @mouseleave="endDrag" -->
</template>

<script setup>
  import { ref } from 'vue';

  const emits = defineEmits(['showModal']);

  // 定义变量来存储图片的位置和拖动状态
  const x = ref(window.innerWidth - 100);
  const y = ref(window.innerHeight - 100);
  const isDragging = ref(false);
  let offsetX = 0;
  let offsetY = 0;
  const cacheStartX = ref(x.value)
  const cacheStartY = ref(y.value)
  const cacheEndX = ref(x.value)
  const cacheEndY = ref(y.value)
  const defaultX = window.innerWidth - 100

  // 鼠标按下事件处理函数
  const startDrag = (event) => {
    cacheStartX.value = x.value
    cacheStartY.value = y.value
    isDragging.value = true;
    // 计算鼠标相对于图片左上角的偏移量
    offsetX = event.clientX - x.value;
    offsetY = event.clientY - y.value;
    // 阻止默认行为，避免浏览器默认拖拽行为,不加移动事件默认不触发，会出现异常
    event.preventDefault();
  };

  // 鼠标移动事件处理函数
  const drag = (event) => {
    if (isDragging.value) {
      // 根据鼠标位置和偏移量更新图片的位置
      x.value = event.clientX - offsetX;
      y.value = event.clientY - offsetY;
    }
  };

  // 鼠标松开或离开事件处理函数
  const endDrag = () => {
    if(x.value < defaultX) {
      x.value = defaultX
    }
    cacheEndX.value = x.value
    cacheEndY.value = y.value
    isDragging.value = false;
  };

  const parentsModel = () => {
    if(cacheStartX.value == cacheEndX.value && cacheStartY.value == cacheEndY.value) {
      emits('showModal');
    }
  }
</script>

<style scoped>
.fuse-theme-editor-enter-btn {
  z-index: 9;
}
.skin-icon {
  width: 60px;
  height: 60px;
}
</style>