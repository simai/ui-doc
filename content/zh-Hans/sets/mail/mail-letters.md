---
title: "邮件列表"
description: "按标题搜索邮件、调整排序方式，或从列表中打开、复制、重命名和删除邮件。"
---

# 邮件列表

:badge[sf-mail-letters]{variant=outline scheme=on-surface size=1/2} :badge[1.1.3]{variant=outline scheme=on-surface size=1/2}

邮件列表显示用户在编辑器中的邮件。用户可以按标题搜索、更改排序方式、打开邮件，或通过每一行的“⋯”菜单复制、重命名和删除邮件。`<sf-mail-letters>` 通过事件报告这些操作。邮件数据由应用提供、保存和更新。

**此组件属于 `mail` 组件集。** [SIMAI Mail](/zh-hans/sets/mail/)（`simai/ui-mail`，npm 包 `@simai-studio/mail`）按 [Pro 许可证](/zh-hans/sets/licence/)单独发行，发行周期独立于 SIMAI Framework。各组件的版本见[组件集发行信息](/zh-hans/sets/mail/#组件集发行信息)。

## 示例

:::example {id="smart-components/mail-letters/overview" label="四封邮件，第一封已在编辑器中打开"}
:::

## 标记

在标记中只需添加组件标签，然后在脚本中通过 `letters` 属性传入邮件。

- 每封邮件的格式为 `{id, title, at, blocks}`。`at` 是最后修改的时间戳，列表会按页面语言显示相对时间，例如“5 分钟前”。`blocks` 是区块数量。列表会根据页面语言和数量使用合适的表述，如“1 个区块”或“4 个区块”。
- 将 `current` 设为编辑器中当前打开的邮件 ID。

## 变体

### 排序方式

使用 `order="changed"` 将最近修改的邮件排在最前，或设为 `title`，按页面语言的排序规则排列标题。用户操作排序控件时，组件会更新 `order` 属性。

:::example {id="smart-components/mail-letters/by-title" label="按标题排序的邮件"}
:::

## 状态

### 无搜索结果

`query` 属性指定要在标题中查找的文本。用户在搜索框中输入时，组件会更新该属性。如果没有匹配的标题，列表会显示未找到邮件的提示。

:::example {id="smart-components/mail-letters/nothing-found" label="未找到匹配的邮件"}
:::

### 空列表

用户还没有任何邮件时，组件会显示空列表提示，并保留“新建邮件”按钮。这样可以区分尚无邮件和搜索无匹配结果这两种情况。

:::example {id="smart-components/mail-letters/empty" label="暂无邮件"}
:::

## 行为

### 数据与事件

用户每执行一项操作，组件就会发出相应的事件。应用负责处理变更，再通过 `letters` 属性传回更新后的列表。

- `sf-mail-letters-open` — 用户点击“打开”时传出 `{id}`。
- `sf-mail-letters-copy` — 用户在“⋯”菜单中选择“复制”时传出 `{id}`。
- `sf-mail-letters-rename` — 用户在“⋯”菜单中选择“重命名”时传出 `{id}`，由应用提示用户输入新标题。
- `sf-mail-letters-delete` — 用户在“⋯”菜单中选择“删除”时传出 `{ids: [id], id}`，由应用请求确认并执行删除。
- `sf-mail-letters-create` — 用户点击了“新建邮件”。

```js
const list = document.querySelector('sf-mail-letters');
list.letters = await api.letters();
list.addEventListener('sf-mail-letters-open', (event) => {
  openLetter(event.detail.id);
  list.setAttribute('current', event.detail.id);
});
list.addEventListener('sf-mail-letters-delete', async (event) => {
  if (await confirmDelete(event.detail.id)) list.letters = await api.remove(event.detail.id);
});
```

### 打开的邮件

与 `current` 匹配的行会用颜色和文字标明邮件已打开，并隐藏该行的“打开”操作。

### 搜索与排序

可以直接使用组件提供的搜索框和排序控件。应用也可以设置 `query` 和 `order` 属性，或调用 `search {query}` 和 `sort {order}`。不支持的排序方式会返回 `refused unknown`。

## 无障碍

- 按 `Tab` 时，焦点先依次经过工具栏的搜索框、排序控件和“新建邮件”按钮，然后经过各行的“打开”按钮和“⋯”菜单。
- 行菜单使用 `sf-menu-context`，支持该组件的键盘操作。
- 每个“⋯”按钮的无障碍名称都包含邮件标题，例如“邮件操作：〈标题〉”。使用屏幕阅读器时也能辨别当前操作的是哪封邮件。

## API 参考

### 属性

| 属性 | 类型 | 默认值 | 可选值 | 说明 |
|:---|:---|:---|:---|:---|
| `query` | string | 空 | — | 按标题搜索。用户在搜索框中输入时，组件会更新该属性。 |
| `order` | string | `changed` | `changed`、`title` | `changed` 将最近修改的邮件排在最前，`title` 按页面语言的排序规则排列标题。排序控件会更新该属性。 |
| `current` | string | 空 | — | 编辑器中当前打开的邮件。对应行会显示已打开的文字标记，并隐藏“打开”操作。 |
| `letters` | 对象数组 | `[]` | — | 邮件数组，每条 `{id, title, at, blocks}` 对应一行。该行按页面语言显示最后修改的时间戳 `at` 和区块数量，例如“5 分钟前”和“4 个区块”。 |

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
| `search(args: object)` | object | 设置 `query`，效果与在搜索框中输入相同。 |
| `sort(args: object)` | object | 对邮件行排序，效果与操作排序控件相同。传入 `changed` 和 `title` 以外的值会返回 `refused unknown`。 |
| `choose(args: object)` | object | 触发 `open`、`copy`、`rename`、`delete` 或 `create`，效果与操作列表行或工具栏相同。尝试打开当前邮件会返回 `refused current`。 |

### 事件

所有事件都在元素自身触发并冒泡。事件名称中的动词见[命名与通用术语](/zh-hans/guide/smart-components/names/)。所有组件共有的事件见[组件模型中的基础接口](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发条件 |
|:---|:---|:---|
| `sf-mail-letters-open` | `{ id: any }` | 请求打开 `{id}` 指定的邮件。当前邮件没有“打开”操作。 |
| `sf-mail-letters-copy` | `{ id: any }` | 请求复制 `{id}` 指定的邮件。 |
| `sf-mail-letters-rename` | `{ id: any }` | 请求重命名 `{id}` 指定的邮件，由应用询问新标题。 |
| `sf-mail-letters-delete` | `{ ids: array, id: any }` | 请求删除该邮件，传出 `{ids: [id], id}`。由应用请求确认并执行删除。 |
| `sf-mail-letters-create` | 空对象 | 用户请求新建邮件。 |

### 关于组件

| | |
|:---|:---|
| 标签 | `<sf-mail-letters>`，契约 `smart.mail-letters`，版本 `1.1.3` |
| 分发 | `mail` 包（`SF_BOOT_CONFIG.packages.mail`） |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 实验性。需要通过端口连接宿主应用，后续发行版可能会发生变化。 |
| 无障碍 | 屏幕阅读器将组件播报为列表，无障碍名称由组件提供。支持的按键为 `Tab`、`Enter` 和 `Space`。 |
| 源码 | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-letters` |
| 类名规则 | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-letters/rule.js#name=cl-mail-letters` |
