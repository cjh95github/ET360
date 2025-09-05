# useMeta Composable 使用说明

## 功能描述
`useMeta` 是一个用于动态管理页面 meta 信息的 Vue 3 composable，支持在页面级别自定义 meta 描述和标题，并在页面切换时自动恢复默认值。

## 使用方法

### 1. 在组件中导入
```typescript
import { useMeta } from '@/composables/useMeta'
```

### 2. 使用 composable
```typescript
const { setDescription, setTitle, resetDescription, resetTitle } = useMeta()

// 设置自定义描述
setDescription('这是页面特定的描述文案')

// 设置自定义标题
setTitle('页面特定标题 - Fuse.')

// 手动恢复默认值（通常不需要，组件卸载时会自动恢复）
resetDescription()
resetTitle()
```

## 特性

- **自动恢复**：组件卸载时自动恢复默认的 meta 描述和标题
- **类型安全**：完整的 TypeScript 支持
- **灵活使用**：支持单独设置描述或标题，也可以同时设置
- **默认值管理**：内置默认描述和标题，确保一致性

## 默认值

- **描述**：Fuse平台为前端研发人员提供工具与组件，加速产品开发，提升效能...
- **标题**：Fuse. - Design and Development Global Platform

## 示例

在业务组件页面中的应用：
```typescript
import { useMeta } from '@/composables/useMeta'

const { setDescription, setTitle } = useMeta()

// 在组件初始化时设置页面特定的 meta 信息
setDescription('业务组件配置问卷页面 - 通过智能问卷收集业务需求...')
setTitle('业务组件配置问卷 - Fuse.')
```

## 注意事项

1. 确保在组件的 `setup` 函数中调用 `useMeta()`
2. 组件卸载时会自动恢复默认值，无需手动调用恢复方法
3. 如果需要在组件内部动态修改 meta 信息，可以多次调用设置方法
