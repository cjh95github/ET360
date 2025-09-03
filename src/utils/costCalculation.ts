/**
 * 组件复用成本计算工具
 * 基于软件工程最佳实践和行业标准
 */

// 基础时间成本配置（单位：小时）
export interface TimeCostConfig {
  // 开发相关
  development: {
    initialComponent: number;      // 首次开发组件时间
    reuseComponent: number;        // 复用组件时间
    adaptation: number;            // 组件适配时间
    integration: number;           // 集成测试时间
  };
  // 设计相关
  design: {
    initialDesign: number;         // 首次设计时间
    designReview: number;          // 设计评审时间
    designSystem: number;          // 设计系统维护时间
  };
  // 测试相关
  testing: {
    unitTest: number;              // 单元测试时间
    integrationTest: number;       // 集成测试时间
    regressionTest: number;        // 回归测试时间
    e2eTest: number;               // 端到端测试时间
  };
  // 维护相关
  maintenance: {
    bugFix: number;                // Bug修复时间
    documentation: number;         // 文档维护时间
    refactoring: number;           // 重构时间
  };
}

// 默认配置（基于行业平均值）
export const DEFAULT_TIME_COST: TimeCostConfig = {
  development: {
    initialComponent: 8,           // 首次开发：8小时
    reuseComponent: 1,             // 复用：1小时
    adaptation: 2,                 // 适配：2小时
    integration: 1,                // 集成：1小时
  },
  design: {
    initialDesign: 4,              // 首次设计：4小时
    designReview: 1,               // 设计评审：1小时
    designSystem: 0.5,             // 设计系统维护：0.5小时
  },
  testing: {
    unitTest: 2,                   // 单元测试：2小时
    integrationTest: 1.5,          // 集成测试：1.5小时
    regressionTest: 1,             // 回归测试：1小时
    e2eTest: 2,                    // 端到端测试：2小时
  },
  maintenance: {
    bugFix: 1,                     // Bug修复：1小时
    documentation: 0.5,            // 文档维护：0.5小时
    refactoring: 2,                // 重构：2小时
  }
};

// 复杂度系数
export interface ComplexityFactors {
  simple: number;      // 简单组件（如Button、Input）
  medium: number;      // 中等复杂度（如Form、Table）
  complex: number;     // 复杂组件（如Chart、Editor）
}

export const COMPLEXITY_FACTORS: ComplexityFactors = {
  simple: 1.0,
  medium: 1.5,
  complex: 2.0
};

// 团队效率系数
export interface TeamEfficiency {
  junior: number;      // 初级开发者
  middle: number;      // 中级开发者
  senior: number;      // 高级开发者
}

export const TEAM_EFFICIENCY: TeamEfficiency = {
  junior: 1.5,         // 初级开发者需要更多时间
  middle: 1.0,         // 中级开发者基准
  senior: 0.7          // 高级开发者效率更高
};

/**
 * 计算开发成本减少
 * @param reuseCount 复用次数
 * @param complexity 组件复杂度
 * @param teamLevel 团队水平
 * @param config 时间成本配置
 */
export function calculateDevelopmentCostReduction(
  reuseCount: number,
  complexity: keyof ComplexityFactors = 'medium',
  teamLevel: keyof TeamEfficiency = 'middle',
  config: TimeCostConfig = DEFAULT_TIME_COST
): number {
  const complexityFactor = COMPLEXITY_FACTORS[complexity];
  const efficiencyFactor = TEAM_EFFICIENCY[teamLevel];
  
  // 首次开发成本
  const initialCost = config.development.initialComponent * complexityFactor * efficiencyFactor;
  
  // 复用成本（包括适配和集成）
  const reuseCost = (config.development.reuseComponent + 
                    config.development.adaptation + 
                    config.development.integration) * complexityFactor * efficiencyFactor;
  
  // 如果没有复用，每次都需要重新开发
  const totalCostWithoutReuse = initialCost * reuseCount;
  
  // 有复用的情况：首次开发 + (复用次数-1) * 复用成本
  const totalCostWithReuse = initialCost + (reuseCount - 1) * reuseCost;
  
  // 成本减少 = 无复用成本 - 有复用成本
  return Math.max(0, totalCostWithoutReuse - totalCostWithReuse);
}

/**
 * 计算设计成本减少
 * @param reuseCount 复用次数
 * @param complexity 组件复杂度
 * @param teamLevel 团队水平
 * @param config 时间成本配置
 */
export function calculateDesignCostReduction(
  reuseCount: number,
  complexity: keyof ComplexityFactors = 'medium',
  teamLevel: keyof TeamEfficiency = 'middle',
  config: TimeCostConfig = DEFAULT_TIME_COST
): number {
  const complexityFactor = COMPLEXITY_FACTORS[complexity];
  const efficiencyFactor = TEAM_EFFICIENCY[teamLevel];
  
  // 首次设计成本
  const initialDesignCost = config.design.initialDesign * complexityFactor * efficiencyFactor;
  
  // 设计系统维护成本（每次复用都需要）
  const maintenanceCost = config.design.designSystem * complexityFactor * efficiencyFactor;
  
  // 设计评审成本（复用时的简化评审）
  const reviewCost = config.design.designReview * 0.3 * complexityFactor * efficiencyFactor;
  
  // 如果没有复用，每次都需要重新设计
  const totalCostWithoutReuse = initialDesignCost * reuseCount;
  
  // 有复用的情况：首次设计 + (复用次数-1) * (维护成本 + 评审成本)
  const totalCostWithReuse = initialDesignCost + (reuseCount - 1) * (maintenanceCost + reviewCost);
  
  return Math.max(0, totalCostWithoutReuse - totalCostWithReuse);
}

/**
 * 计算测试成本减少
 * @param reuseCount 复用次数
 * @param complexity 组件复杂度
 * @param teamLevel 团队水平
 * @param config 时间成本配置
 */
export function calculateTestingCostReduction(
  reuseCount: number,
  complexity: keyof ComplexityFactors = 'medium',
  teamLevel: keyof TeamEfficiency = 'middle',
  config: TimeCostConfig = DEFAULT_TIME_COST
): number {
  const complexityFactor = COMPLEXITY_FACTORS[complexity];
  const efficiencyFactor = TEAM_EFFICIENCY[teamLevel];
  
  // 首次测试成本
  const initialTestCost = (
    config.testing.unitTest +
    config.testing.integrationTest +
    config.testing.e2eTest
  ) * complexityFactor * efficiencyFactor;
  
  // 复用时的测试成本（主要是回归测试）
  const reuseTestCost = (
    config.testing.regressionTest +
    config.testing.integrationTest * 0.5  // 集成测试时间减半
  ) * complexityFactor * efficiencyFactor;
  
  // 如果没有复用，每次都需要完整测试
  const totalCostWithoutReuse = initialTestCost * reuseCount;
  
  // 有复用的情况：首次测试 + (复用次数-1) * 复用测试成本
  const totalCostWithReuse = initialTestCost + (reuseCount - 1) * reuseTestCost;
  
  return Math.max(0, totalCostWithoutReuse - totalCostWithReuse);
}

/**
 * 计算维护成本减少
 * @param reuseCount 复用次数
 * @param complexity 组件复杂度
 * @param teamLevel 团队水平
 * @param config 时间成本配置
 */
export function calculateMaintenanceCostReduction(
  reuseCount: number,
  complexity: keyof ComplexityFactors = 'medium',
  teamLevel: keyof TeamEfficiency = 'middle',
  config: TimeCostConfig = DEFAULT_TIME_COST
): number {
  const complexityFactor = COMPLEXITY_FACTORS[complexity];
  const efficiencyFactor = TEAM_EFFICIENCY[teamLevel];
  
  // 单次维护成本
  const maintenanceCost = (
    config.maintenance.bugFix +
    config.maintenance.documentation +
    config.maintenance.refactoring * 0.3  // 重构成本按比例计算
  ) * complexityFactor * efficiencyFactor;
  
  // 复用带来的维护成本减少（集中维护 vs 分散维护）
  const costReductionPerReuse = maintenanceCost * 0.6; // 复用减少60%的维护成本
  
  return Math.max(0, (reuseCount - 1) * costReductionPerReuse);
}

/**
 * 综合成本计算
 * @param reuseCount 复用次数
 * @param complexity 组件复杂度
 * @param teamLevel 团队水平
 * @param config 时间成本配置
 */
export function calculateTotalCostReduction(
  reuseCount: number,
  complexity: keyof ComplexityFactors = 'medium',
  teamLevel: keyof TeamEfficiency = 'middle',
  config: TimeCostConfig = DEFAULT_TIME_COST
) {
  return {
    development: calculateDevelopmentCostReduction(reuseCount, complexity, teamLevel, config),
    design: calculateDesignCostReduction(reuseCount, complexity, teamLevel, config),
    testing: calculateTestingCostReduction(reuseCount, complexity, teamLevel, config),
    maintenance: calculateMaintenanceCostReduction(reuseCount, complexity, teamLevel, config),
    total: 0 // 将在下面计算
  };
}

/**
 * 根据组件类型自动判断复杂度
 * @param componentName 组件名称
 */
export function getComplexityByComponentName(componentName: string): keyof ComplexityFactors {
  const simpleComponents = ['button', 'input', 'icon', 'badge', 'tag', 'divider', 'space'];
  const complexComponents = ['chart', 'editor', 'calendar', 'tree', 'table', 'form', 'upload', 'datepicker'];
  
  const name = componentName.toLowerCase();
  
  if (simpleComponents.some(comp => name.includes(comp))) {
    return 'simple';
  } else if (complexComponents.some(comp => name.includes(comp))) {
    return 'complex';
  } else {
    return 'medium';
  }
}

/**
 * 批量计算多个组件的成本减少
 * @param components 组件数据数组
 * @param teamLevel 团队水平
 * @param config 时间成本配置
 */
export function calculateBatchCostReduction(
  components: Array<{ name: string; reuseCount: number; complexity?: keyof ComplexityFactors }>,
  teamLevel: keyof TeamEfficiency = 'middle',
  config: TimeCostConfig = DEFAULT_TIME_COST
) {
  return components.map(component => {
    const complexity = component.complexity || getComplexityByComponentName(component.name);
    const costs = calculateTotalCostReduction(component.reuseCount, complexity, teamLevel, config);
    
    return {
      name: component.name,
      reuseCount: component.reuseCount,
      complexity,
      ...costs,
      total: costs.development + costs.design + costs.testing + costs.maintenance
    };
  });
}
