---
title: "邮件块库"
description: "按组浏览邮件块，按类别筛选，按名称或用途搜索，并选择页眉和页脚样式。"
---

# 邮件块库

:badge[sf-mail-library]{variant=outline scheme=on-surface size=1/2} :badge[1.0.8]{variant=outline scheme=on-surface size=1/2}

邮件块库按用途对可用的块进行分组。用户可以通过分类标签筛选块、按名称和用途搜索，也可以选择页眉和页脚的样式。用户选择某一行时，`<sf-mail-library>` 会通知应用。应用负责确定插入位置并更新邮件。

**此组件属于 `mail` 组件集。** [SIMAI Mail](/zh-hans/sets/mail/)（`simai/ui-mail`，npm 包 `@simai-studio/mail`）按 [Pro 许可证](/zh-hans/sets/licence/)单独发行，发行周期独立于 SIMAI Framework。各组件的版本见[组件集发行信息](/zh-hans/sets/mail/#组件集发行信息)。

## 示例

:::example {id="smart-components/mail-library/overview" label="按组显示的邮件块及当前页眉样式"}
:::

## 标记

在标记中只需添加组件标签。通过脚本中的元素属性传入块数据，并使用用户的语言填写名称和说明。

- `groups` 按显示顺序列出各组，每项为 `{id, title}`。如果某个块所属的组不在列表中，该块不会显示。
- `items` 列出可用的块，每个块的结构为 `{type, title, purpose, icon, group, sample}`。`sample` 为可选字段。
- `places` 描述每封邮件中都存在的位置，如页眉和页脚，格式为 `{family, title, current, items}`。

## 变体

### 类别

将 `category` 设为 `all` 或某个组的 `id`。点击列表上方的分类标签会更新该值。标签始终排成一行，空间不足时可以横向滚动。选择具体类别后，只筛选内容块，页眉和页脚区域会隐藏。如果 `id` 已失效，组件会显示所有组，避免过时的筛选条件导致空列表。

:::example {id="smart-components/mail-library/category" label="已选中“商品”类别"}
:::

### 只有一个分组

只有在分组多于一个时，组件才会显示分类标签。

:::example {id="smart-components/mail-library/one-group" label="只有一个分组，不显示分类标签"}
:::

## 状态

### 无搜索结果

用户输入时，搜索框会更新 `query`。组件按块的名称、用途和类型进行匹配，并隐藏没有匹配项的分组。如果没有任何块匹配，则显示“未找到块”。

:::example {id="smart-components/mail-library/nothing-found" label="未找到匹配的块"}
:::

## 行为

### 数据与事件

- `sf-mail-library-add` — 用户点击块所在行时传出 `{type}`，表示要添加哪种块。
- `sf-mail-library-replace` — 用户选择其他页眉或页脚样式时传出 `{family, type}`。应用应将替换作为一次可撤销的操作，并通过 `places` 传回新的 `current`。

```js
const library = document.querySelector('sf-mail-library');
library.groups = [{id: 'basics', title: '基础'}, {id: 'commerce', title: '商品'}];
library.items = [
  {type: 'heading', title: '标题', purpose: '邮件的核心信息', icon: 'title', group: 'basics'},
  {type: 'price', title: '价格', purpose: '现价与原价', icon: 'sell', group: 'commerce'},
];
library.addEventListener('sf-mail-library-add', (event) => addBlock(event.detail.type));
library.addEventListener('sf-mail-library-replace', (event) => {
  replaceVariant(event.detail.family, event.detail.type);
  library.places = currentPlaces();
});
```

### 页眉与页脚

当前样式（`current`）旁显示勾选标记。再次点击不会触发事件。只有选择“全部”类别时才会显示此区域。

### 操作

应用可以执行与用户操作等效的动作：`search {query}`、`filter {category}`、`add {type}` 和 `replace {family, type}`。未知的块或样式返回 `refused unknown`，选择当前样式则返回 `refused current`。

## 无障碍

- 按 `Tab` 时，焦点依次经过搜索框、分类标签和列表中的各行。每一行都是原生按钮，按 `Enter` 或 `Space` 即可添加块或选择样式。
- 选中的分类标签和当前样式均带有 `aria-pressed="true"`。
- 每个分组都具有 `role="group"` 和无障碍名称。每个按钮的无障碍名称依次包含可见的块名称、用途和操作，因此用户可以通过语音说出块名称来操作按钮。

## API 参考

### 属性

| 属性 | 类型 | 默认值 | 可选值 | 说明 |
|:---|:---|:---|:---|:---|
| `query` | string | 空 | — | 搜索词。用户输入时由搜索框更新，匹配块的名称、用途或类型。 |
| `category` | string | `all` | — | 分类标签选中的值，为 `all` 或某个组的 `id`。如果组 `id` 已失效，则显示所有组。 |
| `items` | 对象数组 | `[]` | — | 可用的块，每行对应一项 `{type, title, purpose, icon, group, sample?}`，包含面向用户的文本。未在 `groups` 中声明的组不显示其下的块。 |
| `groups` | 对象数组 | `[]` | — | 按显示顺序列出的分组，结构为 `{id, title}`。分组多于一个时，类别选择器显示“全部”及每个分组的标签。 |
| `places` | 对象数组 | `[]` | — | 每封邮件都有的位置（页眉和页脚）及其样式：`{family, title, current, items: [{type, title, purpose, icon}]}`。当前样式带有选中标记，不能重复选择。仅在“全部”类别下可见。 |

#### 所有组件通用的属性

| 属性 | 类型 | 默认值 | 可选值 | 说明 |
|:---|:---|:---|:---|:---|
| `template` | string | `default` | `default` | 渲染模板名称，内置模板为 `default`。 |
| `root-class` | string | 空 | — | 应用到渲染元素上的自定义 CSS 类。 |
| `root-style` | string | 空 | — | 应用到渲染元素上的自定义样式，例如 `max-width: 20rem`。 |

每个 HTML 属性都对应元素上的一个 camelCase 属性。例如，`icon-start` 对应 `iconStart`，`template` 对应 `templateName`。

### 方法

| 方法 | 返回类型 | 说明 |
|:---|:---|:---|
| `search(args: object)` | object | 设置 `query` 并立即筛选，效果与在搜索框中输入相同。 |
| `filter(args: object)` | object | 显示指定分组或全部分组，效果与选择相应的分类标签相同。 |
| `add(args: object)` | object | 触发 `add {type}`，效果与点击块所在行相同。未知块返回 `refused unknown`。 |
| `replace(args: object)` | object | 触发 `replace {family, type}`，效果与点击样式所在行相同。选择邮件正在使用的样式会返回 `refused current`。 |

### 事件

所有事件都在元素自身触发并冒泡。事件名称中的动词见[命名与通用术语](/zh-hans/guide/smart-components/names/)。所有组件共有的事件见[组件模型中的基础接口](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发条件 |
|:---|:---|:---|
| `sf-mail-library-add` | `{ type: any }` | 请求添加所选块，传出 `{type}`。应用决定将它插入何处。 |
| `sf-mail-library-replace` | `{ family: any, type: any }` | 请求更换指定位置的样式，传出 `{family, type}`。应用负责替换。选择当前样式不会触发事件。 |

### 关于组件

| | |
|:---|:---|
| 标签 | `<sf-mail-library>`，契约 `smart.mail-library`，版本 `1.0.8` |
| 分发 | `mail` 包（`SF_BOOT_CONFIG.packages.mail`） |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 实验性。需要通过端口连接宿主应用，后续发行版可能会发生变化。 |
| 无障碍 | 屏幕阅读器将组件播报为分组，无障碍名称由组件提供。支持的按键为 `Tab`、`Enter` 和 `Space`。 |
| 源码 | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-library` |
| 类名规则 | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-library/rule.js#name=cl-mail-library` |
