<template>
  <van-nav-bar title="grid" />
  <div class="h2">基础用法</div>
  <van-grid>
    <van-grid-item icon="photo-o" text="文字" />
    <van-grid-item icon="photo-o" text="文字" />
    <van-grid-item icon="photo-o" text="文字" />
    <van-grid-item icon="photo-o" text="文字" />
  </van-grid>

  <div class="h2">自定义列数</div>
  <van-grid :column-num="3">
    <van-grid-item v-for="value in 6" :key="value" icon="photo-o" text="文字" />
  </van-grid>

  <div class="h2">自定义内容</div>
  <van-grid :border="false" :column-num="3">
    <van-grid-item>
      <van-image src="https://fastly.jsdelivr.net/npm/@vant/assets/apple-1.jpeg" />
    </van-grid-item>
    <van-grid-item>
      <van-image src="https://fastly.jsdelivr.net/npm/@vant/assets/apple-2.jpeg" />
    </van-grid-item>
    <van-grid-item>
      <van-image src="https://fastly.jsdelivr.net/npm/@vant/assets/apple-3.jpeg" />
    </van-grid-item>
  </van-grid>

  <div class="h2">正方形格子</div>
  <van-grid square>
    <van-grid-item v-for="value in 8" :key="value" icon="photo-o" text="文字" />
  </van-grid>

  <div class="h2">格子间距</div>
  <van-grid :gutter="10">
    <van-grid-item v-for="value in 8" :key="value" icon="photo-o" text="文字" />
  </van-grid>

  <div class="h2">内容横排</div>
  <van-grid direction="horizontal" :column-num="3">
    <van-grid-item icon="photo-o" text="文字" />
    <van-grid-item icon="photo-o" text="文字" />
    <van-grid-item icon="photo-o" text="文字" />
  </van-grid>

  <div class="h2">页面导航</div>
  <van-grid clickable :column-num="2">
    <van-grid-item icon="home-o" text="路由跳转" to="/" />
    <van-grid-item icon="search" text="URL 跳转" url="https://github.com" />
  </van-grid>

  <div class="h2">徽标提示</div>
  <van-grid :column-num="2">
    <van-grid-item icon="home-o" text="文字" dot />
    <van-grid-item icon="search" text="文字" badge="99+" />
  </van-grid>
</template>
