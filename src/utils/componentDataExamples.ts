/**
 * 组件数据示例
 * 展示 componentDetails 的各种数据结构和用法
 */

import type { ComponentDetail, ComponentStats } from '@/types/componentData';

// 示例1：基础组件数据（最小结构）
export const basicComponentData: ComponentDetail[] = [
  {
    name: 'Button',
    reuseCount: 15
  },
  {
    name: 'Input',
    reuseCount: 12
  },
  {
    name: 'Form',
    reuseCount: 8
  }
];

// 示例2：完整组件数据（包含所有字段）
export const fullComponentData: ComponentDetail[] = [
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
    name: 'Input',
    reuseCount: 20,
    complexity: 'simple',
    description: '输入框组件',
    category: '基础组件',
    lastUpdated: '2024-01-10',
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
  },
  {
    name: 'Table',
    reuseCount: 8,
    complexity: 'complex',
    description: '数据表格组件',
    category: '复合组件',
    lastUpdated: '2024-01-05',
    size: 'large'
  },
  {
    name: 'Chart',
    reuseCount: 5,
    complexity: 'complex',
    description: '图表组件',
    category: '数据可视化',
    lastUpdated: '2024-01-03',
    size: 'large'
  },
  {
    name: 'Modal',
    reuseCount: 10,
    complexity: 'medium',
    description: '模态框组件',
    category: '交互组件',
    lastUpdated: '2024-01-12',
    size: 'medium'
  },
  {
    name: 'DatePicker',
    reuseCount: 6,
    complexity: 'medium',
    description: '日期选择器',
    category: '交互组件',
    lastUpdated: '2024-01-07',
    size: 'medium'
  },
  {
    name: 'Upload',
    reuseCount: 4,
    complexity: 'complex',
    description: '文件上传组件',
    category: '交互组件',
    lastUpdated: '2024-01-02',
    size: 'large'
  }
];

// 示例3：真实项目数据（基于实际使用情况）
export const realProjectData: ComponentDetail[] = [
  // 基础组件
  { name: 'Button', reuseCount: 45, category: '基础组件' },
  { name: 'Input', reuseCount: 38, category: '基础组件' },
  { name: 'Icon', reuseCount: 52, category: '基础组件' },
  { name: 'Badge', reuseCount: 15, category: '基础组件' },
  { name: 'Tag', reuseCount: 22, category: '基础组件' },
  { name: 'Divider', reuseCount: 18, category: '基础组件' },
  { name: 'Space', reuseCount: 28, category: '基础组件' },
  
  // 布局组件
  { name: 'Layout', reuseCount: 12, category: '布局组件' },
  { name: 'Flex', reuseCount: 25, category: '布局组件' },
  { name: 'Grid', reuseCount: 8, category: '布局组件' },
  
  // 表单组件
  { name: 'Form', reuseCount: 15, category: '表单组件' },
  { name: 'Select', reuseCount: 20, category: '表单组件' },
  { name: 'Checkbox', reuseCount: 16, category: '表单组件' },
  { name: 'Radio', reuseCount: 12, category: '表单组件' },
  { name: 'Switch', reuseCount: 14, category: '表单组件' },
  { name: 'Slider', reuseCount: 6, category: '表单组件' },
  { name: 'InputNumber', reuseCount: 10, category: '表单组件' },
  
  // 数据展示
  { name: 'Table', reuseCount: 8, category: '数据展示' },
  { name: 'List', reuseCount: 12, category: '数据展示' },
  { name: 'Card', reuseCount: 25, category: '数据展示' },
  { name: 'Tooltip', reuseCount: 30, category: '数据展示' },
  { name: 'Popover', reuseCount: 18, category: '数据展示' },
  
  // 交互组件
  { name: 'Modal', reuseCount: 12, category: '交互组件' },
  { name: 'Drawer', reuseCount: 8, category: '交互组件' },
  { name: 'Dropdown', reuseCount: 15, category: '交互组件' },
  { name: 'DatePicker', reuseCount: 10, category: '交互组件' },
  { name: 'TimePicker', reuseCount: 6, category: '交互组件' },
  
  // 数据可视化
  { name: 'Chart', reuseCount: 5, category: '数据可视化' },
  { name: 'Progress', reuseCount: 12, category: '数据可视化' },
  { name: 'Statistic', reuseCount: 8, category: '数据可视化' },
  
  // 其他
  { name: 'Upload', reuseCount: 4, category: '其他' },
  { name: 'ConfigProvider', reuseCount: 3, category: '其他' },
  { name: 'ThemeConfig', reuseCount: 2, category: '其他' }
];

// 示例4：按复杂度分类的数据
export const complexityBasedData: ComponentDetail[] = [
  // 简单组件
  { name: 'Button', reuseCount: 30, complexity: 'simple' },
  { name: 'Input', reuseCount: 25, complexity: 'simple' },
  { name: 'Icon', reuseCount: 40, complexity: 'simple' },
  { name: 'Badge', reuseCount: 15, complexity: 'simple' },
  { name: 'Tag', reuseCount: 20, complexity: 'simple' },
  
  // 中等复杂度组件
  { name: 'Form', reuseCount: 12, complexity: 'medium' },
  { name: 'Select', reuseCount: 18, complexity: 'medium' },
  { name: 'Modal', reuseCount: 10, complexity: 'medium' },
  { name: 'Card', reuseCount: 22, complexity: 'medium' },
  { name: 'Table', reuseCount: 8, complexity: 'medium' },
  
  // 复杂组件
  { name: 'Chart', reuseCount: 5, complexity: 'complex' },
  { name: 'Editor', reuseCount: 3, complexity: 'complex' },
  { name: 'Calendar', reuseCount: 4, complexity: 'complex' },
  { name: 'Upload', reuseCount: 6, complexity: 'complex' },
  { name: 'Tree', reuseCount: 2, complexity: 'complex' }
];

// 示例5：从API获取的数据格式
export const apiResponseData = {
  success: true,
  data: {
    components: [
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
      },
      {
        id: 'comp_002',
        name: 'Form',
        reuseCount: 12,
        complexity: 'medium',
        description: '表单组件',
        category: '复合组件',
        createdAt: '2024-01-02T00:00:00Z',
        updatedAt: '2024-01-08T14:20:00Z',
        size: 'medium',
        tags: ['表单', '验证', '复合']
      }
    ],
    total: 2,
    page: 1,
    pageSize: 10
  }
};

// 示例6：统计数据
export const componentStats: ComponentStats = {
  totalComponents: 35,
  totalReuseCount: 450,
  averageReuseCount: 12.86,
  mostUsedComponent: {
    name: 'Icon',
    reuseCount: 52,
    category: '基础组件'
  },
  categoryStats: {
    '基础组件': 7,
    '布局组件': 3,
    '表单组件': 7,
    '数据展示': 5,
    '交互组件': 5,
    '数据可视化': 3,
    '其他': 3
  }
};

// 工具函数：从API数据转换为组件数据
export function transformApiDataToComponentData(apiData: any[]): ComponentDetail[] {
  return apiData.map(item => ({
    name: item.name,
    reuseCount: item.reuseCount,
    complexity: item.complexity,
    description: item.description,
    category: item.category,
    lastUpdated: item.updatedAt,
    size: item.size
  }));
}

// 工具函数：按分类分组组件数据
export function groupComponentsByCategory(components: ComponentDetail[]): Record<string, ComponentDetail[]> {
  return components.reduce((groups, component) => {
    const category = component.category || '未分类';
    if (!groups[category]) {
      groups[category] = [];
    }
    groups[category].push(component);
    return groups;
  }, {} as Record<string, ComponentDetail[]>);
}

// 工具函数：计算组件统计信息
export function calculateComponentStats(components: ComponentDetail[]): ComponentStats {
  const totalComponents = components.length;
  const totalReuseCount = components.reduce((sum, comp) => sum + comp.reuseCount, 0);
  const averageReuseCount = totalReuseCount / totalComponents;
  const mostUsedComponent = components.reduce((max, comp) => 
    comp.reuseCount > max.reuseCount ? comp : max
  );
  
  const categoryStats = components.reduce((stats, comp) => {
    const category = comp.category || '未分类';
    stats[category] = (stats[category] || 0) + 1;
    return stats;
  }, {} as Record<string, number>);
  
  return {
    totalComponents,
    totalReuseCount,
    averageReuseCount,
    mostUsedComponent,
    categoryStats
  };
}
