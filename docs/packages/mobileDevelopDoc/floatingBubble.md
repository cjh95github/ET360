# FloatingBubble 浮动气泡

### 介绍
悬浮在页面边缘的可点击气泡。

### 引入
通过以下方式来全局注册组件，更多注册方式请参考组件注册。

```js
import { createApp } from 'vue';
import { FloatingBubble } from '@design-middle-center/fuse-design-mobile';

const app = createApp();
app.use(FloatingBubble);
```

## 代码演示

### 基础用法
浮动气泡默认展示在右下角，并允许在 y 轴方向上下拖拽，你可以通过 `icon` 属性设置气泡的图标。

<van-button @click="displayShow1">展示基础气泡</van-button>
<van-floating-bubble icon="chat" @click="onClick" v-if="show1" />

```html
<van-floating-bubble icon="chat" @click="onClick" />
```

```js
import { showToast } from '@design-middle-center/fuse-design-mobile';

export default {
  setup() {
    const onClick = () => {
      showToast('点击气泡');
    };
    return { onClick };
  },
};
```

### 自由拖拽和磁吸
允许 x 和 y 轴方向拖拽，吸附到 x 轴方向最近一边。

<van-button @click="displayShow2">展示自由拖拽气泡</van-button>

<van-floating-bubble
  axis="xy"
  icon="chat"
  magnetic="x"
  v-if="show2"
  @offset-change="onOffsetChange"
/>

```html
<van-floating-bubble
  axis="xy"
  icon="chat"
  magnetic="x"
  @offset-change="onOffsetChange"
/>
```

```js
import { showToast } from '@design-middle-center/fuse-design-mobile';

export default {
  setup() {
    const onOffsetChange = (offset) => {
      showToast(`x: ${offset.x.toFixed(0)}, y: ${offset.y.toFixed(0)}`);
    };
    return { onOffsetChange };
  },
};
```

### 双向绑定
使用 `v-model:offset` 控制 FloatingBubble 的位置。

<van-button @click="displayShow3">展示双向绑定气泡</van-button>

<van-floating-bubble v-model:offset="offset" axis="xy" icon="chat" v-if="show3"/>

```html
<van-floating-bubble v-model:offset="offset" axis="xy" icon="chat" />
```

```js
import { ref } from 'vue';

export default {
  setup() {
    const offset = ref({ x: 200, y: 400 });
    return { offset };
  },
};
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| v-model:offset | 控制气泡位置 | `OffsetType` | `默认右下角坐标` |
| axis | 拖拽的方向，`xy` 代表自由拖拽，`lock` 代表禁止拖拽 | `'x' \| 'y' \| 'xy' \| 'lock'` | `y` |
| magnetic | 自动磁吸的方向 | `	'x' \| 'y'` | - |
| icon | 气泡图标名称或图片链接，等同于 Icon 组件的 `name` 属性 | `string` | - |
| gap | 气泡与窗口的最小间距，单位为 `px` | `number` | `24` |
| teleport | 指定挂载的节点，等同于 Teleport 组件的 `to` 属性 | `string \| Element` | `body` |

### Events

| 事件名 | 说明 | 回调参数 |
| --- | --- | --- |
| click | 点击组件时触发 | `MouseEvent` |
| offset-change | 由用户拖拽导致位置改变后触发 | `{x: string, y: string}` |

### Slots

| 名称 | 说明 |
| --- | --- |
| default | 自定义气泡显示内容 |

### 类型定义
组件导出以下类型定义：

```ts
export type {
  FloatingBubbleProps,
  FloatingBubbleAxis,
  FloatingBubbleMagnetic,
  FloatingBubbleOffset,
} from '@design-middle-center/fuse-design-mobile';
```

## 主题定制

### 样式变量

组件提供了下列 CSS 变量，可用于自定义样式，使用方法请参考 ConfigProvider 组件。

| 名称 | 默认值 | 描述 |
| --- | --- | --- |
| --van-floating-bubble-size | `48px` | - |
| --van-floating-bubble-initial-gap | `24px` | - |
| --van-floating-bubble-icon-size | `28px` | - |
| --van-floating-bubble-background | `var(--van-primary-color)` | - |
| --van-floating-bubble-color | `var(--van-background-2)` | - |
| --van-floating-bubble-z-index | `999` | - |
| --van-floating-bubble-border-radius | `--van-floating-bubble-border-radius` | - |

<script setup>
  import { ref } from 'vue'
  import { showToast } from '@design-middle-center/fuse-design-mobile';

  const onClick = () => {
    showToast('点击气泡');
  }

  const onOffsetChange = (offset) => {
    showToast(`x: ${offset.x.toFixed(0)}, y: ${offset.y.toFixed(0)}`);
  }

  const show1 = ref(false);
  const show2 = ref(false);

  const displayShow1 = () => {
    show1.value = true;
    show2.value = false;
    show3.value = false;
  }

  const displayShow2 = () => {
    show2.value = true;
    show1.value = false;
    show3.value = false;
  }

  const show3 = ref(false);
  const displayShow3 = () => {
    show3.value = true;
    show1.value = false;
    show2.value = false;
  }

  const offset = ref({ x: 200, y: 400 });
</script>