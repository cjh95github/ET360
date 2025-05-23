<template>
  <van-nav-bar title="noticeBar" />

  <div class="h2">基础用法</div>
  <van-notice-bar
    left-icon="volume-o"
    text="无论我们能活多久，我们能够享受的只有无法分割的此刻，此外别无其他。"
  />

  <div class="h2">滚动播放</div>
  <!-- 文字较短时，通过设置 scrollable 属性开启滚动播放 -->
  <van-notice-bar scrollable text="米袋虽空——樱花开哉！" />

  <!-- 文字较长时，通过禁用 scrollable 属性关闭滚动播放 -->
  <van-notice-bar
    :scrollable="false"
    text="不会回头的东西有四件：说出口的话、离弦的箭、逝去的生活和失去的机会。"
  />

  <div class="h2">多行展示</div>
  <van-notice-bar
    wrapable
    :scrollable="false"
    text="不会回头的东西有四件：说出口的话、离弦的箭、逝去的生活和失去的机会。"
  />

  <div class="h2">通知栏模式</div>
  <!-- closeable 模式，在右侧显示关闭按钮 -->
  <van-notice-bar mode="closeable">米袋虽空——樱花开哉！</van-notice-bar>

  <!-- link 模式，在右侧显示链接箭头 -->
  <van-notice-bar mode="link">米袋虽空——樱花开哉！</van-notice-bar>

  <div class="h2">自定义样式</div>
  <van-notice-bar color="#1989fa" background="#ecf9ff" left-icon="info-o">
    米袋虽空——樱花开哉！
  </van-notice-bar>

  <div class="h2">垂直滚动</div>
  <van-notice-bar left-icon="volume-o" :scrollable="false">
    <van-swipe
      vertical
      class="notice-swipe"
      :autoplay="3000"
      :touchable="false"
      :show-indicators="false"
    >
      <van-swipe-item>明月直入，无心可猜。</van-swipe-item>
      <van-swipe-item>仙人抚我顶，结发受长生。</van-swipe-item>
      <van-swipe-item>今人不见古时月，今月曾经照古人。</van-swipe-item>
    </van-swipe>
  </van-notice-bar>
</template>

<style lang="scss" scoped>
.notice-swipe {
  height: 40px;
  line-height: 40px;
}
</style>
