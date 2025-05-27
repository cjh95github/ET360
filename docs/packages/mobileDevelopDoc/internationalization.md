# 国际化

### 介绍
FuseDM 采用中文作为默认语言，同时支持多语言切换，请按照下方教程进行国际化设置。

## 使用方法
### 多语言切换
FuseDM 通过 Locale 组件实现多语言支持，使用 `Locale.use` 方法可以切换当前使用的语言。

```js
import { Locale } from '@design-middle-center/fuse-design-mobile';
// 引入英文语言包
import { enUS } from '@design-middle-center/fuse-design-mobile/lang/index';

Locale.use('en-US', enUS);
```

### 覆盖语言包
通过 `Locale.add` 方法可以实现文案的修改和扩展，示例如下：

```js
import { Locale } from '@design-middle-center/fuse-design-mobile';

const messages = {
  'zh-CN': {
    vanPicker: {
      confirm: '关闭', // 将'确认'修改为'关闭'
    },
  },
};

Locale.add(messages);
```

### 语言包
目前支持的语言:

| 语言| 文件名 | 版本 |
| --- | --- | --- |
| 阿拉伯语 | ar-SA | - |
| 保加利亚语 | bg-BG | - |
| 孟加拉语（孟加拉国） | bn-BD | - |
| 丹麦语 | da-DK | - |
| 德语 | de-DE | - |
| 德语（正式） | de-DE-formal	| - |
| 希腊语 | el-GR |- |
| 英语 | en-US | - |
| 世界语 | eo-EO | - |
| 西班牙语 | es-ES | - |
| 波斯语 | fa-IR | - |
| 法语 | fr-FR | - |
| 希伯来语 | he-IL | - |
| 印地语 | hi-IN | - |
| 印度尼西亚语 | id-ID | - |
| 冰岛语 | is-IS | - |
| 意大利语 | it-IT | - |
| 日语 | ja-JP | - |
| 哈萨克语 | kk-KZ | - |
| 高棉语 | km-KH | - |
| 韩语/朝鲜语	| ko-KR	| - |
| 老挝语 | la-LA | - |
| 蒙古语 | mm-MN | - |
| 挪威语 | nb-NO | - |
| 荷兰语 | nl-NL | - |
| 波兰语 | pl-PL | - |
| 葡萄牙语（巴西） | pt-BR | - |
| 罗马尼亚语 | ro-RO | - |
| 俄罗斯语 | ru-RU | - |
| 塞尔维亚语 | sr-RS | - |
| 瑞典语 | sv-SE | - |
| 泰语 | th-TH | - |
| 土耳其语 | tr-TR | - |
| 乌克兰语 | uk-UA | - |
| 越南语 | vi-VN | - |
| 简体中文 | zh-CN | - |
| 繁體中文（港） | zh-HK | - |
| 繁體中文（台） | zh-TW | - |

### 获取当前语言
你可以通过 `useCurrentLang` 方法来获取当前使用的语言。

* 类型：

```ts
function useCurrentLang(): Ref<string>;
```

* 示例：

```js
import { useCurrentLang } from '@design-middle-center/fuse-design-mobile';

const currentLang = useCurrentLang();

console.log(currentLang.value); // --> 'zh-CN'
```