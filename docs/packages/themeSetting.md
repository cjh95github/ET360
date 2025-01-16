# Fuse 主题

## 为什么需要Fuse标准主题？

如您所见，Fused是基于ant-design开发的UI框架，自然也支持了ant-design的主题定制。但是，ant-design的默认主题并不符合公司设计统一规范的要求，
所以我们为Fused定制了Fuse标准主题。
## 如何使用Fuse标准主题？
我们提供了 <code>FusedThemeConfig</code>组件来支持Fuse标准主题的使用。
你只需要在你的项目根组件中引入<code>FusedThemeConfig</code>组件，然后在<code>FusedThemeConfig</code>组件中插入你的组件即可。
我们定制的token基于设计中台B端组件库设计规范，详情可参考[B端组件库规范](https://mastergo.com/file/137376088182701?page_id=5233%3A67922&shareId=137376088182701&devMode=true)。

## 代码演示

```
// App.vue
<script>
import { FusedThemeConfig } from '@design-middle-center/fused-design-vue'
const theme  = ref()
这里的theme是你自己项目的配置，比如Fuse自带的token配置无法满足你的需求，你可以在这里配置一些个性化的token // [!code highlight]
</script>
<template>
  <FusedThemeConfig :theme="theme“> // [!code highlight]
    <Layout />
  </FusedThemeConfig>
</template>
```