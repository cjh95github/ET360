# 快速开始

在开始进入学习之前，你需要了解以下内容：
* [ant-design-vue](https://www.antdv.com/components/overview-cn/) 相关的基础知识
* [vue3](https://cn.vuejs.org/guide/introduction) 的基础知识
* 正确安装并配置了node v8.9以上版本

## 在线演示

本组件库的业务组件导出逻辑和基础组件相同，推荐在[CodeSandBox](https://codesandbox.io/p/sandbox/agitated-franklin-1w72v?file=%2Fpackage.json)中查看演示效果

## 使用组件

### 安装

```
npm install @design-middle-center/fused-design-vue --save
```

### 注册组件

全局注册

```
import { createApp } from 'vue';
import Fused from 'fused-design-vue';
import App from './App';

const app = createApp(App);

app.use(Fused).mount('#app');
```