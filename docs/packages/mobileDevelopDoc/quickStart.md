# 快速开始
<br/>

在开始进入学习之前，你需要了解以下内容：
* [vant](https://vant.pro/vant/#/zh-CN/home) 相关的基础知识
* [vue3](https://cn.vuejs.org/guide/introduction) 的基础知识
* 正确安装并配置了node v8.9以上版本

## 使用组件

### 安装
> [!IMPORTANT]
> 1、确保公司内网访问
> 
> 2、项目根目录下，.npmrc文件中添加以下配置，以保证组件的正常使用

```
 // .npmrc
@design-middle-center:registry=https://devsecops.mychery.com:8443/pkg/chery/npm/npm/release/
```
npm安装组件库依赖包
```shell
$ npm install @design-middle-center/fuse-design-mobile --save
$ yarn add @design-middle-center/fuse-design-mobile --save
```

### 注册组件

全局注册

```js
import { createApp } from 'vue';
import FuseDM from '@design-middle-center/fuse-design-mobile';
import App from './App';

const app = createApp(App);

app.use(FuseDM).mount('#app');
```

## 统一默认组件规范配置
> [!IMPORTANT]
> 由于Fuse-Design-Mobile是基于Vant组件库，所以我们的组件库也需要进行一些配置，以保证组件的一致性。
需要你在项目最外层组件中引入FuseDMThemeConfig组件，这个组件基于Vant的ConfigProvider组件进行封装，
并默认配置了公司统一组件规范配置，如果你有个性化的组件样式需要配置，也可以传入theme对象。
深色模式的优先级高于浅色模式，如果需要配置深色模式，请传入themeVarsDark对象。

```vue
// App.vue
<script>
import { FuseDMThemeConfig, Button } from '@design-middle-center/fuse-design-mobile'
const themeVar = ref({
    fontFamily: 'MiSans-Regular',
    colorPrimary: 'blue',
    buttonPrimaryBackground: 'red',
})
const themeVarsDark = ref({})
</script>
<template>
  <FuseDMThemeConfig :themeVars="themeVar" :themeVarsDark="themeVarsDark"> // [!code highlight]
    <Button type="primary">按钮</Button>
  </FuseDMThemeConfig>
</template>
```

## 使用基础组件

```vue
// index.vue
<template>
  <DatePicker></DatePicker>
</template>
<script setup>
import { DatePicker } from '@design-middle-center/fuse-design-mobile';
</script>
```

## 使用业务组件

> 具体使用方法参考左侧各个业务组件说明文档使用