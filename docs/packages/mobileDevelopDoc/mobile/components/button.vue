<template>
  <van-nav-bar title="button" />
  <div class="h2">按钮类型</div>
  <div class="wrapper">
    <van-space wrap>
      <van-button type="primary">主要按钮</van-button>
      <van-button type="success">成功按钮</van-button>
      <van-button type="default">默认按钮</van-button>
      <van-button type="danger">危险按钮</van-button>
      <van-button type="warning">警告按钮</van-button>
    </van-space>
  </div>

  <div class="h2">朴素按钮</div>
  <div class="wrapper">
    <van-space wrap>
      <van-button plain type="primary">朴素按钮</van-button>
      <van-button plain type="success">朴素按钮</van-button>
    </van-space>
  </div>

  <div class="h2">细边框</div>
  <div class="wrapper">
    <van-space wrap>
      <van-button plain hairline type="primary">细边框按钮</van-button>
      <van-button plain hairline type="success">细边框按钮</van-button>
    </van-space>
  </div>

  <div class="h2">禁用状态</div>
  <div class="wrapper">
    <van-space wrap>
      <van-button disabled type="primary">禁用状态</van-button>
      <van-button disabled type="success">禁用状态</van-button>
    </van-space>
  </div>

  <div class="h2">加载状态</div>
  <div class="wrapper">
    <van-space wrap>
      <van-button loading type="primary" />
      <van-button loading type="primary" loading-type="spinner" />
      <van-button loading type="success" loading-text="加载中..." />
    </van-space>
  </div>

  <div class="h2">按钮形状</div>
  <div class="wrapper">
    <van-space wrap>
      <van-button square type="primary">方形按钮</van-button>
      <van-button round type="success">圆形按钮</van-button>
    </van-space>
  </div>

  <div class="h2">图标按钮</div>
  <div class="wrapper">
    <van-space wrap>
      <van-button icon="plus" type="primary" />
      <van-button icon="plus" type="primary">按钮</van-button>
      <van-button
        plain
        icon="https://fastly.jsdelivr.net/npm/@vant/assets/user-active.png"
        type="primary"
      >
        按钮
      </van-button>
    </van-space>
  </div>

  <div class="h2">按钮尺寸</div>
  <div class="wrapper">
    <van-button type="primary" size="large" style="margin-bottom: 8px">大号按钮</van-button>
    <van-space wrap>
      <van-button type="primary" size="normal">普通按钮</van-button>
      <van-button type="primary" size="small">小型按钮</van-button>
      <van-button type="primary" size="mini">迷你按钮</van-button>
    </van-space>
  </div>

  <div class="h2">块级元素</div>
  <div class="wrapper">
    <van-button type="primary" block>块级元素</van-button>
  </div>

  <div class="h2">页面导航</div>
  <div class="wrapper">
    <van-space wrap>
      <van-button type="primary" url="https://github.com">URL 跳转</van-button>
      <van-button type="primary" to="index">路由跳转</van-button>
    </van-space>
  </div>

  <div class="h2">自定义颜色</div>
  <div class="wrapper">
    <van-space wrap>
      <van-button color="#7232dd">单色按钮</van-button>
      <van-button color="#7232dd" plain>单色按钮</van-button>
      <van-button color="linear-gradient(to right, #ff6034, #ee0a24)"> 渐变色按钮 </van-button>
    </van-space>
  </div>

  <div class="h2">动画按钮</div>
  <div class="wrapper">
    <van-space wrap>
      <van-button type="danger" round>
        <van-swipe
          vertical
          class="notice-swipe"
          :autoplay="2000"
          :touchable="false"
          :show-indicators="false"
        >
          <van-swipe-item>做任务</van-swipe-item>
          <van-swipe-item>抽大奖</van-swipe-item>
        </van-swipe>
      </van-button>
    </van-space>
  </div>
</template>
<script setup></script>
<style lang="scss" scoped>
.wrapper {
  padding: 0 16px;
}
.notice-swipe {
  height: 40px;
  line-height: 40px;
}
</style>
