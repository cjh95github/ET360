# Collapse 折叠面板

可以折叠/展开的内容区域。

## 代码演示

### 折叠面板
可以同时展开多个面板，这个例子默认展开了第一个。

<a-collapse v-model:activeKey="activeKey">
  <a-collapse-panel key="1" header="This is panel header 1">
    <p>{{ text }}</p>
  </a-collapse-panel>
  <a-collapse-panel key="2" header="This is panel header 2">
    <p>{{ text }}</p>
  </a-collapse-panel>
  <a-collapse-panel key="3" header="This is panel header 3" collapsible="disabled">
    <p>{{ text }}</p>
  </a-collapse-panel>
</a-collapse>

```vue
<template>
  <a-collapse v-model:activeKey="activeKey">
    <a-collapse-panel key="1" header="This is panel header 1">
      <p>{{ text }}</p>
    </a-collapse-panel>
    <a-collapse-panel key="2" header="This is panel header 2">
      <p>{{ text }}</p>
    </a-collapse-panel>
    <a-collapse-panel key="3" header="This is panel header 3" collapsible="disabled">
      <p>{{ text }}</p>
    </a-collapse-panel>
  </a-collapse>
</template>
<script setup>
import { ref, watch } from 'vue';
const text = `A dog is a type of domesticated animal.Known for its loyalty and faithfulness,it can be found as a welcome guest in many households across the world.`;
const activeKey = ref(['1']);
watch(activeKey, val => {
  console.log(val);
});
</script>
```

### 手风琴
手风琴，每次只打开一个 tab。

<a-collapse v-model:activeKey="activeKey1" accordion>
  <a-collapse-panel key="1" header="This is panel header 1">
    <p>{{ text }}</p>
  </a-collapse-panel>
  <a-collapse-panel key="2" header="This is panel header 2">
    <p>{{ text }}</p>
  </a-collapse-panel>
  <a-collapse-panel key="3" header="This is panel header 3">
    <p>{{ text }}</p>
  </a-collapse-panel>
</a-collapse>

```vue
<template>
  <a-collapse v-model:activeKey="activeKey" accordion>
    <a-collapse-panel key="1" header="This is panel header 1">
      <p>{{ text }}</p>
    </a-collapse-panel>
    <a-collapse-panel key="2" header="This is panel header 2">
      <p>{{ text }}</p>
    </a-collapse-panel>
    <a-collapse-panel key="3" header="This is panel header 3">
      <p>{{ text }}</p>
    </a-collapse-panel>
  </a-collapse>
</template>
<script setup>
import { ref } from 'vue';
const activeKey = ref([]);
const text = `A dog is a type of domesticated animal.Known for its loyalty and faithfulness,it can be found as a welcome guest in many households across the world.`;
</script>
```

### 面板嵌套
嵌套折叠面板。

<a-collapse v-model:activeKey="activeKey2" @change="changeActivekey2">
  <a-collapse-panel key="1" header="This is panel header 1">
    <a-collapse default-active-key="4">
      <a-collapse-panel key="4" header="This is panel nest panel">
        <p>{{ text }}</p>
      </a-collapse-panel>
    </a-collapse>
  </a-collapse-panel>
  <a-collapse-panel key="2" header="This is panel header 2">
    <p>{{ text }}</p>
  </a-collapse-panel>
  <a-collapse-panel key="3" header="This is panel header 3">
    <p>{{ text }}</p>
  </a-collapse-panel>
</a-collapse>

```vue
<template>
  <a-collapse v-model:activeKey="activeKey" @change="changeActivekey">
    <a-collapse-panel key="1" header="This is panel header 1">
      <a-collapse default-active-key="4">
        <a-collapse-panel key="4" header="This is panel nest panel">
          <p>{{ text }}</p>
        </a-collapse-panel>
      </a-collapse>
    </a-collapse-panel>
    <a-collapse-panel key="2" header="This is panel header 2">
      <p>{{ text }}</p>
    </a-collapse-panel>
    <a-collapse-panel key="3" header="This is panel header 3">
      <p>{{ text }}</p>
    </a-collapse-panel>
  </a-collapse>
</template>
<script setup>
import { ref } from 'vue';
const activeKey = ref([]);
const text = `A dog is a type of domesticated animal.Known for its loyalty and faithfulness,it can be found as a welcome guest in many households across the world.`;
const changeActivekey = key => {
  console.log(key);
};
</script>
```

### 自定义面板
自定义各个面板的背景色、圆角、边距和图标。

<a-collapse
  v-model:activeKey="activeKey3"
  :bordered="false"
  style="background: rgb(255, 255, 255)"
>
  <a-collapse-panel key="1" header="This is panel header 1" :style="customStyle">
    <p>{{ text }}</p>
  </a-collapse-panel>
  <a-collapse-panel key="2" header="This is panel header 2" :style="customStyle">
    <p>{{ text }}</p>
  </a-collapse-panel>
  <a-collapse-panel key="3" header="This is panel header 3" :style="customStyle">
    <p>{{ text }}</p>
  </a-collapse-panel>
</a-collapse>

```vue
<template>
  <a-collapse
    v-model:activeKey="activeKey"
    :bordered="false"
    style="background: rgb(255, 255, 255)"
  >
    <a-collapse-panel key="1" header="This is panel header 1" :style="customStyle">
      <p>{{ text }}</p>
    </a-collapse-panel>
    <a-collapse-panel key="2" header="This is panel header 2" :style="customStyle">
      <p>{{ text }}</p>
    </a-collapse-panel>
    <a-collapse-panel key="3" header="This is panel header 3" :style="customStyle">
      <p>{{ text }}</p>
    </a-collapse-panel>
  </a-collapse>
</template>
<script setup>
import { ref } from 'vue';
const activeKey = ref(['1']);
const text = `A dog is a type of domesticated animal.Known for its loyalty and faithfulness,it can be found as a welcome guest in many households across the world.`;
const customStyle =
  'background: #f7f7f7;border-radius: 4px;margin-bottom: 24px;border: 0;overflow: hidden';
</script>
```

### 可折叠触发区域
通过 `collapsible` 属性，可以设置面板的可折叠触发区域。

<a-space direction="vertical">
  <a-collapse v-model:activeKey="activeKey4" collapsible="header">
    <a-collapse-panel key="1" header="This panel can only be collapsed by clicking text">
      <p>{{ text }}</p>
    </a-collapse-panel>
  </a-collapse>
  <a-collapse v-model:activeKey="activeKey4" collapsible="icon">
    <a-collapse-panel key="1" header="This panel can only be collapsed by clicking icon">
      <p>{{ text }}</p>
    </a-collapse-panel>
  </a-collapse>
  <a-collapse collapsible="disabled">
    <a-collapse-panel key="1" header="This panel can't be collapsed">
      <p>{{ text }}</p>
    </a-collapse-panel>
  </a-collapse>
</a-space>

```vue
<template>
  <a-space direction="vertical">
    <a-collapse v-model:activeKey="activeKey" collapsible="header">
      <a-collapse-panel key="1" header="This panel can only be collapsed by clicking text">
        <p>{{ text }}</p>
      </a-collapse-panel>
    </a-collapse>
    <a-collapse v-model:activeKey="activeKey" collapsible="icon">
      <a-collapse-panel key="1" header="This panel can only be collapsed by clicking icon">
        <p>{{ text }}</p>
      </a-collapse-panel>
    </a-collapse>
    <a-collapse collapsible="disabled">
      <a-collapse-panel key="1" header="This panel can't be collapsed">
        <p>{{ text }}</p>
      </a-collapse-panel>
    </a-collapse>
  </a-space>
</template>
<script setup>
import { ref } from 'vue';
const activeKey = ref(['1']);
const text = `A dog is a type of domesticated animal. Known for its loyalty and faithfulness, it can be found as a welcome guest in many households across the world.`;
</script>
<style scoped>
.ant-space {
  width: 100%;
}
</style>
```

## API

### Collapse

| 参数	| 说明	| 类型	| 默认值 |
| --- | --- | --- | --- |
| accordion	| 手风琴模式，始终只有一个面板处在激活状态	| boolean	| false	|
| activeKey(v-model)	| 当前激活 tab 面板的 key	| string[] \| string \| number[] \| number	| 默认无，手风琴模式下默认第一个元素	|
| bordered	| 带边框风格的折叠面板	| boolean	| true	|
| collapsible	| 所有子面板是否可折叠或指定可折叠触发区域	| header \| icon \| disabled	| -	|
| destroyInactivePanel	| 销毁折叠隐藏的面板	| boolean	| false	|
| expandIcon	| 自定义切换图标	| Function(props):VNode \| slot="expandIcon" | slot-scope="props" \| #expandIcon="props"	|
| expandIconPosition	| 设置图标位置	| start \| end |	- |
| ghost	| 使折叠面板透明且无边框	| boolean	| false |

### 事件

| 事件名称	| 说明	| 回调参数	|
| --- | --- | --- |
| change	| 切换面板的回调	| function(key)	|

### Collapse.Panel

| 参数 | 说明	| 类型 | 默认值 |
| --- | --- | --- | --- |
| collapsible	| 是否可折叠或指定可折叠触发区域	| header \| disabled | -	|
| extra	| 自定义渲染每个面板右上角的内容	| VNode \| slot	| -	|
| forceRender	| 被隐藏时是否渲染 DOM 结构	| boolean	| false	|
| header	| 面板头内容	| string \| slot	| -	|
| key	| 对应 activeKey	| string \| number	| -	|
| showArrow |	是否展示当前面板上的箭头	| boolean	| true |

<script setup>
import { ref, watch } from 'vue';
const text = `A dog is a type of domesticated animal.Known for its loyalty and faithfulness,it can be found as a welcome guest in many households across the world.`;
const activeKey = ref(['1']);
watch(activeKey, val => {
  console.log(val);
});

const activeKey1 = ref([]);

const activeKey2 = ref([]);
const changeActivekey2 = key => {
  console.log(key);
};

const activeKey3 = ref(['1']);
const customStyle =
  'background: #f7f7f7;border-radius: 4px;margin-bottom: 24px;border: 0;overflow: hidden';

const activeKey4 = ref(['1']);
</script>

<style scoped>
.ant-space {
  width: 100%;
}
</style>