# Form 表单

高性能表单控件，自带数据域管理。包含数据录入、校验以及对应样式。

## 何时使用

- 用于创建一个实体或收集信息。
- 需要对输入的数据类型进行校验时。

## 表单

我们为 `form` 提供了以下三种排列方式：

- 水平排列：标签和表单控件水平排列；（默认）
- 垂直排列：标签和表单控件上下垂直排列；
- 行内排列：表单项水平行内排列。

## 表单域

表单一定会包含表单域，表单域可以是输入控件，标准表单域，标签，下拉菜单，文本域等。

## 代码演示

### 基本使用

基本的表单数据域控制展示，包含布局、初始化、验证、提交。

::: raw
<BaseForm />
:::

<<< ./examples/form/baseForm.vue

### 固定 Label 宽度

通过 labelCol.style 设置固定宽度

::: raw
<LabelForm />
:::

<<< ./examples/form/labelForm.vue

### 内联登录栏

水平登录栏，常用在顶部导航栏中。

::: raw
<InlineForm />
:::

<<< ./examples/form/inlineForm.vue

### 表单禁用

设置表单组件禁用，仅对 antd 组件有效。

::: raw
<DisabledForm />
:::

<<< ./examples/form/disableForm.vue

### 登录框

普通的登录框，可以容纳更多的元素。

::: raw
<LoginForm />
:::

<<<./examples/form/loginForm.vue

## 表单验证

Form 组件提供了表单验证的功能，只需要通过 `rules` 属性传入约定的验证规则，并将 `FormItem` 的 `name` 属性设置为需校验的字段名即可。校验规则参见 [async-validator](https://github.com/yiminghe/async-validator)

::: raw
<ValidatorForm />
:::

<<<./examples/form/validatorForm.vue

## 动态增减表单项

动态增加、减少表单项。

::: raw
<DinamicForm />
:::

<<< ./examples/form/dinamicForm.vue

<script setup>
import BaseForm from './examples/form/baseForm.vue'
import LabelForm from './examples/form/labelForm.vue'
import LoginForm from './examples/form/loginForm.vue'
import DisabledForm from './examples/form/disableForm.vue'
import DinamicForm from './examples/form/dinamicForm.vue'
import ValidatorForm from './examples/form/validatorForm.vue'
import InlineForm from './examples/form/inlineForm.vue'
</script>