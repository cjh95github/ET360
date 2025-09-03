/**
 * 组件数据结构定义
 */

// 组件复杂度类型
export type ComponentComplexity = 'simple' | 'medium' | 'complex'

// 团队水平类型
export type TeamLevel = 'junior' | 'middle' | 'senior'

// 单个组件数据结构
export interface ComponentDetail {
  /** 组件名称 */
  name: string
  /** 复用次数 */
  totalLibUsages: number
  /** 组件复杂度（可选，不提供时会自动识别） */
  complexity?: ComponentComplexity
  /** 组件描述（可选） */
  description?: string
  /** 组件分类（可选） */
  category?: string
  /** 最后更新时间（可选） */
  lastUpdated?: string
  /** 组件大小（可选，用于更精确的计算） */
  size?: 'small' | 'medium' | 'large'
}

// 组件统计数据
export interface ComponentStats {
  /** 总组件数 */
  totalComponents: number
  /** 总复用次数 */
  totalReuseCount: number
  /** 平均复用次数 */
  averageReuseCount: number
  /** 最常用组件 */
  mostUsedComponent: ComponentDetail
  /** 组件分类统计 */
  categoryStats: Record<string, number>
}

// 成本计算结果
export interface CostReductionResult {
  /** 组件名称 */
  name: string
  /** 复用次数 */
  reuseCount: number
  /** 复杂度 */
  complexity: ComponentComplexity
  /** 开发成本减少 */
  development: number
  /** 设计成本减少 */
  design: number
  /** 测试成本减少 */
  testing: number
  /** 维护成本减少 */
  maintenance: number
  /** 总成本减少 */
  total: number
}

// 批量计算输入数据
export interface BatchCalculationInput {
  /** 组件详情数组 */
  components: ComponentDetail[]
  /** 团队水平 */
  teamLevel?: TeamLevel
  /** 自定义时间成本配置（可选） */
  customConfig?: any
}
