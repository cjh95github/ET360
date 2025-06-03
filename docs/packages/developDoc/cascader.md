# Cascader 级联选择
级联选择框。

## 代码演示

### 基本用法
省市区级联。

<a-cascader v-model:value="value" :options="options" placeholder="Please select" />

```vue
<template>
  <a-cascader v-model:value="value" :options="options" placeholder="Please select" />
</template>
<script setup>
import { ref } from 'vue';
const options = [
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    children: [
      {
        value: 'hangzhou',
        label: 'Hangzhou',
        children: [
          {
            value: 'xihu',
            label: 'West Lake',
          },
        ],
      },
    ],
  },
  {
    value: 'jiangsu',
    label: 'Jiangsu',
    children: [
      {
        value: 'nanjing',
        label: 'Nanjing',
        children: [
          {
            value: 'zhonghuamen',
            label: 'Zhong Hua Men',
          },
        ],
      },
    ],
  },
];
const value = ref([]);
</script>
```

### 自定义显示
切换按钮和结果分开。

<span>
  {{ text }} &nbsp;
  <a-cascader
    v-model:value="value"
    placeholder="Please select"
    :options="options"
    @change="onChange"
  >
    <a>Change city</a>
  </a-cascader>
</span>

```vue
<template>
  <span>
    {{ text }} &nbsp;
    <a-cascader
      v-model:value="value"
      placeholder="Please select"
      :options="options"
      @change="onChange"
    >
      <a href="#">Change city</a>
    </a-cascader>
  </span>
</template>
<script setup>
import { ref } from 'vue';
const options = [
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    children: [
      {
        value: 'hangzhou',
        label: 'Hangzhou',
        children: [
          {
            value: 'xihu',
            label: 'West Lake',
          },
        ],
      },
    ],
  },
  {
    value: 'jiangsu',
    label: 'Jiangsu',
    children: [
      {
        value: 'nanjing',
        label: 'Nanjing',
        children: [
          {
            value: 'zhonghuamen',
            label: 'Zhong Hua Men',
          },
        ],
      },
    ],
  },
];
const value = ref([]);
const text = ref('Unselect');
const onChange = (_value, selectedOptions) => {
  text.value = selectedOptions.map(o => o.label).join(', ');
};
</script>
```

### 移入展开
通过移入展开下级菜单，点击完成选择。

<a-cascader
  v-model:value="value1"
  :options="options"
  expand-trigger="hover"
  placeholder="Please select"
/>

```vue
<template>
  <a-cascader
    v-model:value="value"
    :options="options"
    expand-trigger="hover"
    placeholder="Please select"
  />
</template>
<script setup>
import { ref } from 'vue';
const options = [
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    children: [
      {
        value: 'hangzhou',
        label: 'Hangzhou',
        children: [
          {
            value: 'xihu',
            label: 'West Lake',
          },
        ],
      },
    ],
  },
  {
    value: 'jiangsu',
    label: 'Jiangsu',
    children: [
      {
        value: 'nanjing',
        label: 'Nanjing',
        children: [
          {
            value: 'zhonghuamen',
            label: 'Zhong Hua Men',
          },
        ],
      },
    ],
  },
];
const value = ref([]);
</script>
```

### 禁用选项
通过指定 options 里的 `disabled` 字段。

<a-cascader v-model:value="value2" placeholder="Please select" :options="options2" />

```vue
<template>
  <a-cascader v-model:value="value" placeholder="Please select" :options="options" />
</template>
<script setup>
import { ref } from 'vue';
const options = [
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    children: [
      {
        value: 'hangzhou',
        label: 'Hangzhou',
        children: [
          {
            value: 'xihu',
            label: 'West Lake',
          },
        ],
      },
    ],
  },
  {
    value: 'jiangsu',
    label: 'Jiangsu',
    disabled: true,
    children: [
      {
        value: 'nanjing',
        label: 'Nanjing',
        children: [
          {
            value: 'zhonghuamen',
            label: 'Zhong Hua Men',
          },
        ],
      },
    ],
  },
];
const value = ref([]);
</script>
```

### 选择即改变
这种交互允许只选中父级选项。

<a-cascader
  v-model:value="value3"
  :options="options"
  placeholder="Please select"
  change-on-select
/>

```vue
<template>
  <a-cascader
    v-model:value="value"
    :options="options"
    placeholder="Please select"
    change-on-select
  />
</template>
<script setup>
import { ref } from 'vue';
const options = [
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    children: [
      {
        value: 'hangzhou',
        label: 'Hangzhou',
        children: [
          {
            value: 'xihu',
            label: 'West Lake',
          },
        ],
      },
    ],
  },
  {
    value: 'jiangsu',
    label: 'Jiangsu',
    children: [
      {
        value: 'nanjing',
        label: 'Nanjing',
        children: [
          {
            value: 'zhonghuamen',
            label: 'Zhong Hua Men',
          },
        ],
      },
    ],
  },
];
const value = ref([]);
</script>
```


### 自定义已选项
例如给最后一项加上邮编链接。

<a-cascader
  v-model:value="value4"
  placeholder="Please select"
  :options="options4"
  style="width: 100%"
>
  <template #displayRender="{ labels, selectedOptions }">
    <span v-for="(label, index) in labels" :key="selectedOptions[index].value">
      <span v-if="index === labels.length - 1">
        {{ label }} (
        <a @click="e => handleAreaClick(e, label, selectedOptions[index])">
          {{ selectedOptions[index].code }}
        </a>
        )
      </span>
      <span v-else>{{ label }} /</span>
    </span>
  </template>
</a-cascader>

```vue
<template>
  <a-cascader
    v-model:value="value"
    placeholder="Please select"
    :options="options"
    style="width: 100%"
  >
    <template #displayRender="{ labels, selectedOptions }">
      <span v-for="(label, index) in labels" :key="selectedOptions[index].value">
        <span v-if="index === labels.length - 1">
          {{ label }} (
          <a @click="e => handleAreaClick(e, label, selectedOptions[index])">
            {{ selectedOptions[index].code }}
          </a>
          )
        </span>
        <span v-else>{{ label }} /</span>
      </span>
    </template>
  </a-cascader>
</template>
<script setup>
import { ref } from 'vue';
const options = [
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    children: [
      {
        value: 'hangzhou',
        label: 'Hangzhou',
        children: [
          {
            value: 'xihu',
            label: 'West Lake',
            code: 752100,
          },
        ],
      },
    ],
  },
  {
    value: 'jiangsu',
    label: 'Jiangsu',
    children: [
      {
        value: 'nanjing',
        label: 'Nanjing',
        children: [
          {
            value: 'zhonghuamen',
            label: 'Zhong Hua Men',
            code: 453400,
          },
        ],
      },
    ],
  },
];
const handleAreaClick = (e, label, option) => {
  e.stopPropagation();
  console.log('clicked', label, option);
};
const value = ref(['zhejiang', 'hangzhou', 'xihu']);
</script>
```

### 搜索
可以直接搜索选项并选择。

<a-cascader
  v-model:value="value6"
  :options="options6"
  :show-search="{ filter }"
  placeholder="Please select"
/>

```vue
<template>
  <a-cascader
    v-model:value="value"
    :options="options"
    :show-search="{ filter }"
    placeholder="Please select"
  />
</template>
<script setup>
import { ref } from 'vue';
const options = [
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    children: [
      {
        value: 'hangzhou',
        label: 'Hangzhou',
        children: [
          {
            value: 'xihu',
            label: 'West Lake',
          },
          {
            value: 'xiasha',
            label: 'Xia Sha',
            disabled: true,
          },
        ],
      },
    ],
  },
  {
    value: 'jiangsu',
    label: 'Jiangsu',
    children: [
      {
        value: 'nanjing',
        label: 'Nanjing',
        children: [
          {
            value: 'zhonghuamen',
            label: 'Zhong Hua men',
          },
        ],
      },
    ],
  },
];
const filter = (inputValue, path) => {
  return path.some(option => option.label.toLowerCase().indexOf(inputValue.toLowerCase()) > -1);
};
const value = ref([]);
</script>
```

### 动态加载选项
使用 `loadData` 实现动态加载选项。

<a-cascader
  v-model:value="value7"
  :options="options7"
  :load-data="loadData"
  placeholder="Please select"
  change-on-select
/>

```vue
<template>
  <a-cascader
    v-model:value="value"
    :options="options"
    :load-data="loadData"
    placeholder="Please select"
    change-on-select
  />
</template>
<script setup>
import { ref } from 'vue';
const options = ref([
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    isLeaf: false,
  },
  {
    value: 'jiangsu',
    label: 'Jiangsu',
    isLeaf: false,
  },
]);
const loadData = selectedOptions => {
  const targetOption = selectedOptions[selectedOptions.length - 1];
  targetOption.loading = true;

  // load options lazily
  setTimeout(() => {
    targetOption.loading = false;
    targetOption.children = [
      {
        label: `${targetOption.label} Dynamic 1`,
        value: 'dynamic1',
      },
      {
        label: `${targetOption.label} Dynamic 2`,
        value: 'dynamic2',
      },
    ];
    options.value = [...options.value];
  }, 1000);
};
const value = ref([]);
</script>
```

### 多选
一次性选择多个选项。

<a-space direction="vertical" style="width: 100%">
  <h4>Cascader.SHOW_PARENT</h4>
  <a-cascader
    v-model:value="value8"
    style="width: 100%"
    multiple
    max-tag-count="responsive"
    :options="options8"
    placeholder="Please select"
  ></a-cascader>
  <h4>Cascader.SHOW_CHILD</h4>
  <a-cascader
    v-model:value="value8"
    style="width: 100%"
    multiple
    max-tag-count="responsive"
    :options="options8"
    placeholder="Please select"
    :show-checked-strategy="Cascader.SHOW_CHILD"
  ></a-cascader>
</a-space>

```vue
<template>
  <a-space direction="vertical" style="width: 100%">
    <h4>Cascader.SHOW_PARENT</h4>
    <a-cascader
      v-model:value="value"
      style="width: 100%"
      multiple
      max-tag-count="responsive"
      :options="options"
      placeholder="Please select"
    ></a-cascader>
    <h4>Cascader.SHOW_CHILD</h4>
    <a-cascader
      v-model:value="value"
      style="width: 100%"
      multiple
      max-tag-count="responsive"
      :options="options"
      placeholder="Please select"
      :show-checked-strategy="Cascader.SHOW_CHILD"
    ></a-cascader>
  </a-space>
</template>
<script setup>
import { ref } from 'vue';
const options = [
  {
    label: 'Light',
    value: 'light',
    children: new Array(20).fill(null).map((_, index) => ({
      label: `Number ${index}`,
      value: index,
    })),
  },
  {
    label: 'Bamboo',
    value: 'bamboo',
    children: [
      {
        label: 'Little',
        value: 'little',
        children: [
          {
            label: 'Toy Fish',
            value: 'fish',
          },
          {
            label: 'Toy Cards',
            value: 'cards',
          },
          {
            label: 'Toy Bird',
            value: 'bird',
          },
        ],
      },
    ],
  },
];
const value = ref([]);
</script>
```

## API

```html
<a-cascader :options="options" v-model:value="value" />
```

| 参数 | 说明	| 类型 | 默认值 |
| --- | --- | --- | --- |
| allowClear | 是否支持清除	| boolean	| true |
| autofocus	| 自动获取焦点 | boolean | false |
| bordered	| 是否有边框 | boolean | true |
| clearIcon	| 自定义的选择框清空图标 | slot	| - |
| changeOnSelect | （单选时生效）当此项为 true 时，点选每级菜单选项值都会发生变化，具体见上面的演示	| boolean |	false	|
| defaultValue	| 默认的选中项 | string[] \| number[] |	[] |
| disabled | 禁用	| boolean	| false	|
| displayRender	| 选择后展示的渲染函数,可使用 #displayRender="{labels, selectedOptions}" | ({labels, selectedOptions}) => VNode |	labels => labels.join(' / ') |
| popupClassName | 自定义浮层类名	| string | - |
| dropdownStyle |	自定义浮层样式 | CSSProperties | {} |
| expandIcon	| 自定义次级菜单展开图标 | slot	| - |
| expandTrigger	| 次级菜单的展开方式	| click \| hover | 'click' |
| fieldNames | 自定义 options 中 label value children 的字段 | object	| \{ label: 'label', value: 'value', children: 'children' \} |
| getPopupContainer	| 菜单渲染父节点。默认渲染到 body 上，如果你遇到菜单滚动定位问题，试试修改为滚动的区域，并相对其定位。 | Function(triggerNode) | () => document.body |
| loadData | 用于动态加载选项，无法与 showSearch 一起使用	| (selectedOptions) => void	| -	|
| maxTagCount	| 最多显示多少个 tag，响应式模式会对性能产生损耗 | number \| responsive	| -	|
| maxTagPlaceholder	| 隐藏 tag 时显示的内容	| v-slot \| function(omittedValues) |	-	|
| multiple | 支持多选节点 |	boolean	| -	|
| notFoundContent	| 当下拉列表为空时显示的内容	| string \| slot | 'Not Found' |
| open | 控制浮层显隐	| boolean	| -	|
| options	| 可选项数据源 | Option[]	| -	|
| placeholder	| 输入框占位文本 | string	| '请选择' |
| placement	| 浮层预设位置 | bottomLeft \| bottomRight \| topLeft \| topRight |	bottomLeft |
| showCheckedStrategy	| 定义选中项回填的方式。Cascader.SHOW_CHILD: 只显示选中的子节点。Cascader.SHOW_PARENT: 只显示父节点（当父节点下所有子节点都选中时）。	| Cascader.SHOW_PARENT \| Cascader.SHOW_CHILD | Cascader.SHOW_PARENT |
| removeIcon | 自定义的多选框清除图标 |	slot | - |
| searchValue	| 设置搜索的值，需要与 showSearch 配合使用 | string	| -	|
| showSearch | 在选择框中显示搜索框 |	boolean \| object	| false	|
| status | 设置校验状态	| 'error' \| 'warning' | - |
| size | 输入框大小	| large \| default \| small	| default	|
| suffixIcon | 自定义的选择框后缀图标	| string \| VNode \| slot	| -	|
| tagRender |	自定义 tag 内容，多选时生效	| slot | - |
| value(v-model) | 指定选中项	| string[] \| number[] | - |

### showSearch
`showSearch` 为对象时，其中的字段：

| 参数 | 说明	| 类型 | 默认值 |
| --- | --- | --- | --- |
| filter | 接收 inputValue path 两个参数，当 path 符合筛选条件时，应返回 true，反之则返回 false。	| function(inputValue, path): boolean	| |
| limit	| 搜索结果展示数量 | number \| false | 50 |
| matchInputWidth	| 搜索结果列表是否与输入框同宽	| boolean	| |
| render | 用于渲染 filter 后的选项,可使用 #showSearchRender="{inputValue, path}"	| function({inputValue, path}): VNode	|
| sort | 用于排序 filter 后的选项 |	function(a, b, inputValue) | |

### 事件

| 事件名称 | 说明	| 回调参数 |
| --- | --- | --- |
| change | 选择完成后的回调	| (value, selectedOptions) => void |
| dropdownVisibleChange	| 显示/隐藏浮层的回调	| (value) => void	|
| search | 监听搜索，返回输入的值	| (value) => void |

### Option

```ts
interface Option {
  value: string | number;
  label?: any;
  disabled?: boolean;
  children?: Option[];
  // 标记是否为叶子节点，设置了 `loadData` 时有效
  // 设为 `false` 时会强制标记为父节点，即使当前节点没有 children，也会显示展开图标
  isLeaf?: boolean;
}
```

### 方法
| 名称 | 描述 |
| --- | --- |
| blur() | 移除焦点 |
| focus() |	获取焦点 |

<script setup>
import { ref } from 'vue';
import { Cascader } from 'ant-design-vue';

const options = [
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    children: [
      {
        value: 'hangzhou',
        label: 'Hangzhou',
        children: [
          {
            value: 'xihu',
            label: 'West Lake',
          },
        ],
      },
    ],
  },
  {
    value: 'jiangsu',
    label: 'Jiangsu',
    children: [
      {
        value: 'nanjing',
        label: 'Nanjing',
        children: [
          {
            value: 'zhonghuamen',
            label: 'Zhong Hua Men',
          },
        ],
      },
    ],
  },
];
const value = ref([]);

const value1 = ref([]);
const text = ref('Unselect');
const onChange = (_value, selectedOptions) => {
  text.value = selectedOptions.map(o => o.label).join(', ');
};

const value2 = ref([]);
const options2 = [
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    children: [
      {
        value: 'hangzhou',
        label: 'Hangzhou',
        children: [
          {
            value: 'xihu',
            label: 'West Lake',
          },
        ],
      },
    ],
  },
  {
    value: 'jiangsu',
    label: 'Jiangsu',
    disabled: true,
    children: [
      {
        value: 'nanjing',
        label: 'Nanjing',
        children: [
          {
            value: 'zhonghuamen',
            label: 'Zhong Hua Men',
          },
        ],
      },
    ],
  },
];

const value3 = ref([]);

const options4 = [
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    children: [
      {
        value: 'hangzhou',
        label: 'Hangzhou',
        children: [
          {
            value: 'xihu',
            label: 'West Lake',
            code: 752100,
          },
        ],
      },
    ],
  },
  {
    value: 'jiangsu',
    label: 'Jiangsu',
    children: [
      {
        value: 'nanjing',
        label: 'Nanjing',
        children: [
          {
            value: 'zhonghuamen',
            label: 'Zhong Hua Men',
            code: 453400,
          },
        ],
      },
    ],
  },
];
const handleAreaClick = (e, label, option) => {
  e.stopPropagation();
  console.log('clicked', label, option);
};
const value4 = ref(['zhejiang', 'hangzhou', 'xihu']);

const options6 = [
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    children: [
      {
        value: 'hangzhou',
        label: 'Hangzhou',
        children: [
          {
            value: 'xihu',
            label: 'West Lake',
          },
          {
            value: 'xiasha',
            label: 'Xia Sha',
            disabled: true,
          },
        ],
      },
    ],
  },
  {
    value: 'jiangsu',
    label: 'Jiangsu',
    children: [
      {
        value: 'nanjing',
        label: 'Nanjing',
        children: [
          {
            value: 'zhonghuamen',
            label: 'Zhong Hua men',
          },
        ],
      },
    ],
  },
];
const filter = (inputValue, path) => {
  return path.some(option => option.label.toLowerCase().indexOf(inputValue.toLowerCase()) > -1);
};
const value6 = ref([]);

const options7 = ref([
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    isLeaf: false,
  },
  {
    value: 'jiangsu',
    label: 'Jiangsu',
    isLeaf: false,
  },
]);
const loadData = selectedOptions => {
  const targetOption = selectedOptions[selectedOptions.length - 1];
  targetOption.loading = true;

  // load options lazily
  setTimeout(() => {
    targetOption.loading = false;
    targetOption.children = [
      {
        label: `${targetOption.label} Dynamic 1`,
        value: 'dynamic1',
      },
      {
        label: `${targetOption.label} Dynamic 2`,
        value: 'dynamic2',
      },
    ];
    options7.value = [...options7.value];
  }, 1000);
};
const value7 = ref([]);

const options8 = [
  {
    label: 'Light',
    value: 'light',
    children: new Array(20).fill(null).map((_, index) => ({
      label: `Number ${index}`,
      value: index,
    })),
  },
  {
    label: 'Bamboo',
    value: 'bamboo',
    children: [
      {
        label: 'Little',
        value: 'little',
        children: [
          {
            label: 'Toy Fish',
            value: 'fish',
          },
          {
            label: 'Toy Cards',
            value: 'cards',
          },
          {
            label: 'Toy Bird',
            value: 'bird',
          },
        ],
      },
    ],
  },
];
const value8 = ref([]);
</script>

<style lang="scss" scoped>
  a {
    text-decoration: none;
    cursor: pointer;
  }
</style>