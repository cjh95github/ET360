# Dialog 弹出框

### 介绍
弹出模态框，常用于消息提示、消息确认，或在当前页面内完成特定的交互操作。支持组件调用和函数调用两种方式。

### 引入
通过以下方式来全局注册组件，更多注册方式请参考组件注册。

```js
import { createApp } from 'vue';
import { Dialog } from '@design-middle-center/fuse-design-mobile';

const app = createApp();
app.use(Dialog);
```

### 函数调用
为了便于使用 `Dialog`，FuseMD 提供了一系列辅助函数，通过辅助函数可以快速唤起全局的弹窗组件。

比如使用 `showDialog` 函数，调用后会直接在页面中渲染对应的弹出框。

```js
import { showDialog } from '@design-middle-center/fuse-design-mobile';

showDialog({ message: '提示' });
```

## 代码演示

### 消息提示
用于提示一些消息，默认只包含一个确认按钮。

<van-space>
  <van-button @click="show1">
  带提示的对话框
  </van-button>
  <van-button @click="show2">
  只有确认按钮的对话框
  </van-button>
</van-space>

```js
import { showDialog } from '@design-middle-center/fuse-design-mobile';

showDialog({
  title: '标题',
  message: '代码是写出来给人看的，附带能在机器上运行。',
}).then(() => {
  // on close
});

showDialog({
  message: '生命远不止连轴转和忙到极限，人类的体验远比这辽阔、丰富得多。',
}).then(() => {
  // on close
});
```

### 消息确认
用于确认消息，默认包含确认和取消按钮。

<van-button @click="show3">
包含确认和取消按钮的对话框
</van-button>

```js
import { showConfirmDialog } from '@design-middle-center/fuse-design-mobile';

showConfirmDialog({
  title: '标题',
  message:
    '如果解决方法是丑陋的，那就肯定还有更好的解决方法，只是还没有发现而已。',
})
  .then(() => {
    // on confirm
  })
  .catch(() => {
    // on cancel
  });
```

### 圆角按钮风格
将 `theme` 选项设置为 `round-button` 可以展示圆角按钮风格的弹窗。

<van-space>
  <van-button @click="show4">
  带提示的圆角按钮
  </van-button>
  <van-button @click="show5">
  只有确认按钮的圆角按钮
  </van-button>
</van-space>

```js
import { showDialog } from '@design-middle-center/fuse-design-mobile';

showDialog({
  title: '标题',
  message: '代码是写出来给人看的，附带能在机器上运行。',
  theme: 'round-button',
}).then(() => {
  // on close
});

showDialog({
  message: '生命远不止连轴转和忙到极限，人类的体验远比这辽阔、丰富得多。',
  theme: 'round-button',
}).then(() => {
  // on close
});
```

### 异步关闭
通过 `beforeClose` 属性可以传入一个回调函数，在弹窗关闭前进行特定操作。

<van-button @click="show6">
异步关闭
</van-button>

```js
import { showConfirmDialog } from '@design-middle-center/fuse-design-mobile';

const beforeClose = (action) =>
  new Promise((resolve) => {
    setTimeout(() => {
      // action !== 'confirm'  拦截取消操作
      resolve(action === 'confirm');
    }, 1000);
  });

showConfirmDialog({
  title: '标题',
  message:
    '如果解决方法是丑陋的，那就肯定还有更好的解决方法，只是还没有发现而已。',
  beforeClose,
});
```

### 使用 Dialog 组件
如果你需要在 Dialog 内嵌入组件或其他自定义内容，可以直接使用 Dialog 组件，并使用默认插槽进行定制。使用前需要通过 `app.use` 等方式注册组件。

<van-button @click="show = true">
  弹出对话框
</van-button>

<van-dialog v-model:show="show" title="标题" show-cancel-button>
  <img src="https://fastly.jsdelivr.net/npm/@@design-middle-center/fuse-design-mobile/assets/apple-3.jpeg" />
</van-dialog>

```html
<van-dialog v-model:show="show" title="标题" show-cancel-button>
  <img src="https://fastly.jsdelivr.net/npm/@@design-middle-center/fuse-design-mobile/assets/apple-3.jpeg" />
</van-dialog>
```

```js
import { ref } from 'vue';

export default {
  setup() {
    const show = ref(false);
    return { show };
  },
};
```

## API

### Dialog Props

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| showDialog | 展示消息提示弹窗，默认包含确认按钮 | `options: DialogOptions` | `Promise<void>` |
| showConfirmDialog | 展示消息确认弹窗，默认包含确认和取消按钮 | `options: DialogOptions` | `Promise<void>` |
| closeDialog | 关闭当前展示的弹窗 | - | `void` |
| setDialogDefaultOptions | 修改默认配置，影响所有的 `showDialog` 调用 | `options: DialogOptions` | `void` |
| resetDialogDefaultOptions | 重置默认配置，影响所有的 `showDialog` 调用 | - | `void` |

### DialogOptions
调用 `showDialog` 等方法时，支持传入以下选项：

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| title | 标题 | `string` | - |
| width | 弹窗宽度，默认单位为 `px` | `number \| string` | `320px` |
| message | 文本内容，支持通过 `\n` 换行 | `string \| () => JSX.ELement` | - |
| messageAlign | 内容对齐方式，可选值为 `left` `right` | `string` | `center` |
| theme | 样式风格，可选值为 `round-button` | `string` | `default` |
| className | 自定义类名 | `	string \| Array \| object` | - |
| showConfirmButton | 是否展示确认按钮 | `boolean` | `true` |
| showCancelButton | 是否展示取消按钮 | `boolean` | `false` |
| confirmButtonText | 确认按钮文案 | `string` | `确认` |
| confirmButtonColor | 确认按钮颜色 | `string` | `#ee0a24` |
| confirmButtonDisabled | 是否禁用确认按钮 | `boolean` | `false` |
| cancelButtonText | 取消按钮文案 | `string` |  `取消` |
| cancelButtonColor | 取消按钮颜色 | `string` | `black` |
| cancelButtonDisabled | 是否禁用取消按钮 | `boolean` | `false` |
| destroyOnClose | 是否在关闭时销毁内容 | `boolean` | `false` |
| overlay | 是否展示遮罩层 | `boolean` | `true` |
| overlayClass | 自定义遮罩层类名 | `string \| Array \| object` | - |
| overlayStyle | 自定义遮罩层样式 | `object` | - |
| closeOnPopstate | 是否在页面回退时自动关闭 | `boolean` | `true` |
| closeOnClickOverlay | 是否在点击遮罩层后关闭弹窗 | `boolean` | `false` |
| lockScroll | 是否锁定背景滚动 | `boolean` | `true` |
| allowHtml | 是否允许 message 内容中渲染 HTML | `boolean` | `false` |
| beforeClose | 关闭前的回调函数，返回 `false` 可阻止关闭，支持返回 Promise | `(action: string) => boolean \| Promise<boolean>` | - |
| transition | 动画类名，等价于 transition 的 `name` 属性 | `string` | - |
| teleport | 指定挂载的节点，等同于 Teleport 组件的 `to` 属性 | `string \| Element` | `body` |
| keyboardEnabled | 是否启用键盘能力，在展示确认和取消按钮的时候，默认情况下键盘的 `Enter` 和 `Esc` 会执行 `confirm` 和 `cancel` 函数 | `boolean` | `true` |

### Props
通过组件调用 `Dialog` 时，支持以下 Props：

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| v-model:show | 是否显示弹窗 | `boolean` | - |
| title | 标题 | `string` | - |
| width | 弹窗宽度，默认单位为 `px` | `number \| string` | `320px` |
| message | 文本内容，支持通过 `\n` 换行 | `string \| () => JSX.ELement` | - |
| message-align | 内容对齐方式，可选值为 `left` `right` | `string` | `center` |
| theme | 样式风格，可选值为 `round-button` | `string` | `default` |
| show-confirm-button | 是否展示确认按钮 | `boolean` | `true` |
| show-cancel-button | 是否展示取消按钮 | `boolean` | `false` |
| confirm-button-text | 确认按钮文案 | `string` | `确认` |
| confirm-button-color | 确认按钮颜色 | `string` | `#ee0a24` |
| confirm-button-disabled | 是否禁用确认按钮 | `boolean` | `false` |
| cancel-button-text | 取消按钮文案 | `string` |  `取消` |
| cancel-button-color | 取消按钮颜色 | `string` | `black` |
| cancel-button-disabled | 是否禁用取消按钮 | `boolean` | `false` |
| destroy-on-close | 是否在关闭时销毁内容 | `boolean` | `false` |
| z-index | 将弹窗的 z-index 层级设置为一个固定值 | `number \| string` | `2000+` |
| overlay | 是否展示遮罩层 | `boolean` | `true` |
| overlay-class | 自定义遮罩层类名 | `string \| Array \| object` | - |
| overlay-style | 自定义遮罩层样式 | `object` | - |
| close-on-popstate | 是否在页面回退时自动关闭 | `boolean` | `true` |
| close-on-click-overlay | 是否在点击遮罩层后关闭弹窗 | `boolean` | `false` |
| lazy-render	| 是否在显示弹层时才渲染节点 | boolean | true |
| lock-scroll | 是否锁定背景滚动 | `boolean` | `true` |
| allow-html | 是否允许 message 内容中渲染 HTML | `boolean` | `false` |
| before-close | 关闭前的回调函数，返回 `false` 可阻止关闭，支持返回 Promise | `(action: string) => boolean \| Promise<boolean>` | - |
| transition | 动画类名，等价于 transition 的 `name` 属性 | `string` | - |
| teleport | 指定挂载的节点，等同于 Teleport 组件的 `to` 属性 | `string \| Element` | `body` |
| keyboard-enabled | 是否启用键盘能力，在展示确认和取消按钮的时候，默认情况下键盘的 `Enter` 和 `Esc` 会执行 `confirm` 和 `cancel` 函数 | `boolean` | `true` |

### Events
通过组件调用 `Dialog` 时，支持以下事件：

| 事件名 | 说明 | 回调参数 |
| --- | --- | --- |
| confirm | 点击确认按钮时触发 | - |
| cancel | 点击取消按钮时触发 | - |
| open | 打开弹窗时触发 | - |
| close | 关闭弹窗时触发 | - |
| opened | 打开弹窗且动画结束后触发 | - |
| closed | 关闭弹窗且动画结束后触发 | - |

### Slots

| 名称 | 说明 |
| --- | --- |
| default | 自定义内容 |
| title | 自定义标题 |
| footer | 自定义底部按钮区域 |

### 类型定义
组件导出以下类型定义：

```ts
import type {
  DialogProps,
  DialogTheme,
  DialogMessage,
  DialogOptions,
  DialogMessageAlign,
} from '@design-middle-center/fuse-design-mobile';
```

## 主题定制

### 样式变量
组件提供了下列 CSS 变量，可用于自定义样式，使用方法请参考 ConfigProvider 组件。

| 名称 | 默认值 | 描述 |
| --- | --- | --- |
| --van-dialog-width | `320px` | - |
| --van-dialog-font-size | `90%` | - |
| --van-dialog-transition | `var(--van-font-size-lg)` | - |
| --van-dialog-radius | `var(--van-duration-base)` | - |
| --van-dialog-background | `16px` | - |
| --van-dialog-header-font-weight | `var(--van-background-2)` | - |
| --van-dialog-header-line-height | `var(--van-font-bold)` | - |
| --van-dialog-header-padding-top | `24px` | - |
| --van-dialog-header-isolated-padding | `26px` | - |
| --van-dialog-message-padding | `var(--van-padding-lg) 0` | - |
| --van-dialog-message-font-size | `var(--van-padding-lg)` | - |
| --van-dialog-message-line-height | `var(--van-font-size-md)` | - |
| --van-dialog-message-max-height | `var(--van-line-height-md)` | - |
| --van-dialog-has-title-message-text-color | `60vh` | - |
| --van-dialog-has-title-message-padding-top | `var(--van-gray-7)` | - |
| --van-dialog-button-height | `var(--van-padding-xs)` | - |
| --van-dialog-round-button-height | `36px` | - |
| --van-dialog-confirm-button-text-color | `var(--van-primary-color)` | - |

## 常见问题

### 在 beforeRouteLeave 里调用 Dialog 无法展示？
将 `closeOnPopstate` 属性设置为 false 即可。

```js
import { showDialog } from '@design-middle-center/fuse-design-mobile';

showDialog({
  title: '标题',
  message: '弹窗内容',
  closeOnPopstate: false,
}).then(() => {
  // on close
});
```

<script setup>
  import { ref } from 'vue'
  import { showDialog, showConfirmDialog } from '@design-middle-center/fuse-design-mobile';

  const show1 = () => {
    showDialog({
      title: '标题',
      message: '代码是写出来给人看的，附带能在机器上运行。',
    }).then(() => {
      // on close
    });
  }

  const show2 = () => {
    showDialog({
      message: '生命远不止连轴转和忙到极限，人类的体验远比这辽阔、丰富得多。',
    }).then(() => {
      // on close
    });
  }

  const show3 = () => {
    showConfirmDialog({
      title: '标题',
      message:
        '如果解决方法是丑陋的，那就肯定还有更好的解决方法，只是还没有发现而已。',
    })
      .then(() => {
        // on confirm
      })
      .catch(() => {
        // on cancel
      });
  }

  const show4 = () => {
    showDialog({
      title: '标题',
      message: '代码是写出来给人看的，附带能在机器上运行。',
      theme: 'round-button',
    }).then(() => {
      // on close
    });
  }

  const show5 = () => {
    showDialog({
      message: '生命远不止连轴转和忙到极限，人类的体验远比这辽阔、丰富得多。',
      theme: 'round-button',
    }).then(() => {
      // on close
    });
  }

  const beforeClose = (action) =>
    new Promise((resolve) => {
      setTimeout(() => {
        // action !== 'confirm'  拦截取消操作
        resolve(action === 'confirm');
      }, 1000);
    });

  const show6 = () => {
    showConfirmDialog({
      title: '标题',
      message:
        '如果解决方法是丑陋的，那就肯定还有更好的解决方法，只是还没有发现而已。',
      beforeClose,
    });
  }

  const show = ref(false);
</script>