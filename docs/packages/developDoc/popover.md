# Popover 气泡卡片

点击/鼠标移入元素，弹出气泡式的卡片浮层。

## 代码演示

### 基础用法
最简单的用法，浮层的大小由内容区域决定。

<a-popover title="Title">
  <template #content>
    <p>Content</p>
    <p>Content</p>
  </template>
  <a-button type="primary">Hover me</a-button>
</a-popover>

```vue
<template>
  <a-popover title="Title">
    <template #content>
      <p>Content</p>
      <p>Content</p>
    </template>
    <a-button type="primary">Hover me</a-button>
  </a-popover>
</template>
```

### 三种触发方式
鼠标移入、聚集、点击。

<div>
  <a-popover title="Title" trigger="hover">
    <template #content>
      <p>Content</p>
      <p>Content</p>
    </template>
    <a-button>Hover me</a-button>
  </a-popover>
  <a-popover title="Title" trigger="focus">
    <template #content>
      <p>Content</p>
      <p>Content</p>
    </template>
    <a-button>Focus me</a-button>
  </a-popover>
  <a-popover title="Title" trigger="click">
    <template #content>
      <p>Content</p>
      <p>Content</p>
    </template>
    <a-button>Click me</a-button>
  </a-popover>
</div>

```vue
<template>
  <div>
    <a-popover title="Title" trigger="hover">
      <template #content>
        <p>Content</p>
        <p>Content</p>
      </template>
      <a-button>Hover me</a-button>
    </a-popover>
    <a-popover title="Title" trigger="focus">
      <template #content>
        <p>Content</p>
        <p>Content</p>
      </template>
      <a-button>Focus me</a-button>
    </a-popover>
    <a-popover title="Title" trigger="click">
      <template #content>
        <p>Content</p>
        <p>Content</p>
      </template>
      <a-button>Click me</a-button>
    </a-popover>
  </div>
</template>

<style scoped>
#components-popover-demo-triggerType .ant-btn {
  margin-right: 8px;
}
</style>
```

### 位置
位置有十二个方向。

<div id="components-popover-demo-placement">
  <div :style="{ marginLeft: `${buttonWidth}px`, whiteSpace: 'nowrap' }">
    <a-popover placement="topLeft">
      <template #content>
        <p>Content</p>
        <p>Content</p>
      </template>
      <template #title>
        <span>Title</span>
      </template>
      <a-button>TL</a-button>
    </a-popover>
    <a-popover placement="top">
      <template #content>
        <p>Content</p>
        <p>Content</p>
      </template>
      <template #title>
        <span>Title</span>
      </template>
      <a-button>Top</a-button>
    </a-popover>
    <a-popover placement="topRight">
      <template #content>
        <p>Content</p>
        <p>Content</p>
      </template>
      <template #title>
        <span>Title</span>
      </template>
      <a-button>TR</a-button>
    </a-popover>
  </div>
  <div :style="{ width: `${buttonWidth}px`, float: 'left' }">
    <a-popover placement="leftTop">
      <template #content>
        <p>Content</p>
        <p>Content</p>
      </template>
      <template #title>
        <span>Title</span>
      </template>
      <a-button>LT</a-button>
    </a-popover>
    <a-popover placement="left">
      <template #content>
        <p>Content</p>
        <p>Content</p>
      </template>
      <template #title>
        <span>Title</span>
      </template>
      <a-button>Left</a-button>
    </a-popover>
    <a-popover placement="leftBottom">
      <template #content>
        <p>Content</p>
        <p>Content</p>
      </template>
      <template #title>
        <span>Title</span>
      </template>
      <a-button>LB</a-button>
    </a-popover>
  </div>
  <div :style="{ width: `${buttonWidth}px`, marginLeft: `${buttonWidth * 4 + 24}px` }">
    <a-popover placement="rightTop">
      <template #content>
        <p>Content</p>
        <p>Content</p>
      </template>
      <template #title>
        <span>Title</span>
      </template>
      <a-button>RT</a-button>
    </a-popover>
    <a-popover placement="right">
      <template #content>
        <p>Content</p>
        <p>Content</p>
      </template>
      <template #title>
        <span>Title</span>
      </template>
      <a-button>Right</a-button>
    </a-popover>
    <a-popover placement="rightBottom">
      <template #content>
        <p>Content</p>
        <p>Content</p>
      </template>
      <template #title>
        <span>Title</span>
      </template>
      <a-button>RB</a-button>
    </a-popover>
  </div>
  <div :style="{ marginLeft: `${buttonWidth}px`, clear: 'both', whiteSpace: 'nowrap' }">
    <a-popover placement="bottomLeft">
      <template #content>
        <p>Content</p>
        <p>Content</p>
      </template>
      <template #title>
        <span>Title</span>
      </template>
      <a-button>BL</a-button>
    </a-popover>
    <a-popover placement="bottom">
      <template #content>
        <p>Content</p>
        <p>Content</p>
      </template>
      <template #title>
        <span>Title</span>
      </template>
      <a-button>Bottom</a-button>
    </a-popover>
    <a-popover placement="bottomRight">
      <template #content>
        <p>Content</p>
        <p>Content</p>
      </template>
      <template #title>
        <span>Title</span>
      </template>
      <a-button>BR</a-button>
    </a-popover>
  </div>
</div>

```vue
<template>
  <div id="components-popover-demo-placement">
    <div :style="{ marginLeft: `${buttonWidth}px`, whiteSpace: 'nowrap' }">
      <a-popover placement="topLeft">
        <template #content>
          <p>Content</p>
          <p>Content</p>
        </template>
        <template #title>
          <span>Title</span>
        </template>
        <a-button>TL</a-button>
      </a-popover>
      <a-popover placement="top">
        <template #content>
          <p>Content</p>
          <p>Content</p>
        </template>
        <template #title>
          <span>Title</span>
        </template>
        <a-button>Top</a-button>
      </a-popover>
      <a-popover placement="topRight">
        <template #content>
          <p>Content</p>
          <p>Content</p>
        </template>
        <template #title>
          <span>Title</span>
        </template>
        <a-button>TR</a-button>
      </a-popover>
    </div>
    <div :style="{ width: `${buttonWidth}px`, float: 'left' }">
      <a-popover placement="leftTop">
        <template #content>
          <p>Content</p>
          <p>Content</p>
        </template>
        <template #title>
          <span>Title</span>
        </template>
        <a-button>LT</a-button>
      </a-popover>
      <a-popover placement="left">
        <template #content>
          <p>Content</p>
          <p>Content</p>
        </template>
        <template #title>
          <span>Title</span>
        </template>
        <a-button>Left</a-button>
      </a-popover>
      <a-popover placement="leftBottom">
        <template #content>
          <p>Content</p>
          <p>Content</p>
        </template>
        <template #title>
          <span>Title</span>
        </template>
        <a-button>LB</a-button>
      </a-popover>
    </div>
    <div :style="{ width: `${buttonWidth}px`, marginLeft: `${buttonWidth * 4 + 24}px` }">
      <a-popover placement="rightTop">
        <template #content>
          <p>Content</p>
          <p>Content</p>
        </template>
        <template #title>
          <span>Title</span>
        </template>
        <a-button>RT</a-button>
      </a-popover>
      <a-popover placement="right">
        <template #content>
          <p>Content</p>
          <p>Content</p>
        </template>
        <template #title>
          <span>Title</span>
        </template>
        <a-button>Right</a-button>
      </a-popover>
      <a-popover placement="rightBottom">
        <template #content>
          <p>Content</p>
          <p>Content</p>
        </template>
        <template #title>
          <span>Title</span>
        </template>
        <a-button>RB</a-button>
      </a-popover>
    </div>
    <div :style="{ marginLeft: `${buttonWidth}px`, clear: 'both', whiteSpace: 'nowrap' }">
      <a-popover placement="bottomLeft">
        <template #content>
          <p>Content</p>
          <p>Content</p>
        </template>
        <template #title>
          <span>Title</span>
        </template>
        <a-button>BL</a-button>
      </a-popover>
      <a-popover placement="bottom">
        <template #content>
          <p>Content</p>
          <p>Content</p>
        </template>
        <template #title>
          <span>Title</span>
        </template>
        <a-button>Bottom</a-button>
      </a-popover>
      <a-popover placement="bottomRight">
        <template #content>
          <p>Content</p>
          <p>Content</p>
        </template>
        <template #title>
          <span>Title</span>
        </template>
        <a-button>BR</a-button>
      </a-popover>
    </div>
  </div>
</template>
<script setup>
import { ref } from 'vue';
const buttonWidth = ref(70);
</script>
<style scoped>
#components-popover-demo-placement .ant-btn {
  width: 70px;
  text-align: center;
  padding: 0;
  margin-right: 8px;
  margin-bottom: 8px;
}
</style>
```

### 从浮层内关闭
使用 `visible` 属性控制浮层显示。

<a-popover v-model:open="visible" title="Title" trigger="click">
  <template #content>
    <a @click="hide">Close</a>
  </template>
  <a-button type="primary">Click me</a-button>
</a-popover>

```vue
<template>
  <a-popover v-model:open="visible" title="Title" trigger="click">
    <template #content>
      <a @click="hide">Close</a>
    </template>
    <a-button type="primary">Click me</a-button>
  </a-popover>
</template>
<script setup>
import { ref } from 'vue';
const visible = ref(false);
const hide = () => {
  visible.value = false;
};
</script>
```

### 悬停点击弹出窗口
以下示例显示如何创建可悬停和单击的弹出窗口。

<a-popover
  style="width: 500px"
  title="Hover title"
  trigger="hover"
  :open="hovered"
  @openChange="handleHoverChange"
>
  <template #content>
    <div>This is hover content.</div>
  </template>
  <a-popover title="Click title" trigger="click" :open="clicked" @openChange="handleClickChange">
    <template #content>
      <div>
        <div>This is click content.</div>
        <a @click="hide1">Close</a>
      </div>
    </template>
    <a-button>Hover and click / 悬停并单击</a-button>
  </a-popover>
</a-popover>

```vue
<template>
  <a-popover
    style="width: 500px"
    title="Hover title"
    trigger="hover"
    :open="hovered"
    @openChange="handleHoverChange"
  >
    <template #content>
      <div>This is hover content.</div>
    </template>
    <a-popover title="Click title" trigger="click" :open="clicked" @openChange="handleClickChange">
      <template #content>
        <div>
          <div>This is click content.</div>
          <a @click="hide">Close</a>
        </div>
      </template>
      <a-button>Hover and click / 悬停并单击</a-button>
    </a-popover>
  </a-popover>
</template>
<script setup>
import { ref } from 'vue';
const clicked = ref(false);
const hovered = ref(false);
const hide = () => {
  clicked.value = false;
  hovered.value = false;
};
const handleHoverChange = visible => {
  clicked.value = false;
  hovered.value = visible;
};
const handleClickChange = visible => {
  clicked.value = visible;
  hovered.value = false;
};
</script>
```

### 箭头指向
设置了 `arrowPointAtCenter` 后，箭头将指向目标元素的中心。

<a-space>
  <a-popover placement="topLeft">
    <template #content>
      <p>Content</p>
      <p>Content</p>
    </template>
    <template #title>
      <span>Title</span>
    </template>
    <a-button>Align edge / 边缘对齐</a-button>
  </a-popover>
  <a-popover placement="topLeft" arrow-point-at-center>
    <template #content>
      <p>Content</p>
      <p>Content</p>
    </template>
    <template #title>
      <span>Title</span>
    </template>
    <a-button>Arrow points to center / 箭头指向中心</a-button>
  </a-popover>
</a-space>

```vue
<template>
  <a-space>
    <a-popover placement="topLeft">
      <template #content>
        <p>Content</p>
        <p>Content</p>
      </template>
      <template #title>
        <span>Title</span>
      </template>
      <a-button>Align edge / 边缘对齐</a-button>
    </a-popover>
    <a-popover placement="topLeft" arrow-point-at-center>
      <template #content>
        <p>Content</p>
        <p>Content</p>
      </template>
      <template #title>
        <span>Title</span>
      </template>
      <a-button>Arrow points to center / 箭头指向中心</a-button>
    </a-popover>
  </a-space>
</template>
```

### API

| 参数	| 说明	| 类型 |	默认值 |
| --- | --- | --- | --- |
| content	| 卡片内容	| string \| slot \| VNode	| - |
| title	| 卡片标题	| string \| slot \| VNode |

<script setup>
import { ref } from 'vue';
const buttonWidth = ref(70);

const visible = ref(false);
const hide = () => {
  visible.value = false;
};

const clicked = ref(false);
const hovered = ref(false);
const hide1 = () => {
  clicked.value = false;
  hovered.value = false;
};
const handleHoverChange = visible => {
  clicked.value = false;
  hovered.value = visible;
};
const handleClickChange = visible => {
  clicked.value = visible;
  hovered.value = false;
};
</script>

<style scoped>
#components-popover-demo-triggerType .ant-btn {
  margin-right: 8px;
}

#components-popover-demo-placement .ant-btn {
  width: 70px;
  text-align: center;
  padding: 0;
  margin-right: 8px;
  margin-bottom: 8px;
}
</style>