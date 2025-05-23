<template>
  <van-nav-bar title="badge" />

  <div class="h2">基础用法</div>
  <div class="wrapper">
    <van-space>
      <van-badge :content="5">
        <div class="child" />
      </van-badge>
      <van-badge :content="10">
        <div class="child" />
      </van-badge>
      <van-badge content="Hot">
        <div class="child" />
      </van-badge>
      <van-badge dot>
        <div class="child" />
      </van-badge>
    </van-space>
  </div>

  <div class="h2">最大值</div>
  <div class="wrapper">
    <van-space>
      <van-badge :content="20" max="9">
        <div class="child" />
      </van-badge>
      <van-badge :content="50" max="20">
        <div class="child" />
      </van-badge>
      <van-badge :content="200" max="99">
        <div class="child" />
      </van-badge>
    </van-space>
  </div>

  <div class="h2">自定义颜色</div>
  <div class="wrapper">
    <van-space>
      <van-badge :content="5" color="#1989fa">
        <div class="child" />
      </van-badge>
      <van-badge :content="10" color="#1989fa">
        <div class="child" />
      </van-badge>
      <van-badge dot color="#1989fa">
        <div class="child" />
      </van-badge>
    </van-space>
  </div>

  <div class="h2">自定义徽标内容</div>
  <div class="wrapper">
    <van-space>
      <van-badge>
        <div class="child" />
        <template #content>
          <van-icon name="success" class="badge-icon" />
        </template>
      </van-badge>
      <van-badge>
        <div class="child" />
        <template #content>
          <van-icon name="cross" class="badge-icon" />
        </template>
      </van-badge>
      <van-badge>
        <div class="child" />
        <template #content>
          <van-icon name="down" class="badge-icon" />
        </template>
      </van-badge>
    </van-space>
  </div>

  <div class="h2">自定义徽标位置</div>
  <div class="wrapper">
    <van-space>
      <van-badge :content="10" position="top-left">
        <div class="child" />
      </van-badge>
      <van-badge :content="10" position="bottom-left">
        <div class="child" />
      </van-badge>
      <van-badge :content="10" position="bottom-right">
        <div class="child" />
      </van-badge>
    </van-space>
  </div>

  <div class="h2">独立展示</div>
  <div class="wrapper">
    <van-space>
      <van-badge :content="20" />
      <van-badge :content="200" max="99" />
    </van-space>
  </div>
</template>

<style lang="scss" scoped>
.wrapper {
  padding: 0 16px;
}
.child {
  width: 40px;
  height: 40px;
  background: white;
  border-radius: 4px;
}
.badge-icon {
  display: block;
  font-size: 10px;
  line-height: 16px;
}
</style>
