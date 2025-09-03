/**
 * 成本计算工具使用示例
 * 展示如何在实际项目中使用成本计算算法
 */

import { 
  calculateTotalCostReduction, 
  calculateBatchCostReduction,
  getComplexityByComponentName,
  DEFAULT_TIME_COST,
  type TimeCostConfig 
} from './costCalculation';

// 示例1：单个组件成本计算
export function exampleSingleComponent() {
  console.log('=== 单个组件成本计算示例 ===');
  
  // Button 组件，复用 10 次
  const buttonReuseCount = 10;
  const buttonComplexity = getComplexityByComponentName('Button'); // 'simple'
  
  const buttonCosts = calculateTotalCostReduction(
    buttonReuseCount, 
    buttonComplexity, 
    'middle' // 中级团队
  );
  
  console.log('Button 组件成本分析：');
  console.log(`- 复用次数: ${buttonReuseCount}`);
  console.log(`- 复杂度: ${buttonComplexity}`);
  console.log(`- 开发成本减少: ${buttonCosts.development.toFixed(2)} 小时`);
  console.log(`- 设计成本减少: ${buttonCosts.design.toFixed(2)} 小时`);
  console.log(`- 测试成本减少: ${buttonCosts.testing.toFixed(2)} 小时`);
  console.log(`- 维护成本减少: ${buttonCosts.maintenance.toFixed(2)} 小时`);
  console.log(`- 总成本减少: ${(buttonCosts.development + buttonCosts.design + buttonCosts.testing + buttonCosts.maintenance).toFixed(2)} 小时`);
  
  return buttonCosts;
}

// 示例2：批量组件成本计算
export function exampleBatchComponents() {
  console.log('\n=== 批量组件成本计算示例 ===');
  
  const components = [
    { name: 'Button', reuseCount: 15 },
    { name: 'Input', reuseCount: 12 },
    { name: 'Form', reuseCount: 8 },
    { name: 'Table', reuseCount: 5 },
    { name: 'Chart', reuseCount: 3 },
    { name: 'DatePicker', reuseCount: 6 }
  ];
  
  const results = calculateBatchCostReduction(components, 'middle');
  
  console.log('组件成本分析汇总：');
  results.forEach(result => {
    console.log(`${result.name}:`);
    console.log(`  复用次数: ${result.reuseCount}, 复杂度: ${result.complexity}`);
    console.log(`  总成本减少: ${result.total.toFixed(2)} 小时`);
  });
  
  // 计算总计
  const totalSavings = results.reduce((sum, result) => sum + result.total, 0);
  console.log(`\n所有组件总成本减少: ${totalSavings.toFixed(2)} 小时`);
  
  return results;
}

// 示例3：不同团队水平的对比
export function exampleTeamLevelComparison() {
  console.log('\n=== 不同团队水平对比示例 ===');
  
  const component = { name: 'Form', reuseCount: 10 };
  const teamLevels = ['junior', 'middle', 'senior'] as const;
  
  teamLevels.forEach(level => {
    const costs = calculateTotalCostReduction(
      component.reuseCount, 
      'medium', 
      level
    );
    
    const total = costs.development + costs.design + costs.testing + costs.maintenance;
    console.log(`${level} 团队 - ${component.name} 组件:`);
    console.log(`  总成本减少: ${total.toFixed(2)} 小时`);
  });
}

// 示例4：自定义时间成本配置
export function exampleCustomConfig() {
  console.log('\n=== 自定义配置示例 ===');
  
  // 针对快速开发团队的自定义配置
  const fastTeamConfig: TimeCostConfig = {
    ...DEFAULT_TIME_COST,
    development: {
      ...DEFAULT_TIME_COST.development,
      initialComponent: 6,  // 减少首次开发时间
      reuseComponent: 0.5,  // 减少复用时间
    },
    design: {
      ...DEFAULT_TIME_COST.design,
      initialDesign: 3,     // 减少设计时间
    }
  };
  
  const costs = calculateTotalCostReduction(
    8, // 复用次数
    'medium', // 复杂度
    'senior', // 团队水平
    fastTeamConfig // 自定义配置
  );
  
  const total = costs.development + costs.design + costs.testing + costs.maintenance;
  console.log('快速团队配置下的成本减少:');
  console.log(`总成本减少: ${total.toFixed(2)} 小时`);
  
  return costs;
}

// 示例5：ROI 计算
export function calculateROI(components: Array<{ name: string; reuseCount: number }>) {
  console.log('\n=== ROI 计算示例 ===');
  
  const results = calculateBatchCostReduction(components, 'middle');
  const totalSavings = results.reduce((sum, result) => sum + result.total, 0);
  
  // 假设每小时成本为 500 元
  const hourlyRate = 500;
  const totalCostSavings = totalSavings * hourlyRate;
  
  // 假设组件库建设成本为 10000 元
  const libraryCost = 10000;
  const roi = ((totalCostSavings - libraryCost) / libraryCost) * 100;
  
  console.log(`总时间节省: ${totalSavings.toFixed(2)} 小时`);
  console.log(`总成本节省: ¥${totalCostSavings.toFixed(2)}`);
  console.log(`组件库建设成本: ¥${libraryCost}`);
  console.log(`ROI: ${roi.toFixed(2)}%`);
  
  return {
    timeSavings: totalSavings,
    costSavings: totalCostSavings,
    roi
  };
}

// 运行所有示例
export function runAllExamples() {
  exampleSingleComponent();
  exampleBatchComponents();
  exampleTeamLevelComparison();
  exampleCustomConfig();
  
  const components = [
    { name: 'Button', reuseCount: 15 },
    { name: 'Input', reuseCount: 12 },
    { name: 'Form', reuseCount: 8 },
    { name: 'Table', reuseCount: 5 },
    { name: 'Chart', reuseCount: 3 }
  ];
  
  calculateROI(components);
}
