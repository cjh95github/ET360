# Menu导航菜单
Menu导航菜单用于为页面和功能提供导航。导航菜单一般分为顶部导航和侧边导航，顶部导航提供全局性类目和功能，侧边导航通过多级结构收纳和排列网站架构。更多布局和导航使用可参考通用布局 。

开发者需注意，Menu元素为`ul`，仅支持`li`以及`script-supporting`子元素，子节点元素应在`Menu.Item`内使用。Menu需计算节点结构，其子元素仅支持`Menu.*`及相关HOC组件，且必须为SubMenu设置唯一key。
## 代码演示
1. **顶部导航**：水平的顶部导航菜单，示例代码如下：

::: raw
<TopMenu />
:::

<<< ./examples/menu/topMenu.vue

2. **内嵌菜单**：垂直菜单，子菜单内嵌在菜单区域。

::: raw
<InlineMenu />
:::

<<< ./examples/menu/inlineMenu.vue

3. **缩起内嵌菜单**：内嵌菜单可缩起/展开，可在Layout里查看侧边布局结合的完整示例。

::: raw
<InlineMenu1 />
:::

<<< ./examples/menu/inlineMenu1.vue

4. **只展开当前父级菜单**：点击菜单，收起其他展开的所有菜单，保持菜单聚焦简洁。

::: raw
<ExpandParentMenu />
:::

<<< ./examples/menu/expandParentMenu.vue

5. **垂直菜单**：子菜单以弹出形式展示。

::: raw
<VerticalMenu />
:::

<<< ./examples/menu/verticalMenu.vue

6. **主题**：内建`light`和`dark`两套主题，默认`light`。

::: raw
<ThemeMenu />
:::

<<< ./examples/menu/themeMenu.vue

7. **子菜单主题**：可通过`theme`属性设置SubMenu主题，实现不同目录树下不同主题色。以下示例默认根目录深色，子目录浅色。

::: raw
<SubThemeMenu />
:::

<<< ./examples/menu/subThemeMenu.vue

8. **切换菜单类型**：展示动态切换模式。

::: raw
<ToggleMenu />
:::

<<< ./examples/menu/toggleMenu.vue

## API
### Menu
|参数|说明|类型|默认值|
|---|---|---|---|
|forceSubMenuRender|在子菜单展示之前就渲染进DOM|boolean|false|
|inlineCollapsed|inline时菜单是否收起状态|boolean|-|
|inlineIndent|inline模式的菜单缩进宽度|number|24|
|items|菜单内容|ItemType[]|-|
|mode|菜单类型，现在支持垂直、水平、和内嵌模式三种| `vertical` &#124; `horizontal` &#124; `inline`|`vertical`|
|multiple|是否允许多选|boolean|false|
|openKeys(v-model)|当前展开的SubMenu菜单项key数组|(string &#124; number)[]|-|
|overflowedIndicator|用于自定义Menu水平空间不足时的省略收缩的图标|slot|`<EllipsisOutlined />`|
|selectable|是否允许选中|boolean|true|
|selectedKeys(v-model)|当前选中的菜单项key数组|(string &#124; number)[]|-|
|subMenuCloseDelay|用户鼠标离开子菜单后关闭延时，单位：秒|number|0.1|
|subMenuOpenDelay|用户鼠标进入子菜单后开启延时，单位：秒|number|0|
|theme|主题颜色| `light` &#124; `dark`|`light`|
|triggerSubMenuAction|修改Menu子菜单的触发方式| `click` &#124; `hover`|`hover`|
### Menu事件
|事件名称|说明|回调参数|
|---|---|---|
|click|点击MenuItem调用此函数|function({ item, key, keyPath })|
|deselect|取消选中时调用，仅在multiple生效|function({ item, key, selectedKeys })|
|openChange|SubMenu展开/关闭的回调|function(openKeys: (string &#124; number)[])|
|select|被选中时调用|function({ item, key, selectedKeys })|
### Menu.Item
|参数|说明|类型|默认值|版本|
|---|---|---|---|---|
|disabled|是否禁用|boolean|false|-|
|icon|菜单图标|slot|-|2.8.0|
|key|item的唯一标志|string &#124; number|-|-|
|title|设置收缩时展示的悬浮标题|string &#124; slot|-|-|
### ItemType
```typescript
type ItemType = MenuItemType | SubMenuType | MenuItemGroupType | MenuDividerType;
```
### MenuItemType
|参数|说明|类型|默认值|版本|
|---|---|---|---|---|
|danger|展示错误状态样式|boolean|false|-|
|disabled|是否禁用|boolean|false|-|
|icon|菜单图标|VueNode&#124;(item: MenuItemType)=>VueNode|-|-|
|key|item的唯一标志|string &#124; number|-|-|
|label|菜单项标题|VueNode|-|-|
|title|设置收缩时展示的悬浮标题|string|-|-|
### SubMenuType
|参数|说明|类型|默认值|版本|
|---|---|---|---|---|
|children|子菜单的菜单项|ItemType[]|-|-|
|disabled|是否禁用|boolean|false|-|
|icon|菜单图标|VueNode&#124;(item: SubMenuType)=>VueNode|-|-|
|key|唯一标志|string &#124; number|-|-|
|label|菜单项标题|VueNode|-|-|
|popupClassName|子菜单样式，`mode="inline"`时无效|string|-|-|
|popupOffset|子菜单偏移量，`mode="inline"`时无效|[number, number]|-|-|
|onTitleClick|点击子菜单标题|function({ key, domEvent })|-|-|
|theme|设置子菜单的主题，默认从Menu上继承| `light` &#124; `dark`|-|-|
### MenuItemGroupType
定义类型为`group`时，会作为分组处理：
```typescript
const groupItem = {
  type: 'group', // Must have
  label: 'My Group',
  children: [],
};
```
|参数|说明|类型|默认值|版本|
|---|---|---|---|---|
|children|分组的菜单项|MenuItemType[]|-|-|
|label|分组标题|VueNode|-|-|
### MenuDividerType
菜单项分割线，只用在弹出菜单内，需要定义类型为`divider`：
```typescript
const dividerItem = {
  type: 'divider', // Must have
};
```
|参数|说明|类型|默认值|版本|
|---|---|---|---|---|
|dashed|是否虚线|boolean|false|-|
### Menu.SubMenu
|参数|说明|类型|默认值|版本|
|---|---|---|---|---|
|disabled|是否禁用|boolean|false|-|
|expandIcon|自定义Menu展开收起图标|slot|箭头图标|-|
|icon|菜单图标|slot|-|2.8.0|
|key|唯一标志, 必填|string &#124; number|-|-|
|popupClassName|子菜单样式|string|-|1.5.0|
|popupOffset|子菜单偏移量，`mode="inline"`时无效|[number, number]|-|-|
|title|子菜单项值|string&#124;slot|-|-|
`Menu.SubMenu`的子元素必须是`MenuItem`或者`SubMenu`，且`SubMenu`必须传递`key`，否则该`SubMenu`下子元素将提前渲染，部分场景无法有效高亮。
#### SubMenu事件
|事件名称|说明|回调参数|
|---|---|---|
|titleClick|点击子菜单标题|({ key, domEvent })|
### Menu.ItemGroup
|参数|说明|类型|默认值|
|---|---|---|---|
|title|分组标题|string&#124;slot|-|
`Menu.ItemGroup`的子元素必须是`MenuItem`。
### Menu.Divider
菜单项分割线，只用在弹出菜单内。
|参数|说明|类型|默认值|版本|
|---|---|---|---|---|
|dashed|是否虚线|boolean|false|3.0|
## FAQ
### 为何Menu的子元素会渲染两次？
Menu通过二次渲染收集嵌套结构信息以支持HOC的结构。合并成一个推导结构会使得逻辑变得十分复杂，欢迎PR以协助改进该设计。 


<script setup>
import TopMenu from './examples/menu/topMenu.vue'
import InlineMenu from './examples/menu/inlineMenu.vue'
import InlineMenu1 from './examples/menu/inlineMenu1.vue'
import ExpandParentMenu from './examples/menu/expandParentMenu.vue'
import VerticalMenu from './examples/menu/verticalMenu.vue'
import ThemeMenu from './examples/menu/themeMenu.vue'
import SubThemeMenu from './examples/menu/subThemeMenu.vue'
import ToggleMenu from './examples/menu/toggleMenu.vue'
</script>