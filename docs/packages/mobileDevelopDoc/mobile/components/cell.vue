<template>
  <van-nav-bar title="cell" />
  <div class="h2">基础用法</div>
  <van-cell-group>
    <van-cell title="单元格" value="内容" />
    <van-cell title="单元格" value="内容" label="描述信息" />
  </van-cell-group>

  <div class="h2">卡片风格</div>
  <van-cell-group>
    <van-cell-group inset>
      <van-cell title="单元格" value="内容" />
      <van-cell title="单元格" value="内容" label="描述信息" />
    </van-cell-group>
  </van-cell-group>

  <div class="h2">单元格大小</div>
  <van-cell-group>
    <van-cell title="单元格" value="内容" size="large" />
    <van-cell title="单元格" value="内容" size="large" label="描述信息" />
  </van-cell-group>

  <div class="h2">展示图标</div>
  <van-cell-group>
    <van-cell title="单元格" icon="location-o" />
  </van-cell-group>

  <div class="h2">展示箭头</div>
  <van-cell-group>
    <van-cell title="单元格" is-link />
    <van-cell title="单元格" is-link value="内容" />
    <van-cell title="单元格" is-link arrow-direction="down" value="内容" />
  </van-cell-group>

  <div class="h2">页面导航</div>
  <van-cell-group>
    <van-cell title="URL 跳转" is-link url="https://github.com" />
    <van-cell title="路由跳转" is-link to="index" />
  </van-cell-group>

  <div class="h2">分组标题</div>
  <van-cell-group title="分组1">
    <van-cell title="单元格" value="内容" />
  </van-cell-group>
  <van-cell-group title="分组2">
    <van-cell title="单元格" value="内容" />
  </van-cell-group>

  <div class="h2">使用插槽</div>
  <van-cell-group>
    <van-cell value="内容" is-link>
      <!-- 使用 title 插槽来自定义标题 -->
      <template #title>
        <span class="custom-title">单元格</span>
        <van-tag type="primary">标签</van-tag>
      </template>
    </van-cell>

    <van-cell title="单元格" icon="shop-o">
      <!-- 使用 right-icon 插槽来自定义右侧图标 -->
      <template #right-icon>
        <van-icon name="search" class="search-icon" />
      </template>
    </van-cell>
  </van-cell-group>

  <div class="h2">垂直居中</div>
  <van-cell-group>
    <van-cell center title="单元格" value="内容" label="描述信息" />
  </van-cell-group>
</template>

<style scoped>
  .custom-title {
    margin-right: 4px;
    vertical-align: middle;
  }

  .search-icon {
    font-size: 16px;
    line-height: inherit;
  }
</style>
