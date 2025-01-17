# Modal对话框
Modal对话框是一种模态对话框，用于在不跳转页面、不打断用户工作流程的情况下，让用户处理事务。此外，`Modal.confirm()`等语法糖方法可用于快速创建简洁的确认框询问用户。
## 代码演示
1. **基本用法**：通过按钮点击控制对话框的显示与隐藏。

::: raw
<BaseModal />
:::

<<< ./examples/modal/baseModal.vue

2. **确认对话框**：使用`confirm()`方法快速弹出确认框，可定制标题、图标、内容、按钮文本及按钮点击回调等。

::: raw
<ConfirmModal />
:::

<<< ./examples/modal/confirmModal.vue

3. **信息提示**：展示不同类型的信息提示对话框，只包含一个关闭按钮。

::: raw
<MessageModal />
:::

<<< ./examples/modal/messageModal.vue

4. **手动更新和移除**：手动更新和关闭通过`Modal.method`方式创建的对话框。

::: raw
<ManaulModal />
:::

<<< ./examples/modal/manaulModal.vue

## API

### Modal
| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| afterClose | 关闭动画结束后的回调函数 | () => void | - |
| centered | 是否垂直居中显示 | boolean | false |
| cancelButtonProps | 取消按钮的额外属性 | object | - |
| cancelText | 取消按钮的文本 | string | `Cancel` |
| closable | 是否显示关闭按钮 | boolean | true |
| closeIcon | 自定义关闭图标 | VNode | - |
| confirmButtonProps | 确定按钮的额外属性 | object | - |
| confirmLoading | 确定按钮是否显示加载状态 | boolean | false |
| destroyOnClose | 关闭时是否销毁 Modal 里的子元素 | boolean | false |
| footer | 自定义页脚，设为 `null` 时不显示页脚 | VNode \| (() => VNode) \| null | - |
| getContainer | 设置 Modal 挂载的 HTML 节点 | string \| (() => HTMLElement) | `() => document.body` |
| keyboard | 按下 ESC 时是否关闭 Modal | boolean | true |
| mask | 是否展示遮罩层 | boolean | true |
| maskClosable | 点击遮罩层是否可关闭 Modal | boolean | true |
| maskStyle | 遮罩层的样式 | object | - |
| okButtonProps | 确定按钮的额外属性（与 `confirmButtonProps` 相同，优先使用 `okButtonProps`） | object | - |
| okText | 确定按钮的文本 | string | `OK` |
| okType | 确定按钮的类型，如 `primary`、`danger` 等 | string | `primary` |
| open(v - model) | 是否显示 Modal | boolean | - |
| title | Modal 的标题 | string \| VNode | - |
| visible | 与 `open` 作用相同，是否显示 Modal | boolean | - |
| width | Modal 的宽度 | number \| string | `520` |
| wrapClassName | 外层容器的类名 | string | - |
| zIndex | Modal 的 `z - index` 值 | number | - |

### Modal 事件
| 事件名称 | 说明 | 回调参数 |
| --- | --- | --- |
| cancel | 点击取消按钮的回调函数 | (e: MouseEvent) => void |
| close | Modal 关闭时的回调函数 | (e: MouseEvent) => void |
| ok | 点击确定按钮的回调函数 | (e: MouseEvent) => void |

### Modal.confirm(options)
| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| title | 确认框的标题 | string \| VNode | - |
| icon | 确认框的图标 | VNode | - |
| content | 确认框的内容 | string \| VNode | - |
| okText | 确定按钮的文本 | string | `OK` |
| okType | 确定按钮的类型，如 `primary`、`danger` 等 | string | `primary` |
| cancelText | 取消按钮的文本 | string | `Cancel` |
| okButtonProps | 确定按钮的额外属性 | object | - |
| cancelButtonProps | 取消按钮的额外属性 | object | - |
| onOk | 点击确定按钮的回调函数，返回 `Promise` 可延迟关闭 | `(() => void)` \| `(() => Promise<void>)` | - |
| onCancel | 点击取消按钮的回调函数，返回 `Promise` 可延迟关闭 | `(() => void)` \| `(() => Promise<void>)` | - |
| getContainer | 设置确认框挂载的 HTML 节点 | string \| `(() => HTMLElement)` | `() => document.body` |
| keyboard | 按下 ESC 时是否关闭确认框 | boolean | true |
| maskClosable | 点击遮罩层是否可关闭确认框 | boolean | true |
| maskStyle | 遮罩层的样式 | object | - |
| zIndex | 确认框的 `z - index` 值 | number | - |
| class | 自定义确认框的类名 | string | - |

### Modal.info(options)
| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| title | 信息提示框的标题 | string \| VNode | - |
| content | 信息提示框的内容 | string \| VNode | - |
| okText | 确定按钮的文本 | string | `OK` |
| onOk | 点击确定按钮的回调函数 | () => void | - |
| getContainer | 设置信息提示框挂载的 HTML 节点 | string \| (() => HTMLElement) | `() => document.body` |
| keyboard | 按下 ESC 时是否关闭信息提示框 | boolean | true |
| maskClosable | 点击遮罩层是否可关闭信息提示框 | boolean | true |
| maskStyle | 遮罩层的样式 | object | - |
| zIndex | 信息提示框的 `z - index` 值 | number | - |

### Modal.success(options)
| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| title | 成功提示框的标题 | string \| VNode | - |
| content | 成功提示框的内容 | string \| VNode | - |
| okText | 确定按钮的文本 | string | `OK` |
| onOk | 点击确定按钮的回调函数 | () => void | - |
| getContainer | 设置成功提示框挂载的 HTML 节点 | string \| (() => HTMLElement) | `() => document.body` |
| keyboard | 按下 ESC 时是否关闭成功提示框 | boolean | true |
| maskClosable | 点击遮罩层是否可关闭成功提示框 | boolean | true |
| maskStyle | 遮罩层的样式 | object | - |
| zIndex | 成功提示框的 `z - index` 值 | number | - |

### Modal.error(options)
| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| title | 错误提示框的标题 | string \| VNode | - |
| content | 错误提示框的内容 | string \| VNode | - |
| okText | 确定按钮的文本 | string | `OK` |
| onOk | 点击确定按钮的回调函数 | () => void | - |
| getContainer | 设置错误提示框挂载的 HTML 节点 | string \| (() => HTMLElement) | `() => document.body` |
| keyboard | 按下 ESC 时是否关闭错误提示框 | boolean | true |
| maskClosable | 点击遮罩层是否可关闭错误提示框 | boolean | true |
| maskStyle | 遮罩层的样式 | object | - |
| zIndex | 错误提示框的 `z - index` 值 | number | - |

### Modal.warning(options)
| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| title | 警告提示框的标题 | string \| VNode | - |
| content | 警告提示框的内容 | string \| VNode | - |
| okText | 确定按钮的文本 | string | `OK` |
| onOk | 点击确定按钮的回调函数 | () => void | - |
| getContainer | 设置警告提示框挂载的 HTML 节点 | string \| (() => HTMLElement) | `() => document.body` |
| keyboard | 按下 ESC 时是否关闭警告提示框 | boolean | true |
| maskClosable | 点击遮罩层是否可关闭警告提示框 | boolean | true |
| maskStyle | 遮罩层的样式 | object | - |
| zIndex | 警告提示框的 `z - index` 值 | number | - |

### Modal.useModal()
返回一个包含 `modal` 和 `contextHolder` 的数组。`modal` 包含 `confirm`、`info`、`success`、`error`、`warning` 等方法，用于创建各种类型的模态框。`contextHolder` 是一个 VNode，用于提供上下文，在模板中直接使用。

### 注意事项
1. **受控与非受控**：`open` 或 `visible` 用于控制 Modal 的显示与隐藏，使用时需确保其状态的正确更新，以避免出现意外行为。
2. **销毁与性能**：当 `destroyOnClose` 设为 `true` 时，关闭 Modal 会销毁其中的子元素，有助于释放资源，特别是在子元素包含大量数据或复杂逻辑时。
3. **样式定制**：通过 `wrapClassName`、`maskStyle` 等属性可以方便地对 Modal 的外层样式和遮罩层样式进行定制，以满足不同的设计需求。 


<script setup>
import BaseModal from './examples/modal/baseModal.vue'
import ConfirmModal from './examples/modal/confirmModal.vue'
import MessageModal from './examples/modal/messageModal.vue'
import ManaulModal from './examples/modal/manaulModal.vue'
</script>