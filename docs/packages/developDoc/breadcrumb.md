# Breadcrumb 面包屑
显示当前页面在系统层级结构中的位置，并能向上返回。

## 代码演示

### 基础用法

<a-breadcrumb>
  <a-breadcrumb-item>Home</a-breadcrumb-item>
  <a-breadcrumb-item><a href="">Application Center</a></a-breadcrumb-item>
  <a-breadcrumb-item><a href="">Application List</a></a-breadcrumb-item>
  <a-breadcrumb-item>An Application</a-breadcrumb-item>
</a-breadcrumb>

```vue
<template>
  <a-breadcrumb>
    <a-breadcrumb-item>Home</a-breadcrumb-item>
    <a-breadcrumb-item><a href="">Application Center</a></a-breadcrumb-item>
    <a-breadcrumb-item><a href="">Application List</a></a-breadcrumb-item>
    <a-breadcrumb-item>An Application</a-breadcrumb-item>
  </a-breadcrumb>
</template>
```

### 带下拉菜单的面包屑
面包屑支持下拉菜单。

<a-breadcrumb>
  <a-breadcrumb-item>Fuse Design Vue</a-breadcrumb-item>
  <a-breadcrumb-item><a href="">Component</a></a-breadcrumb-item>
  <a-breadcrumb-item>
    <a href="">General</a>
    <template #overlay>
      <a-menu>
        <a-menu-item>
          <a target="_blank" rel="noopener noreferrer" href="http://www.alipay.com/">General</a>
        </a-menu-item>
        <a-menu-item>
          <a target="_blank" rel="noopener noreferrer" href="http://www.taobao.com/">Layout</a>
        </a-menu-item>
        <a-menu-item>
          <a target="_blank" rel="noopener noreferrer" href="http://www.tmall.com/">Navigation</a>
        </a-menu-item>
      </a-menu>
    </template>
  </a-breadcrumb-item>
  <a-breadcrumb-item>Button</a-breadcrumb-item>
</a-breadcrumb>

```vue
<template>
  <a-breadcrumb>
    <a-breadcrumb-item>Ant Design Vue</a-breadcrumb-item>
    <a-breadcrumb-item><a href="">Component</a></a-breadcrumb-item>
    <a-breadcrumb-item>
      <a href="">General</a>
      <template #overlay>
        <a-menu>
          <a-menu-item>
            <a target="_blank" rel="noopener noreferrer" href="http://www.alipay.com/">General</a>
          </a-menu-item>
          <a-menu-item>
            <a target="_blank" rel="noopener noreferrer" href="http://www.taobao.com/">Layout</a>
          </a-menu-item>
          <a-menu-item>
            <a target="_blank" rel="noopener noreferrer" href="http://www.tmall.com/">Navigation</a>
          </a-menu-item>
        </a-menu>
      </template>
    </a-breadcrumb-item>
    <a-breadcrumb-item>Button</a-breadcrumb-item>
  </a-breadcrumb>
</template>
```

### 分隔符
用`separator=">"`可以自定义分隔符，或者使用`slot="separator"`自定义更复杂的分隔符

<a-breadcrumb separator=">">
  <a-breadcrumb-item>Home</a-breadcrumb-item>
  <a-breadcrumb-item href="">Application Center</a-breadcrumb-item>
  <a-breadcrumb-item href="">Application List</a-breadcrumb-item>
  <a-breadcrumb-item>An Application</a-breadcrumb-item>
</a-breadcrumb>
<a-breadcrumb>
  <template #separator><span style="color: red">></span></template>
  <a-breadcrumb-item>Home</a-breadcrumb-item>
  <a-breadcrumb-item href="">Application Center</a-breadcrumb-item>
  <a-breadcrumb-item href="">Application List</a-breadcrumb-item>
  <a-breadcrumb-item>An Application</a-breadcrumb-item>
</a-breadcrumb>

```vue
<template>
  <a-breadcrumb separator=">">
    <a-breadcrumb-item>Home</a-breadcrumb-item>
    <a-breadcrumb-item href="">Application Center</a-breadcrumb-item>
    <a-breadcrumb-item href="">Application List</a-breadcrumb-item>
    <a-breadcrumb-item>An Application</a-breadcrumb-item>
  </a-breadcrumb>
  <a-breadcrumb>
    <template #separator><span style="color: red">></span></template>
    <a-breadcrumb-item>Home</a-breadcrumb-item>
    <a-breadcrumb-item href="">Application Center</a-breadcrumb-item>
    <a-breadcrumb-item href="">Application List</a-breadcrumb-item>
    <a-breadcrumb-item>An Application</a-breadcrumb-item>
  </a-breadcrumb>
</template>
```

## API

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| itemRender | 自定义链接函数，和 vue-router 配置使用， 也可使用 #itemRender="props" | ({route, params, routes, paths}) => vNode | - |
| params | 路由的参数	| object | - |
| routes | router 的路由栈信息 | routes[] | - |
| separator	| 分隔符自定义 | string \| slot | '/' |

### Breadcrumb.Item

| 参数 | 参数	| 类型 | 默认值	|
| --- | ---	| ---	| ---	|
| href | 链接的目的地	| string | - |
| overlay	| 下拉菜单的内容 | Menu \| () => Menu	| -	|

### 事件

| 事件名称 | 说明	| 回调参数 |
| click	| 单击事件 | (e:MouseEvent)=>void	| -	|

### Breadcrumb.Separator

| 参数 | 类型	| 默认值 |
| --- | ---	| ---	|
| -	| -	| -	| - |

:::tip
在使用 Breadcrumb.Separator 时，其父组件的分隔符必须设置为 separator=""，否则会出现父组件默认的分隔符。
:::

### routes

```ts
interface Route {
  path: string;
  breadcrumbName: string;
  children?: Array<{
    path: string;
    breadcrumbName: string;
  }>;
}
```

### 和 browserHistory 配合
和 `vue-router` 一起使用时，默认生成的 url 路径是带有 `#` 的，如果和 browserHistory 一起使用的话，你可以使用 `itemRender` 属性定义面包屑链接。

```vue
<template>
  <a-breadcrumb :routes="routes">
    <template #itemRender="{ route, params, routes, paths }">
      <span v-if="routes.indexOf(route) === routes.length - 1">{{route.breadcrumbName}}</span>
      <router-link v-else :to="paths.join('/')">{{route.breadcrumbName}}</router-link>
    </template>
  </a-breadcrumb>
</template>
<script lang="ts">
  import { defineComponent, ref } from 'vue';
  interface Route {
    path: string;
    breadcrumbName: string;
    children?: Array<{
      path: string;
      breadcrumbName: string;
    }>;
  }
  export default defineComponent({
    setup() {
      const routes = ref<Route[]>([
        {
          path: 'index',
          breadcrumbName: 'home',
        },
        {
          path: 'first',
          breadcrumbName: 'first',
          children: [
            {
              path: '/general',
              breadcrumbName: 'General',
            },
            {
              path: '/layout',
              breadcrumbName: 'Layout',
            },
            {
              path: '/navigation',
              breadcrumbName: 'Navigation',
            },
          ],
        },
        {
          path: 'second',
          breadcrumbName: 'second',
        },
      ]);
      return {
        routes,
      };
    },
  });
</script>
```

<style scoped lang="scss">
  :deep(.ant-breadcrumb) {
    ol{
      list-style: none;
      li{
        margin: 0;
        a {
          color: rgba(0, 0, 0, 0.45);
          text-decoration: none;
          font-weight: 400;
        }
      }
    }
  }
</style>