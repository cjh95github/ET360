# Area 省市区选择

### 介绍
省市区三级联动选择，通常与弹出层组件配合使用。

### 引入
通过以下方式来全局注册组件，更多注册方式请参考组件注册。

```js
import { createApp } from 'vue';
import { Area } from '@design-middle-center/fuse-design-mobile';

const app = createApp();
app.use(Area);
```

## 代码演示
### 基础用法
初始化省市区组件时，需要通过 `area-list` 属性传入省市区数据。

```html
<van-area title="标题" :area-list="areaList" />
```

### areaList 格式
`areaList` 为对象结构，包含 `province_list`、`city_list`、`county_list` 三个 `key`。

每项以地区码作为 `key`，省市区名字作为 `value`。地区码为 `6` 位数字，前两位代表省份，中间两位代表城市，后两位代表区县，以 `0` 补足 `6` 位。比如北京的地区码为 `11`，以 `0` 补足 `6` 位，为 `110000`。

示例数据如下：

```js
const areaList = {
  province_list: {
    110000: '北京市',
    120000: '天津市',
  },
  city_list: {
    110100: '北京市',
    120100: '天津市',
  },
  county_list: {
    110101: '东城区',
    110102: '西城区',
    // ....
  },
};
```

### 中国省市区数据
FuseDM 提供了一份中国省市区数据，你可以安装 @design-middle-center/fuse-design-mobile/dataArea.js npm 包来引入：

```js
import { areaList } from '@design-middle-center/fuse-design-mobile/dataArea.js';

export default {
  setup() {
    return { areaList };
  },
};
```

### 控制选中项
通过 `v-model` 绑定当前选中的地区码。

```html
<van-area v-model="value" title="标题" :area-list="areaList" />
```

```js
import { ref } from 'vue';

export default {
  setup() {
    const value = ref('330302');
    return { value };
  },
};
```

### 配置显示列
可以通过 `columns-num` 属性配置省市区显示的列数，默认情况下会显示省市区，当你设置为 `2`，则只会显示省市选择。

```html
<van-area title="标题" :area-list="areaList" :columns-num="2" />
```

### 配置列占位提示文字
可以通过 `columns-placeholder` 属性配置每一列的占位提示文字。

```html
<van-area
  title="标题"
  :area-list="areaList"
  :columns-placeholder="['省份', '城市', '区县']"
/>
```

## API
### Props

| 参数 | 说明	| 类型 | 默认值 |
| --- | --- | --- | --- |
| v-model	| 当前选中项对应的地区码 | `string`	| - |
| title	| 顶部栏标题 | string	| - |
| confirm-button-text	| 确认按钮文字 | `string`	| `确认` |
| cancel-button-text | 取消按钮文字	| `string` | `取消` |
| area-list	| 省市区数据，格式见下方 | `object`	| - |
| columns-placeholder	| 列占位提示文字 | `string[]`	| `[]` |
| loading	| 是否显示加载状态 | `boolean` | `false` |
| readonly| 是否为只读状态，只读状态下无法切换选项 | `boolean` | `false` |
| option-height	| 选项高度，支持 `px` `vw` `vh` `rem` 单位，默认 `px` |	`number \| string`	| `44` |
| columns-num	| 显示列数，3-省市区，2-省市，1-省 | `number \| string` | `3` |
| visible-option-num | 可见的选项个数	| `number \| string`	| `6` |
| swipe-duration | 快速滑动时惯性滚动的时长，单位 `ms` | `number \| string` | `1000` |

### Events

| 事件名 | 说明	| 回调参数 |
| --- | --- | --- |
| confirm	| 点击完成按钮时触发 | `{ selectedValues, selectedOptions, selectedIndexes }` |
| cancel | 点击取消按钮时触发	| `{ selectedValues, selectedOptions, selectedIndexes }` |
| change | 选项改变时触发 |	`{ selectedValues, selectedOptions, selectedIndexes, columnIndex }` |

### Slots

| 名称 | 说明	| 参数 |
| --- | --- | --- |
| toolbar	| 自定义整个顶部栏的内容 | - |
| title	| 自定义标题内容 | - |
| confirm	| 自定义确认按钮内容 | - |
| cancel | 自定义取消按钮内容	| - |
| columns-top	| 自定义选项上方内容 | - |
| columns-bottom | 自定义选项下方内容	| - |

### 方法
通过 ref 可以获取到 Area 实例并调用实例方法，详见组件实例方法。

| 方法名 | 说明	| 参数 | 返回值 |
| --- | --- | --- | --- |
| confirm	| 停止惯性滚动并触发 `confirm` 事件 | - |	- |
| getSelectedOptions | 获取当前选中的选项 | -	| `PickerOption[]` |

### 类型定义
组件导出以下类型定义：

```ts
import type { AreaProps, AreaList, AreaInstance } from '@design-middle-center/fuse-design-mobile';
```

`AreaInstance` 是组件实例的类型，用法如下：

```ts
import { ref } from 'vue';
import type { AreaInstance } from '@design-middle-center/fuse-design-mobile';

const areaRef = ref<AreaInstance>();

areaRef.value?.confirm();
```