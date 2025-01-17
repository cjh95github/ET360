# Slider滑动输入条
Slider是滑动型输入器，用于展示当前值和可选范围，适用于用户在数值区间或自定义区间内进行选择，可选值可为连续或离散值。
## 代码演示
1. **基本滑动条**
当`range`为`true`时渲染为双滑块，`disabled`为`true`时滑块不可用，示例如下：

::: raw
<BaseSlider />
:::

<<< ./examples/slider/baseSlider.vue

2. **带输入框的滑块**
与数字输入框组件保持同步：

::: raw
<InputSlider />
:::

<<< ./examples/slider/inputSlider.vue

3. **带icon的滑块**
滑块左右可设置图标，代码如下：

::: raw
<IconSlider />
:::

<<< ./examples/slider/iconSlider.vue

4. **自定义提示**
使用`tipFormatter`格式化`Tooltip`内容，设为`null`则隐藏`Tooltip`：

::: raw
<CustomTipSlider />
:::

<<< ./examples/slider/customTipSlider.vue

5. **事件**
值改变时触发`onChange`，鼠标松开时触发`onAfterChange`：

::: raw
<EventSlider />
:::

<<< ./examples/slider/eventSlider.vue

6. **带标签的滑块**
使用`marks`标注分段式滑块，`included`控制标记关系，`step`影响可选值：

::: raw
<MarkSlider />
:::

<<< ./examples/slider/markSlider.vue

7. **垂直方向的Slider**

::: raw
<VerticalSlider />
:::

<<< ./examples/slider/verticalSlider.vue

8. **控制ToolTip的显示**
`tooltipOpen`为`true`时始终显示ToolTip：

::: raw
<TipOpenSlider />
:::

<<< ./examples/slider/tipOpenSlider.vue

9. **反向**
设置`reverse`将滑动条置反：

::: raw
<ReverseSlider />
:::

<<< ./examples/slider/reverseSlider.vue

### API
|参数|说明|类型|默认值|版本|
|---|---|---|---|---|
|autofocus|自动获取焦点，开启此功能后，组件加载时会自动获取焦点|boolean|false| - |
|disabled|若设置为`true`，滑块将处于禁用状态，无法进行交互操作|boolean|false| - |
|dots|设置为`true`时，滑块只能被拖拽到刻度位置上|boolean|false| - |
|included|当`marks`不为空对象时生效。`true`表示不同标记间的值为包含关系；`false`表示为并列关系|boolean|true| - |
|mark|可通过具名插槽`v-slot:mark`来自定义刻度标记，接收`point`（刻度值）和`label`（刻度标签）两个参数|v-slot:mark|\{ point: number, label: any \}|3.0|
|marks|用于设置刻度标记，`key`必须为`number`类型且取值在`[min, max]`闭区间内。每个标签可单独设置样式|object| \{ number: string \|VNode \} or \{ number: \{ style: object, label: string \| VNode \} \} or \{ number: () => VNode \} |
|max|滑块可设置的最大值|number|100| - |
|min|滑块可设置的最小值|number|0| - |
|range|设为`true`时，开启双滑块模式，可同时选择两个值确定一个范围|boolean|false| - |
|reverse|设置为`true`，将反向显示坐标轴，改变滑块滑动方向|boolean|false|1.5.0|
|step|步长，取值需大于`0`且能被`(max - min)`整除。当`marks`不为空对象时，可设为`null`，此时滑块可选值仅为`marks`标注的部分|number\|null|1| - |
|value(v - model)|用于设置当前取值。单滑块时为`number`类型；双滑块模式（`range`为`true`）时为`[number, number]`数组类型|number\|number[]| - | - |
|vertical|设为`true`，Slider呈垂直方向展示|Boolean|false| - |
|tipFormatter|Slider将当前值传入`tipFormatter`，`Tooltip`显示其返回值；设为`null`则隐藏`Tooltip`|Function\|null|IDENTITY| - |
|tooltipPlacement|设置`Tooltip`展示位置，可参考`Tooltip`组件的相关设置|string| - |1.5.0|
|tooltipOpen|为`true`时，`Tooltip`始终显示；为`false`时，即使在拖动、移入时也不显示|Boolean| - |4.0|
|getTooltipPopupContainer|指定`Tooltip`的渲染父节点，默认渲染到`body`上|Function|() => document.body|1.5.0| 

<script setup>
import BaseSlider from './examples/slider/baseSlider.vue'
import InputSlider from './examples/slider/inputSlider.vue'
import IconSlider from './examples/slider/iconSlider.vue'
import CustomTipSlider from './examples/slider/customTipSlider.vue'
import EventSlider from './examples/slider/eventSlider.vue'
import MarkSlider from './examples/slider/markSlider.vue'
import VerticalSlider from './examples/slider/verticalSlider.vue'
import ReverseSlider from './examples/slider/reverseSlider.vue'
import TipOpenSlider from './examples/slider/tipOpenSlider.vue'
</script>