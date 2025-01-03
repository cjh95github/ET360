<template>
  <!-- 内饰切换容器 -->
  <div class="container" ref="chairwrapRef">
    <div class="imgs" :style="{ height: _innerHeight + 'px' }">
      <template v-for="(item, index) in props.imgUrls" :key="index">
        <img :src="item" class="img" alt="Image description" :style="getItemStyle(index)" />
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref, reactive, nextTick, watch } from 'vue'

const chairwrapRef = ref(null)
const containerRef = ref(null)

const props = defineProps({
  imgUrls: {
    type: Array,
    default: () => []
  },
  container: {
    type: Object,
    default: () => {}
  }
})
watch(
  () => props.container,
  (newContainer) => {
    console.log(newContainer.offsetHeight)
    containerRef.value = newContainer
    _innerHeight.value = newContainer.offsetHeight
    newContainer.addEventListener('scroll', handleScroll)
    chairwrapRef.value.style.height = newContainer.offsetHeight * 2 + 'px'
  }
)
const _innerHeight = ref(0)
const imgUrls = reactive(props.imgUrls)

const styles: Array<{ zIndex: number; clipPath: String }> = reactive(
  props.imgUrls.map((item, index) => {
    if (index === 0) {
      return { zIndex: index + 1, clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)' }
    } else {
      return { zIndex: index + 1, clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)' }
    }
  })
)

const getItemStyle = (index: number) => {
  return styles[index]
}

const handleScroll = async () => {
  await nextTick()
  const rateStep = 1 / (imgUrls.length - 1)
  if (chairwrapRef.value) {
    const { top: moduleTop } = chairwrapRef.value.getBoundingClientRect()
    const { top: containerTop } = containerRef.value.getBoundingClientRect()
    const top = moduleTop - containerTop
    // console.log(top, 888)
    if (top > 0) return
    const rate = Math.abs(top) / _innerHeight.value
    styles.map((item, i) => {
      if (i !== 0) {
        const startRate = rateStep * (i - 1)
        const endRate = startRate + rateStep > 1 ? 1 : startRate + rateStep
        console.log(i, rate, 'rate', startRate, endRate, styles.length)
        if (rate < startRate || rate > endRate) return
        const res: number = Number((((rate - startRate) / rateStep) * 100).toFixed(2))
        console.log('i:', i, 'res:', res, 100 - res)
        item['clipPath'] = `polygon(0% ${100 - res}%, 100% ${100 - res}%, 100% 100%, 0% 100%)`
      }
    })
    // for (let i = 0; i < styles.length; i++) {
    //   console.log(i,'i')
    //   if (i !== 0) {
    //     const startRate = rateStep * (i - 1);
    //     const endRate = startRate + rateStep > 1 ? 1 : startRate + rateStep;
    //     console.log(i,rate,'rate',startRate,endRate,styles.length);
    //     if (rate < startRate || rate > endRate) return;
    //     const res: number = Number((((rate - startRate) / rateStep) * 100).toFixed(2));
    //     console.log("i:", i, "res:", res, 100 - res)
    //     styles[i]['clipPath'] = `polygon(0% ${100 - res}%, 100% ${100 - res}%, 100% 100%, 0% 100%)`;
    //   }
    // }
  }
}

onUnmounted(async () => {
  containerRef.value.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.module {
  height: 100vh;
}

.module {
  position: relative;
}

.module img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.container {
  position: relative;
  .imgs {
    position: sticky;
    overflow: hidden;
    inset-block-start: 0px;
    height: 100vh;

    .img {
      position: absolute;
      width: 100%;
      height: 100%;
      left: 0;
      top: 0;
    }
  }
}
</style>
