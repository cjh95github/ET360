import MyButton from './lib/components/Button/index.vue'
import BouncedArrows from './lib/components/BouncedArrows/index.vue'
const prefix = 'Fb'; // 定义前缀
const components = {
  MyButton,
  BouncedArrows
}

const install = (app) => {
  if (install.installed) return;
  install.installed = true;
  Object.keys(components).forEach(key => {
    app.component(key, components[key])
  })
  if (install.installed) return;
  install.installed = true;

  Object.keys(components).forEach(key => {
    // 获取原始组件配置
    const component = components[key];
    // 动态生成新的组件名：前缀 + 原始组件名（如 'FbMyButton'）
    const componentName = prefix + key;
    // 如果组件未定义 name，则使用文件名
    if (!component.name) {
      component.name = componentName;
    } else {
      // 如果已经定义了 name，则覆盖它（或者你也可以选择拼接）
      component.name = prefix + component.name;
    }
    // 全局注册修改后的组件
    app.component(componentName, component);
  });
}

// 导出单个组件
export {
  MyButton as FbButton,
  BouncedArrows as FbBouncedArrows
};
// 导出插件安装方式
export default {
  install,
  ...components
}