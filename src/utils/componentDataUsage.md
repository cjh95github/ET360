# componentDetails 数据结构说明

## 基本数据结构

`componentDetails` 是一个 `ComponentDetail[]` 类型的数组，每个元素包含以下字段：

### 必需字段
```typescript
interface ComponentDetail {
  name: string;        // 组件名称
  reuseCount: number;  // 复用次数
}
```

### 可选字段
```typescript
interface ComponentDetail {
  complexity?: 'simple' | 'medium' | 'complex';  // 组件复杂度
  description?: string;                           // 组件描述
  category?: string;                              // 组件分类
  lastUpdated?: string;                           // 最后更新时间
  size?: 'small' | 'medium' | 'large';           // 组件大小
}
```

## 使用示例

### 1. 最简单的数据结构
```typescript
const componentDetails = [
  { name: 'Button', reuseCount: 15 },
  { name: 'Input', reuseCount: 12 },
  { name: 'Form', reuseCount: 8 }
];
```

### 2. 完整的数据结构
```typescript
const componentDetails = [
  {
    name: 'Button',
    reuseCount: 25,
    complexity: 'simple',
    description: '基础按钮组件',
    category: '基础组件',
    lastUpdated: '2024-01-15',
    size: 'small'
  },
  {
    name: 'Form',
    reuseCount: 12,
    complexity: 'medium',
    description: '表单组件',
    category: '复合组件',
    lastUpdated: '2024-01-08',
    size: 'medium'
  }
];
```

### 3. 从API获取的数据
```typescript
// API返回的数据格式
const apiData = [
  {
    id: 'comp_001',
    name: 'Button',
    reuseCount: 25,
    complexity: 'simple',
    description: '基础按钮组件',
    category: '基础组件',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-15T10:30:00Z',
    size: 'small',
    tags: ['基础', '交互', '按钮']
  }
];

// 转换为组件数据格式
const componentDetails = apiData.map(item => ({
  name: item.name,
  reuseCount: item.reuseCount,
  complexity: item.complexity,
  description: item.description,
  category: item.category,
  lastUpdated: item.updatedAt,
  size: item.size
}));
```

## 在组件中使用

### 基础使用
```vue
<template>
  <partOverview 
    :totalLibUsages="30"
    :componentDetails="componentDetails"
    teamLevel="middle"
  />
</template>

<script setup>
import { ref } from 'vue'

const componentDetails = ref([
  { name: 'Button', reuseCount: 15 },
  { name: 'Input', reuseCount: 12 },
  { name: 'Form', reuseCount: 8 }
])
</script>
```

### 从API获取数据
```vue
<template>
  <partOverview 
    :totalLibUsages="totalUsages"
    :componentDetails="componentDetails"
    teamLevel="middle"
  />
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { transformApiDataToComponentData } from '@/utils/componentDataExamples'

const componentDetails = ref([])
const totalUsages = ref(0)

onMounted(async () => {
  try {
    const response = await fetch('/api/components')
    const data = await response.json()
    
    // 转换API数据格式
    componentDetails.value = transformApiDataToComponentData(data.components)
    
    // 计算总复用次数
    totalUsages.value = componentDetails.value.reduce(
      (sum, comp) => sum + comp.reuseCount, 0
    )
  } catch (error) {
    console.error('获取组件数据失败:', error)
  }
})
</script>
```

## 数据字段说明

### name (必需)
- **类型**: `string`
- **说明**: 组件名称，用于自动识别复杂度
- **示例**: `'Button'`, `'Form'`, `'Chart'`

### reuseCount (必需)
- **类型**: `number`
- **说明**: 组件被复用的次数
- **示例**: `15`, `25`, `8`

### complexity (可选)
- **类型**: `'simple' | 'medium' | 'complex'`
- **说明**: 组件复杂度，不提供时会根据组件名称自动识别
- **自动识别规则**:
  - `simple`: Button, Input, Icon, Badge, Tag, Divider, Space
  - `complex`: Chart, Editor, Calendar, Tree, Table, Form, Upload, DatePicker
  - `medium`: 其他组件

### description (可选)
- **类型**: `string`
- **说明**: 组件描述信息
- **示例**: `'基础按钮组件'`, `'数据表格组件'`

### category (可选)
- **类型**: `string`
- **说明**: 组件分类
- **示例**: `'基础组件'`, `'复合组件'`, `'数据可视化'`

### lastUpdated (可选)
- **类型**: `string`
- **说明**: 最后更新时间
- **示例**: `'2024-01-15'`, `'2024-01-15T10:30:00Z'`

### size (可选)
- **类型**: `'small' | 'medium' | 'large'`
- **说明**: 组件大小，用于更精确的成本计算
- **示例**: `'small'`, `'medium'`, `'large'`

## 注意事项

1. **最小数据**: 只需要 `name` 和 `reuseCount` 两个字段即可使用
2. **自动识别**: 如果不提供 `complexity`，会根据组件名称自动识别
3. **数据验证**: 确保 `reuseCount` 是正数
4. **性能考虑**: 大量组件数据时，建议使用分页或虚拟滚动
5. **数据更新**: 建议定期更新 `reuseCount` 数据以获得准确的计算结果

## 工具函数

### 数据转换
```typescript
import { transformApiDataToComponentData } from '@/utils/componentDataExamples'

// 从API数据转换为组件数据
const componentData = transformApiDataToComponentData(apiResponse)
```

### 数据统计
```typescript
import { calculateComponentStats } from '@/utils/componentDataExamples'

// 计算组件统计信息
const stats = calculateComponentStats(componentDetails)
```

### 数据分组
```typescript
import { groupComponentsByCategory } from '@/utils/componentDataExamples'

// 按分类分组组件
const groupedComponents = groupComponentsByCategory(componentDetails)
```
