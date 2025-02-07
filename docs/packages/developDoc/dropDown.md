# Fuse.Design Dropdown 下拉菜单
下拉菜单是一种向下弹出的列表组件，适用于页面操作命令过多时，收纳操作元素。用户通过点击或移入触点，可展开下拉菜单进行选择并执行相应命令，与用于选择的 Select 组件不同，Dropdown 是命令集合。

## 一、代码演示
1. **基本**：最简单的下拉菜单示例，通过 `a-dropdown` 组件，在触发元素内设置 `@click.prevent` 阻止默认点击行为，使用 `#overlay` 插槽定义菜单内容。
::: raw
<Base />
:::

<<< ./examples/dropDown/base.vue

2. **右键菜单**：默认移入触发菜单，通过设置 `:trigger="['contextmenu']"` 可改为右键点击触发。

::: raw
<RightClick />
:::

<<< ./examples/dropDown/rightClick.vue

3. **带下拉框的按钮**：包含按钮与右侧功能菜单，可设置 `icon` 属性修改图标，同时展示了按钮禁用等状态。

::: raw
<PullDown />
:::

<<< ./examples/dropDown/pullDown.vue

4. **加载中状态**：通过设置 `loading` 属性让按钮处于加载状态。

::: raw
<Loading />
:::

<<< ./examples/dropDown/loading.vue

### API
属性如下
| 参数               | 说明                                                                                                                                                      | 类型                  | 默认值                     | 版本           |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- | -------------------------- | -------------- |
| align              | 该值将合并到placement的配置中，设置参考dom-align                                                                                                          | Object                | -                          | -              |
| arrow              | 下拉框箭头是否显示。取值可以是布尔值，当为`true`时显示箭头；也可以是一个对象`{ pointAtCenter: boolean }`，`pointAtCenter`设为`true`时箭头指向目标元素中心 | boolean               | { pointAtCenter: boolean } | false          | 3.3.0       |
| destroyPopupOnHide | 关闭后是否销毁Dropdown                                                                                                                                    | boolean               | false                      | 3.0            |
| disabled           | 菜单是否禁用                                                                                                                                              | boolean               | -                          | -              |
| getPopupContainer  | 菜单渲染父节点。默认渲染到body上，如果遇到菜单滚动定位问题，可修改为滚动的区域，并相对其定位。该函数接收触发节点`triggerNode`作为参数                     | Function(triggerNode) | () => document.body        | -              |
| overlay(v-slot)    | 菜单内容，需使用`Menu`组件，还可包含菜单项`Menu.Item`、分割线`Menu.Divider` 。注意`Menu.Item`必须设置唯一的`key`属性                                      | Menu                  | -                          | -              |
| overlayClassName   | 下拉根元素的类名称                                                                                                                                        | string                | -                          | -              |
| overlayStyle       | 下拉根元素的样式                                                                                                                                          | object                | -                          | -              |
| placement          | 菜单弹出位置，可选值为`bottomLeft`、`bottom`、`bottomRight`、`topLeft`、`top`、`topRight`                                                                 | `bottomLeft`          | `bottom`                   | `bottomRight`  | `topLeft`   | `top` | `topRight` | `bottomLeft` | - |
| trigger            | 触发下拉的行为，移动端不支持`hover`。取值为数组，可选值为`click`、`hover`、`contextmenu`                                                                  | Array<`click`         | `hover`                    | `contextmenu`> | `['hover']` | -     |
| open(v-model)      | 菜单是否显示                                                                                                                                              | boolean               | -                          | -              |

`overlay`菜单使用`Menu`，还包括菜单项`Menu.Item`，分割线`Menu.Divider`。注意：`Menu.Item`必须设置唯一的`key`属性。Dropdown下的`Menu`默认不可选中。如果需要菜单可选中，可以指定`<Menu selectable>`。

### 事件
| 事件名称   | 说明                                                                    | 回调参数       | 版本 |
| ---------- | ----------------------------------------------------------------------- | -------------- | ---- |
| openChange | 菜单显示状态改变时调用，参数为`visible`。点击菜单按钮导致的消失不会触发 | function(open) | 4.0  |

### Dropdown.Button
| 参数            | 说明                                                                                                    | 类型          | 默认值            | 版本           |
| --------------- | ------------------------------------------------------------------------------------------------------- | ------------- | ----------------- | -------------- |
| disabled        | 菜单是否禁用                                                                                            | boolean       | -                 | -              |
| icon            | 右侧的`icon`，可以是`VNode`或通过插槽`slot`传入                                                         | VNode         | slot              | -              | 1.5.0       |
| loading         | 设置按钮载入状态，可以是布尔值，也可以是一个包含`delay`属性（延迟显示加载状态的时长，单位为毫秒）的对象 | boolean       | { delay: number } | false          | 3.0         |
| overlay(v-slot) | 菜单内容，需使用`Menu`组件                                                                              | Menu          | -                 | -              |
| placement       | 菜单弹出位置，可选值为`bottomLeft`、`bottom`、`bottomRight`、`topLeft`、`top`、`topRight`               | `bottomLeft`  | `bottom`          | `bottomRight`  | `topLeft`   | `top` | `topRight` | `bottomLeft` | - |
| size            | 按钮大小，和`Button`组件一致                                                                            | string        | 'default'         | -              |
| trigger         | 触发下拉的行为，取值为数组，可选值为`click`、`hover`、`contextmenu`                                     | Array<`click` | `hover`           | `contextmenu`> | `['hover']` | -     |
| type            | 按钮类型，和`Button`组件一致                                                                            | string        | 'default'         | -              |
| open(v-model)   | 菜单是否显示                                                                                            | boolean       | -                 | -              |

### Dropdown.Button事件
| 事件名称   | 说明                                                                    | 回调参数       | 版本 |
| ---------- | ----------------------------------------------------------------------- | -------------- | ---- |
| click      | 点击左侧按钮的回调，和`Button`组件一致                                  | Function       | -    |
| openChange | 菜单显示状态改变时调用，参数为`visible`。点击菜单按钮导致的消失不会触发 | function(open) | 4.0  |



<script setup>
import Base from './examples/dropDown/base.vue'
import RightClick from './examples/dropDown/rightClick.vue'
import PullDown from './examples/dropDown/pullDown.vue'
import Loading from './examples/dropDown/loading.vue'
</script>