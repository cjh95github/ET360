# Timeline时间轴
Timeline时间轴用于垂直展示时间流信息，适用于按时间排列一系列信息，支持正序和倒序排列，当需要一条时间轴进行视觉串联时也可使用。
## 代码演示
1. **基本用法**：创建基本的时间轴，每个`a-timeline-item`代表一个时间节点信息。

<a-timeline>
  <a-timeline-item>Create a services site 2015-09-01</a-timeline-item>
  <a-timeline-item>Solve initial network problems 2015-09-01</a-timeline-item>
  <a-timeline-item>Technical testing 2015-09-01</a-timeline-item>
  <a-timeline-item>Network problems being solved 2015-09-01</a-timeline-item>
</a-timeline>

```vue
<template>
  <a-timeline>
    <a-timeline-item>Create a services site 2015-09-01</a-timeline-item>
    <a-timeline-item>Solve initial network problems 2015-09-01</a-timeline-item>
    <a-timeline-item>Technical testing 2015-09-01</a-timeline-item>
    <a-timeline-item>Network problems being solved 2015-09-01</a-timeline-item>
  </a-timeline>
</template>
```
2. **圆圈颜色**：可设置时间轴点的颜色，绿色表示已完成、成功状态，红色表示告警或错误状态，蓝色为正在进行或其他默认状态，也可使用自定义色值。同时可通过插槽自定义节点内容。

::: raw
<CircleTL />
:::

<<< ./examples/timeline/circleTL.vue

3. **右侧时间轴点**：设置`mode="right"`，让时间轴点位于内容右边。

::: raw
<RightTL />
:::

<<< ./examples/timeline/rightTL.vue

## API
### Timeline
|参数|说明|类型|默认值|
|---|---|---|---|
|mode|改变时间轴和内容的相对位置| `left` &#124; `alternate` &#124; `right`|-|
|pending|指定最后一个幽灵节点是否存在或内容|boolean&#124;string&#124;slot|false|
|pendingDot|当最后一个幽灵节点存在时，指定其时间图点|string&#124;slot|`<LoadingOutlined />`|
|reverse|节点排序|boolean|false|
### Timeline.Item
|参数|说明|类型|默认值|版本|
|---|---|---|---|---|
|color|指定圆圈颜色，如`blue`、`red`、`green`或自定义色值|string|blue|-|
|dot|自定义时间轴点|string&#124;slot|-|-|
|label|设置标签|string &#124; slot|-|3.0|
|position|自定义节点位置| `left` &#124; `right`|-|-|


<script setup>
import CircleTL from './examples/timeline/circleTL.vue'
import RightTL from './examples/timeline/rightTL.vue'
</script>