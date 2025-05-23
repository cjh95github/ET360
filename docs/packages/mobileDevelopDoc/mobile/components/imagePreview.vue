<template>
  <van-nav-bar title="imagePreview" />

  <div class="h2">基础用法</div>
  <van-cell
    title="预览图片"
    is-link
    @click="
      showImagePreview([
        'https://fastly.jsdelivr.net/npm/@vant/assets/apple-1.jpeg',
        'https://fastly.jsdelivr.net/npm/@vant/assets/apple-2.jpeg'
      ])
    "
  />

  <div class="h2">传入配置项</div>
  <van-cell
    title="指定初始位置"
    is-link
    @click="
      showImagePreview({
        images: [
          'https://fastly.jsdelivr.net/npm/@vant/assets/apple-1.jpeg',
          'https://fastly.jsdelivr.net/npm/@vant/assets/apple-2.jpeg'
        ],
        startPosition: 1
      })
    "
  />
  <van-cell
    title="展示关闭按钮"
    is-link
    @click="
      showImagePreview({
        images: [
          'https://fastly.jsdelivr.net/npm/@vant/assets/apple-1.jpeg',
          'https://fastly.jsdelivr.net/npm/@vant/assets/apple-2.jpeg'
        ],
        closeable: true
      })
    "
  />
  <van-cell
    title="监听关闭事件"
    is-link
    @click="
      showImagePreview({
        images: [
          'https://fastly.jsdelivr.net/npm/@vant/assets/apple-1.jpeg',
          'https://fastly.jsdelivr.net/npm/@vant/assets/apple-2.jpeg'
        ],
        onClose() {
          showToast('关闭')
        }
      })
    "
  />

  <div class="h2">异步关闭</div>
  <van-cell title="监听关闭事件" is-link @click="onCellClick" />

  <div class="h2">使用 ImagePreview 组件</div>
  <van-cell title="使用 ImagePreview 组件" is-link @click="show = true" />

  <van-image-preview v-model:show="show" :images="images" @change="onChange">
    <template v-slot:index>第{{ index + 1 }}页</template>
  </van-image-preview>

  <div class="h2">使用 image 插槽</div>
  <van-cell title="使用 image 插槽" is-link @click="show1 = true" />

  <van-image-preview v-model:show="show1" :images="images1" :close-on-click-image="false">
    <template #image="{ src }">
      <video style="width: 100%" controls>
        <source :src="src" />
      </video>
    </template>
  </van-image-preview>
</template>

<script setup>
import { ref } from 'vue'
import { showImagePreview, showToast } from '@design-middle-center/fuse-design-mobile'

const onCellClick = () => {
  const instance = showImagePreview({
    images: [
      'https://fastly.jsdelivr.net/npm/@vant/assets/apple-1.jpeg',
      'https://fastly.jsdelivr.net/npm/@vant/assets/apple-2.jpeg'
    ],
    beforeClose: () => false
  })

  setTimeout(() => {
    // 调用实例上的 close 方法手动关闭图片预览
    instance.close()
  }, 2000)
}

const show = ref(false)
const index = ref(0)
const images = [
  'https://fastly.jsdelivr.net/npm/@vant/assets/apple-1.jpeg',
  'https://fastly.jsdelivr.net/npm/@vant/assets/apple-2.jpeg'
]
const onChange = (newIndex) => {
  index.value = newIndex
}

const show1 = ref(false)
const images1 = [
  'https://www.w3school.com.cn/i/movie.ogg',
  'https://www.w3school.com.cn/i/movie.ogg',
  'https://www.w3school.com.cn/i/movie.ogg'
]
</script>
