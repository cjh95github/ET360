<template>
  <van-nav-bar title="uploader" />

  <div class="h2">基础用法</div>
  <div class="wrapper">
    <van-uploader :after-read="afterRead" />
  </div>

  <div class="h2">文件预览</div>
  <div class="wrapper">
    <van-uploader v-model="fileList" multiple />
  </div>

  <div class="h2">上传状态</div>
  <div class="wrapper">
    <van-uploader v-model="fileList1" :after-read="afterRead1" />
  </div>

  <div class="h2">限制上传数量</div>
  <div class="wrapper">
    <van-uploader v-model="fileList2" multiple :max-count="2" />
  </div>

  <div class="h2">限制上传大小</div>
  <div class="wrapper">
    <van-uploader multiple :max-size="500 * 1024" @oversize="onOversize" />
    <van-uploader multiple :max-size="isOverSize" />
  </div>

  <div class="h2">自定义上传样式</div>
  <div class="wrapper">
    <van-uploader>
      <van-button icon="plus" type="primary">上传文件</van-button>
    </van-uploader>
  </div>

  <div class="h2">自定义预览样式</div>
  <div class="wrapper">
    <van-uploader v-model="fileList3">
      <template #preview-cover="{ file }">
        <div class="preview-cover van-ellipsis">{{ file.name }}</div>
      </template>
    </van-uploader>
  </div>

  <div class="h2">自定义预览大小</div>
  <div class="wrapper">
    <!-- 不指定单位，默认为 px -->
    <van-uploader v-model="fileList4" preview-size="60" />
    <!-- 指定单位，支持 rem, vh, vw -->
    <van-uploader v-model="fileList5" preview-size="5rem" />

    <van-uploader v-model="fileList6" :preview-size="[60, 40]" />
  </div>

  <div class="h2">上传前置处理</div>
  <div class="wrapper">
    <van-uploader :before-read="beforeRead" />
  </div>

  <div class="h2">禁用文件上传</div>
  <div class="wrapper">
    <van-uploader disabled />
  </div>

  <div class="h2">自定义单个图片预览</div>
  <div class="wrapper">
    <van-uploader v-model="fileList7" :deletable="false" />
  </div>

  <div class="h2">开启覆盖上传</div>
  <div class="wrapper">
    <van-uploader v-model="fileList8" reupload max-count="2" />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { showToast } from '@design-middle-center/fuse-design-mobile'

const afterRead = (file) => {
  // 此时可以自行将文件上传至服务器
  console.log(file)
}

const fileList = ref([
  { url: 'https://fastly.jsdelivr.net/npm/@vant/assets/leaf.jpeg' },
  // Uploader 根据文件后缀来判断是否为图片文件
  // 如果图片 URL 中不包含类型信息，可以添加 isImage 标记来声明
  { url: 'https://cloud-image', isImage: true }
])

const fileList1 = ref([
  {
    url: 'https://fastly.jsdelivr.net/npm/@vant/assets/leaf.jpeg',
    status: 'uploading',
    message: '上传中...'
  },
  {
    url: 'https://fastly.jsdelivr.net/npm/@vant/assets/tree.jpeg',
    status: 'failed',
    message: '上传失败'
  }
])

const afterRead1 = (file) => {
  file.status = 'uploading'
  file.message = '上传中...'

  setTimeout(() => {
    file.status = 'failed'
    file.message = '上传失败'
  }, 1000)
}

const fileList2 = ref([])

const onOversize = (file) => {
  console.log(file)
  showToast('文件大小不能超过 500kb')
}

const isOverSize = (file) => {
  const maxSize = file.type === 'image/jpeg' ? 500 * 1024 : 1000 * 1024
  return file.size >= maxSize
}

const fileList3 = ref([])

const fileList4 = ref([])
const fileList5 = ref([])
const fileList6 = ref([])

const beforeRead = (file) => {
  if (file.type !== 'image/jpeg') {
    showToast('请上传 jpg 格式图片')
    return false
  }
  return true
}

const fileList7 = ref([
  {
    url: 'https://fastly.jsdelivr.net/npm/@vant/assets/sand.jpeg',
    deletable: true,
    beforeDelete: () => {
      showToast('删除前置处理')
    }
  },
  {
    url: 'https://fastly.jsdelivr.net/npm/@vant/assets/tree.jpeg',
    imageFit: 'contain'
  }
])

const fileList8 = ref([{ url: 'https://fastly.jsdelivr.net/npm/@vant/assets/leaf.jpeg' }])
</script>

<style lang="scss" scoped>
.wrapper {
  padding: 0 16px;
}
.preview-cover {
  position: absolute;
  bottom: 0;
  box-sizing: border-box;
  width: 100%;
  padding: 4px;
  color: #fff;
  font-size: 12px;
  text-align: center;
  background: rgba(0, 0, 0, 0.3);
}
</style>
