<template>
  <van-nav-bar title="popup" />
  <div class="h2">基础用法</div>
  <van-cell title="展示弹出层" is-link @click="show = true" />
  <van-popup v-model:show="show" :style="{ padding: '64px' }">内容</van-popup>

  <div class="h2">弹出位置</div>
  <div class="wrapper">
    <van-row>
      <van-col span="6">
        <div class="arrow-wrapper" @click="showTop = true">
          <van-icon size="35" name="arrow-up" />
          <div>顶部弹出</div>
        </div>
      </van-col>
      <van-col span="6">
        <div class="arrow-wrapper" @click="showBottom = true">
          <van-icon size="35" name="arrow-down" />
          <div>底部弹出</div>
        </div>
      </van-col>
      <van-col span="6">
        <div class="arrow-wrapper" @click="showLeft = true">
          <van-icon size="35" name="arrow-left" />
          <div>左侧弹出</div>
        </div>
      </van-col>
      <van-col span="6" @click="showRight = true">
        <div class="arrow-wrapper" style="border-right: none">
          <van-icon size="35" name="arrow" />
          <div>右侧弹出</div>
        </div>
      </van-col>
    </van-row>
  </div>
  <!-- 顶部弹出 -->
  <van-popup v-model:show="showTop" position="top" :style="{ height: '30%' }" />

  <!-- 底部弹出 -->
  <van-popup v-model:show="showBottom" position="bottom" :style="{ height: '30%' }" />

  <!-- 左侧弹出 -->
  <van-popup v-model:show="showLeft" position="left" :style="{ width: '30%', height: '100%' }" />

  <!-- 右侧弹出 -->
  <van-popup v-model:show="showRight" position="right" :style="{ width: '30%', height: '100%' }" />

  <div class="h2">关闭图标</div>
  <van-cell title="关闭图标" is-link @click="show1 = true" />
  <van-cell title="自定义图标" is-link @click="show2 = true" />
  <van-cell title="图标位置" is-link @click="show3 = true" />

  <van-popup v-model:show="show1" closeable position="bottom" :style="{ height: '30%' }" />
  <!-- 自定义图标 -->
  <van-popup
    v-model:show="show2"
    closeable
    close-icon="close"
    position="bottom"
    :style="{ height: '30%' }"
  />
  <!-- 图标位置 -->
  <van-popup
    v-model:show="show3"
    closeable
    close-icon-position="top-left"
    position="bottom"
    :style="{ height: '30%' }"
  />

  <div class="h2">圆角弹窗</div>
  <van-cell title="圆角弹窗(居中)" is-link @click="showCenter1 = true" />
  <van-cell title="圆角弹窗(底部)" is-link @click="showBottom1 = true" />

  <!-- 圆角弹窗（居中） -->
  <van-popup v-model:show="showCenter1" round :style="{ padding: '64px' }" />

  <!-- 圆角弹窗（底部） -->
  <van-popup v-model:show="showBottom1" round position="bottom" :style="{ height: '30%' }" />

  <div class="h2">事件监听</div>
  <van-cell title="监听点击事件" is-link @click="show4 = true" />
  <van-cell title="监听显示事件" is-link @click="show5 = true" />

  <van-popup
    v-model:show="show4"
    position="bottom"
    :style="{ height: '30%' }"
    closeable
    @click-overlay="onClickOverlay"
    @click-close-icon="onClickCloseIcon"
  />

  <van-popup
    v-model:show="show5"
    position="bottom"
    :style="{ height: '30%' }"
    @open="showToast('open')"
    @opened="showToast('opened')"
    @close="showToast('close')"
    @closed="showToast('closed')"
  />

  <div class="h2">指定挂载节点</div>
  <van-cell title="指定挂载节点" is-link @click="show6 = true" />

  <!-- 挂载到 body 节点下 -->
  <van-popup v-model:show="show6" teleport="body" />
</template>
<script setup>
import { ref } from 'vue'
import { showToast } from '@design-middle-center/fuse-design-mobile'

const show = ref(false)

const showTop = ref(false)
const showBottom = ref(false)
const showLeft = ref(false)
const showRight = ref(false)

const show1 = ref(false)
const show2 = ref(false)
const show3 = ref(false)

const showCenter1 = ref(false)
const showBottom1 = ref(false)

const show4 = ref(false)

const onClickOverlay = () => {
  showToast('click-overlay')
}
const onClickCloseIcon = () => {
  showToast('click-close-icon')
}

const show5 = ref(false)

const show6 = ref(false)
</script>

<style lang="scss" scoped>
.wrapper {
  padding: 0 16px;
}

.arrow-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-around;
  height: 80px;
  cursor: pointer;
  border-right: 1px solid #eee;
  background-color: white;
  &:active {
    background-color: #f2f3f5;
  }
}
</style>
