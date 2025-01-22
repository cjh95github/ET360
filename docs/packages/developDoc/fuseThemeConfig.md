# Fuse主题配置组件

## 组件说明

本组件用于配置Fuse主题。theme配置与ant-design的ConfigProvider组件属性一致

## 组件演示
<fuseThemeConfig />
<script setup>
import fuseThemeConfig from './examples/fuseThemeConfig.vue'
</script>


## 代码演示

```
// App.vue
<script>
import { FuseThemeConfig } from '@middle-design-center/fused-design-vue'
</script>
<template>
  <FusedThemeConfig :theme="theme“> // [!code highlight]
    <Button />
  </FusedThemeConfig>
</template>
```


## API说明
| 属性名             | 类型 | 默认值 | 说明             |
|-----------------| --- | --- |----------------|
| theme           | object | {} | 主题配置           |
| theme.token     | object | {} | 主题token配置      |
| theme.components | object | {} | 主题components配置 |
| theme.algorithm  | object | {} | 主题algorithm配置 |
| theme.inherit  | object | {} | 主题inherit配置 |
