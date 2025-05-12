# Switch 开关

### 介绍
用于在打开和关闭状态之间进行切换。

### 引入
通过以下方式来全局注册组件，更多注册方式请参考组件注册。

```js
import { createApp } from 'vue';
import { Switch } from '@design-middle-center/fuse-design-mobile';

const app = createApp();
app.use(Switch);
```

## 代码演示

### 基础用法
通过 `v-model` 绑定开关的选中状态，`true` 表示开，`false` 表示关。

<van-switch v-model="checked" />

```html
<van-switch v-model="checked" />
```

```js
import { ref } from 'vue';

export default {
  setup() {
    const checked = ref(true);
    return { checked };
  },
};
```

### 禁用状态
通过 `disabled` 属性来禁用开关，禁用状态下开关不可点击。

<van-switch v-model="checked1" disabled />

```html
<van-switch v-model="checked" disabled />
```

### 加载状态
通过 `loading` 属性设置开关为加载状态，加载状态下开关不可点击。

<van-switch v-model="checked2" loading />

```html
<van-switch v-model="checked" loading />
```

### 自定义大小
通过 `size` 属性自定义开关的大小。

<van-switch v-model="checked3" size="22px" />

```html
<van-switch v-model="checked" size="22px" />
```

### 自定义颜色
`active-color` 属性表示打开时的背景色，`inactive-color` 表示关闭时的背景色。

<van-switch v-model="checked4" active-color="#ee0a24" inactive-color="#dcdee0" />

```html
<van-switch v-model="checked" active-color="#ee0a24" inactive-color="#dcdee0" />
```

### 自定义按钮
通过 `node` 插槽自定义按钮的内容。

<van-switch v-model="checked5">
  <template #node>
    <div class="icon-wrapper">
      <van-icon :name="checked5 ? 'success' : 'cross'" />
    </div>
  </template>
</van-switch>

```html
<van-switch v-model="checked">
  <template #node>
    <div class="icon-wrapper">
      <van-icon :name="checked ? 'success' : 'cross'" />
    </div>
  </template>
</van-switch>

<style>
  .icon-wrapper {
    display: flex;
    width: 100%;
    justify-content: center;
    font-size: 18px;
  }

  .icon-wrapper .van-icon-success {
    line-height: 32px;
    color: var(--van-blue);
  }

  .icon-wrapper .van-icon-cross {
    line-height: 32px;
    color: var(--van-gray-5);
  }
</style>
```

### 异步控制
需要异步控制开关时，可以使用 `modelValue` 属性和 `update:model-value` 事件代替 `v-model`，并在事件回调函数中手动处理开关状态。

<van-switch :model-value="checked6" @update:model-value="onUpdateValue" />

```html
<van-switch :model-value="checked" @update:model-value="onUpdateValue" />
```

```js
import { ref } from 'vue';
import { showConfirmDialog } from '@design-middle-center/fuse-design-mobile';

export default {
  setup() {
    const checked = ref(true);
    const onUpdateValue = (newValue) => {
      showConfirmDialog({
        title: '提醒',
        message: '是否切换开关？',
      }).then(() => {
        checked.value = newValue;
      });
    };

    return {
      checked,
      onUpdateValue,
    };
  },
};
```

### 搭配单元格使用

<van-cell center title="标题">
  <template #right-icon>
    <van-switch v-model="checked7" />
  </template>
</van-cell>

```html
<van-cell center title="标题">
  <template #right-icon>
    <van-switch v-model="checked" />
  </template>
</van-cell>
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| v-model | 开关选中状态 | `any` | `false` |
| loading | 是否为加载状态 | `boolean` | `false` |
| disabled | 是否为禁用状态 | `boolean` | `false` |
| size | 开关按钮的尺寸，默认单位为 `px` | `number \| string` | `26px` |
| active-color | 打开时的背景色 | `string` | `#1989fa` |
| inactive-color | 关闭时的背景色 | `string` | `rgba(120, 120, 128, 0.16)` |
| active-value | 打开时对应的值 | `any` | `true` |
| inactive-value | 关闭时对应的值 | `any` | `false` |

## Events

| 事件名 | 说明 | 回调参数 |
| --- | --- | --- |
| change | 开关状态切换时触发 | `value: any` |
| click | 点击时触发 | `event: MouseEvent` |

### Slots

| 名称 | 说明 | 参数 |
| --- | --- | --- |
| node | 自定义按钮的内容 | - |
| background | 自定义开关的背景内容 | - |

### 类型定义
组件导出以下类型定义：

```ts
import type { SwitchProps } from '@design-middle-center/fuse-design-mobile';
```

## 主题定制

### 样式变量

组件提供了下列 CSS 变量，可用于自定义样式，使用方法请参考 ConfigProvider 组件。

| 名称 | 默认值 | 描述 |
| --- | --- | --- |
| --van-switch-size | `26px` | - |
| --van-switch-width | `calc(1.8em + 4px)` | - |
| --van-switch-height | `calc(1em + 4px)` | - |
| --van-switch-node-size | `1em` | - |
| --van-switch-node-background | `var(--van-white)` | - |
| --van-switch-node-shadow | `0 3px 1px 0 rgba(0, 0, 0, 0.05)` | - |
| --van-switch-background | `rgba(120, 120, 128, 0.16)` | - |
| --van-switch-on-background | `var(--van-primary-color)` | - |
| --van-switch-duration | `var(--van-duration-base)` | - |
| --van-switch-disabled-opacity | `var(--van-disabled-opacity)` | - |

<script setup>
  import { ref } from 'vue';
  import { showConfirmDialog } from '@design-middle-center/fuse-design-mobile'

  const checked = ref(true);

  const checked1 = ref(true);

  const checked2 = ref(true);

  const checked3 = ref(true);

  const checked4 = ref(true);

  const checked5 = ref(true);

  const checked6 = ref(true);

  const onUpdateValue = (newValue) => {
    showConfirmDialog({
      title: '提醒',
      message: '是否切换开关？',
    }).then(() => {
      checked6.value = newValue;
    });
  };

  const checked7 = ref(true);
</script>

<style scoped>
  .icon-wrapper {
    display: flex;
    width: 100%;
    justify-content: center;
    font-size: 18px;
  }

  .icon-wrapper .van-icon-success {
    line-height: 32px;
    color: var(--van-blue);
  }

  .icon-wrapper .van-icon-cross {
    line-height: 32px;
    color: var(--van-gray-5);
  }
</style>