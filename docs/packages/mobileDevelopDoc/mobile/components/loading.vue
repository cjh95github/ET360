<template>
  <van-nav-bar title="loading" />
  <div class="h2">加载类型</div>
  <div class="wrapper">
    <van-space>
      <van-loading />
      <van-loading type="spinner" />
    </van-space>
  </div>
  <div class="h2">自定义颜色</div>
  <div class="wrapper">
    <van-space>
      <van-loading color="#1989fa" />
      <van-loading type="spinner" color="#1989fa" />
    </van-space>
  </div>
  <div class="h2">自定义大小</div>
  <div class="wrapper">
    <van-space>
      <van-loading size="24" />
      <van-loading type="spinner" size="24px" />
    </van-space>
  </div>
  <div class="h2">加载文案</div>
  <div class="wrapper">
    <van-space>
      <van-loading size="24px">加载中...</van-loading>
    </van-space>
  </div>
  <div class="h2">垂直排列</div>
  <div class="wrapper">
    <van-space>
      <van-loading size="24px" vertical>加载中...</van-loading>
    </van-space>
  </div>
  <div class="h2">自定义文案颜色</div>
  <div class="wrapper">
    <van-space>
      <!-- 可修改文案和加载图标的颜色 -->
      <van-loading color="#0094ff" />
      <!-- 只修改文案颜色 -->
      <van-loading text-color="#0094ff" />
    </van-space>
  </div>
  <div class="h2">自定义图标</div>
  <div class="wrapper">
    <van-space>
      <van-loading vertical>
        <template #icon>
          <van-icon name="star-o" size="30" />
        </template>
        加载中...
      </van-loading>
    </van-space>
  </div>
</template>
<style lang="css" scoped>
.wrapper {
  padding: 0 16px;
  margin-bottom: 10px;
}
</style>
