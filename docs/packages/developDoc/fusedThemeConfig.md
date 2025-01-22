# Fuse主题配置组件

## 组件说明

本组件用于配置Fuse主题。组件内部集成了组件统一设计规范，theme配置与ant-design的ConfigProvider组件属性一致

> [!TIP]
> 组件仍然支持传入项目需要的主题配置，并且优先级 **高于** 组件内部的主题配置。

## 组件演示
<FusedThemeConfig />
<script setup>
import FusedThemeConfig from './examples/fusedThemeConfig.vue'
</script>


## 代码演示

```
// App.vue
<script>
import { FusedThemeConfig } from '@middle-design-center/fuse-design-vue'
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
