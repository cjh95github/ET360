# 空状态

## 概述

指当前场景没有对应的数据内容，呈现出的展示占位图。

## 何时使用

1、文字型：页面中的控件没有内容时使用，例如下拉搜索、手风琴、折叠面板、穿梭框、下拉菜单等。

2、自定义图标+文字型：页面中有其他内容，且某一个组件或模块没有数据时使用，例如空表单、空数据图等。

3、自定义插图+文字型：页面中没有内容时使用，例如页面无数据、网络连接失败、无权限、404、405等。

4、自定义图标/插图+按钮型：帮助用户摆脱空状态，提供出口或其他功能链接。

## 组件构成

1、自定义图标/自定义插图（可选） ：符合当前场景的图片或图标。

2、文字（可选） ：对当前状态的一个简单说明介绍，也可用于指导用户行为。

3、按钮/文字链（可选） ：对改变当前状态的的一个引导性操作。

<img src="/assets/components/empty/1.png" />

## 组件类型

<div style="display: table;">
  <div style="display: table-row;background-color: #F5F5F5;height: 60px;line-height: 60px;">
    <div style="display: table-cell;padding-left: 20px;">类型</div>
    <div style="display: table-cell;padding-left: 20px;">说明</div>
  </div>
  <div style="display: table-row;height: 60px;line-height: 60px;">
    <div style="display: table-cell;padding-left: 20px;">1.文字型</div>
    <div style="display: table-cell;color: #666666;padding-left: 20px;">纯文字的提示，对用户干扰较小，但不容易引起用户的注意</div>
  </div>
  <div style="display: table-row;height: 60px;line-height: 60px;">
    <div style="display: table-cell;padding-left: 20px;">2.自定义插图+文字型</div>
    <div style="display: table-cell;color: #666666;padding-left: 20px;">符合当前场景的插图加文字的说明，有较强的情感化表达，吸引用户注意，利于提升产品形象，但是对用户干扰较大。</div>
  </div>
  <div style="display: table-row;height: 60px;line-height: 60px;">
    <div style="display: table-cell;padding-left: 20px;">3.自定义图标+文字型</div>
    <div style="display: table-cell;color: #666666;padding-left: 20px;">符合当前场景的图标加文字的说明，容易被理解，便于用户发现；但是与其他产品差异小，缺少情感化的表达。</div>
  </div>
  <div style="display: table-row;height: 60px;line-height: 60px;">
    <div style="display: table-cell;padding-left: 20px;">4.自定义插图/自定义 图标+按钮型</div>
    <div style="display: table-cell;color: #666666;padding-left: 20px;">符合当前场景的图标加文字的说明，容易被理解，便于用户发现；但是与其他产品差异小，缺少情感化的表达。</div>
  </div>
</div>

<img src="/assets/components/empty/2.png" />

## 布局

图标/插图与文字多采用上下布局。

<img src="/assets/components/empty/3.png" />

## 文案指南

1、当有图标或插图等有情感温度的信息时，空状态会感觉更好。

2、帮助用户摆脱空状态，进入可以操作的地方，建议突出显示用户可以采取的行动。

3、文字说明建议采用指导的语气而不是责怪和告知。

4、建议非视觉信息清楚明了，插图和图标只是辅助作用。
