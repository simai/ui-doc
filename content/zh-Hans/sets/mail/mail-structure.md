---
title: "邮件结构"
description: "在邮件编辑器中查看邮件设置、按顺序排列的内容块和可插入新块的位置。宿主应用负责更新邮件。"
---

# 邮件结构

:badge[sf-mail-structure]{variant=outline scheme=on-surface size=1/2} :badge[1.1.2]{variant=outline scheme=on-surface size=1/2}

`<sf-mail-structure>` 将编辑器中的邮件显示为列表。第一行是邮件设置，随后按邮件中的顺序列出各个内容块，每块占一行。用户也可以在列表中添加块。组件通过事件通知应用用户想执行的操作。应用保存和修改邮件，再将更新后的列表行传回组件。

**属于 `mail` 组件集。** 此组件随 [SIMAI Mail](/zh-hans/sets/mail/)（`simai/ui-mail`，npm 包 `@simai-studio/mail`）独立于 SIMAI Framework 发行，使用 [Pro 许可证](/zh-hans/sets/licence/)。各组件版本见[组件集发行信息](/zh-hans/sets/mail/#组件集发行信息)。

## 示例

:::example {id="smart-components/mail-structure/overview" label="已选中标题块"}
:::

## 标记

HTML 标记只需写标签和属性。脚本通过元素属性传入数据，供用户阅读的内容应使用用户的语言。

## 变体

### 已选中邮件设置

:::example {id="smart-components/mail-structure/settings" label="已选中邮件设置"}
:::

## 状态

### 没有内容块的邮件

:::example {id="smart-components/mail-structure/empty" label="没有内容块的邮件"}
:::

## 行为

### 数据

```js
structure.rows = [
  {id: 'b1', title: '页眉 · 标志', icon: 'image', family: 'header'},
  {id: 'b2', title: '标题', summary: '秋季通讯', icon: 'title'},
  {id: 'b5', title: '页脚 · 简洁版', icon: 'view_agenda', family: 'footer'},
];
structure.setAttribute('selected', 'b2');
structure.inserterItems = [{type: 'heading', label: '基础块'}, {value: 'text', label: '文本', icon: 'notes'}];
```

`selected` 为空时，选中的是邮件设置。如果未提供 `inserterItems`，行之间不会显示插入点。

### 页眉和页脚

带有 `family` 的行固定在原位，以图钉代替拖动手柄。尝试移动、复制或删除固定行时，组件返回 `refused pinned`，并在状态行中说明原因。页眉之前和页脚之后不能放置其他块。如果用户拖到这些位置或尝试在那里插入，事件中的 `index` 会指向最近的可用位置。没有其他块时，“添加第一个块”卡片显示在页脚前，此时不会另外显示“添加块”行。

### 事件

| 事件 | 触发条件 | `detail` |
|:---|:---|:---|
| `sf-mail-structure-select` | 选中列表行或邮件设置。`id` 为空表示邮件设置，`keyboard` 表示通过键盘选择 | `{id, keyboard}` |
| `sf-mail-structure-move` | 拖动、按 Alt+方向键或使用 ⋯ 菜单移动块 | `{id, index}` |
| `sf-mail-structure-insert` | 使用行间的插入点 | `{type, index}` |
| `sf-mail-structure-add` | 点击“添加块”，由宿主决定位置 | `{}` |
| `sf-mail-structure-duplicate` | 在 ⋯ 菜单中选择“创建副本” | `{id}` |
| `sf-mail-structure-delete` | 在 ⋯ 菜单中选择“删除”，或按 Delete | `{ids: [id], id}` |
| `sf-mail-structure-replace` | 在页眉或页脚的 ⋯ 菜单中选择“更换样式…” | `{family}` |

### 操作

| 操作 | 效果 | 返回结果 |
|:---|:---|:---|
| `select {id}` | 选中指定块，等同于选择对应行 | `applied` 或 `refused unknown` |
| `move {id, index}` 或 `{id, by}` | 请求移动块 | `applied`，或 `refused` 并附原因 `unknown`、`pinned`、`unchanged` |
| `insert {type, index}` | 请求在指定位置插入新块 | `applied` 或 `refused unknown` |
| `add` | 等同于点击“添加块” | `applied` |
| `duplicate {id}` | 请求创建副本 | `applied`，或 `refused` 并附原因 `unknown`、`pinned` |
| `delete {id}` | 请求删除块 | `applied`，或 `refused` 并附原因 `unknown`、`pinned` |
| `replace {id}` | 请求更换固定块的样式 | `applied`，或 `refused` 并附原因 `unknown`、`not-pinned` |

## 无障碍

按 Tab 先聚焦邮件设置行，再进入列表。整个列表只有一个 Tab 停靠点，位于选中行。按方向键、Home 或 End 在行间导航，按 Enter 或空格键选择，按 Alt+方向键移动块，按 Delete 删除，按 Shift+F10 打开 ⋯ 菜单。菜单按钮的无障碍名称为“块操作：{标题}”，屏幕阅读器可据此区分不同行。选中行同时通过颜色和 `aria-current` 标记。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 可选值 | 说明 |
|:---|:---|:---|:---|:---|
| `selected` | 字符串 | 空 | — | 选中块的 ID。为空时选中邮件设置。 |
| `rows` | 对象数组 | `[]` | — | 按邮件顺序排列，每个块对应一行：`{id, title, summary, icon, family}`。`family` 标记每封邮件都有的固定位置（`header`、`footer`）。这些行不可移动，其他块也不能越过它们。 |
| `inserter-items` | 对象数组 | `[]` | — | 行间插入点提供的块类型，采用 `sf-sortable` 格式：`{value, label, icon, caption, keywords}` 和 `{type: 'heading', label}`。为空时不显示插入点。 |

#### 所有组件共有的属性

| 属性 | 类型 | 默认值 | 可选值 | 说明 |
|:---|:---|:---|:---|:---|
| `template` | 字符串 | `default` | — | 渲染模板名称，`default` 为内置模板。 |
| `root-class` | 字符串 | 空 | — | 为渲染后的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染后的元素添加自定义样式，例如 `max-width: 20rem`。 |

每个 HTML 属性都有一个对应的驼峰命名元素属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的元素属性名为 `templateName`。

### 方法

| 方法 | 返回值 | 说明 |
|:---|:---|:---|
| `select(id: any)` | 对象 | 选中指定块，效果与选择列表行相同。省略 ID 则选中邮件设置。块不存在时返回 `refused unknown`。 |
| `move(id: any, index: number, by: number)` | 对象 | 请求将块移到 `index` 或相对移动 `by` 个位置，移动范围在两个固定位置之间。对固定块返回 `refused pinned`，位置不变时返回 `refused unchanged`。 |
| `insert(type: any, index: number)` | 对象 | 请求插入新块，等同于使用插入点。如果类型不在可选项中，返回 `refused unknown`。 |
| `add()` | 对象 | 请求添加块，等同于点击“添加块”。 |
| `duplicate(id: any)` | 对象 | 请求复制块。对固定块返回 `refused pinned`。 |
| `delete(id: any)` | 对象 | 触发 `delete` 事件，请求删除块。对固定块返回 `refused pinned`。 |
| `replace(id: any)` | 对象 | 请求更换固定块的样式。对普通块返回 `refused not-pinned`。 |

### 事件

事件在元素自身触发并冒泡。事件名称中的动词见[命名与通用术语](/zh-hans/guide/smart-components/names/)。所有组件共有的事件见[组件模型中的基础接口](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发条件 |
|:---|:---|:---|
| `sf-mail-structure-select` | `{ id: any, keyboard?: boolean }` | 已选中块，传出 `{id, keyboard}`。ID 为空表示选中了邮件设置。 |
| `sf-mail-structure-move` | `{ id: any, index: number }` | 请求移动块，`{id, index}` 指定块及目标位置。 |
| `sf-mail-structure-insert` | `{ type: any, index: number }` | 请求在指定位置插入某类新块，传出 `{type, index}`。 |
| `sf-mail-structure-add` | 空对象 | 请求添加块，由应用选择位置。 |
| `sf-mail-structure-duplicate` | `{ id: any }` | 请求复制 `{id}` 指定的块。 |
| `sf-mail-structure-delete` | `{ ids: array, id: any }` | 请求删除该块，传出 `{ids: [id], id}`。 |
| `sf-mail-structure-replace` | `{ family: any }` | 请求更换 `{family}` 指定位置的样式。 |

### 关于组件

| | |
|:---|:---|
| 标签 | `<sf-mail-structure>`，契约 `smart.mail-structure`，版本 `1.1.2` |
| 分发 | `mail` 包（`SF_BOOT_CONFIG.packages.mail`） |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 实验性。需要通过端口连接宿主应用，后续发行版可能会发生变化。 |
| 无障碍 | 屏幕阅读器将组件播报为列表，无障碍名称由组件提供。支持的按键为 `Tab`、`Enter`、`Space`、`↑`、`↓`、`Home`、`End`、`Alt+ArrowUp`、`Alt+ArrowDown`、`Delete` 和 `Shift+F10`。 |
| 源码 | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-structure` |
| 类名规则 | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-structure/rule.js#name=cl-mail-structure` |
