---
title: "配置方案选择器"
description: "在同一面板选择、新建、重命名、删除或重置配置方案。网站负责保存方案和权限。"
---

# 配置方案选择器

:badge[sf-profile-picker]{variant=outline scheme=on-surface size=1/2} :badge[1.9.1]{variant=outline scheme=on-surface size=1/2}

配置方案选择器可统一管理菜单方案、记录视图等设置。收起时是一个类似输入框的按钮，显示“方案：常规”；展开后可在面板中完成所有操作。管理菜单和 Larena 的属性视图都使用这个组件。

## 示例

:::example {id="smart-components/profile-picker/overview" label="配置方案"}
:::

## 标记结构

在标记中设置标签和当前方案，由网站代码提供方案列表和权限：

```html
<sf-profile-picker label="方案" current="regular" resettable></sf-profile-picker>
```

`label` 指定此处使用的名称，如“方案”或“视图”；省略时使用页面语言的“方案”。`current` 是当前方案的标识符。`resettable` 在底部显示“恢复默认方案”。`message` 在面板中显示网站拒绝上次操作的原因。

以下属性通过代码设置：

- `profiles`：由 `{id, label, shared, builtin, editable}` 组成的列表。`editable: false` 表示可以选择但不能修改；`builtin` 表示默认方案，不能重命名或删除。
- `rights.create`：通过 `{personal, shared}` 指定用户可创建的方案类型。每人只能拥有一个个人方案；已有个人方案时，网站传入 `personal: false`。

## 变体

### 尺寸

`size` 可取 `1/2`（默认）或 `1`。

:::example {id="smart-components/profile-picker/sizes" label="尺寸"}
:::

## 状态

### 禁用

`disabled` 禁用方案选择器。

:::example {id="smart-components/profile-picker/state-disabled" label="已禁用"}
:::

## 行为

### 面板内容

- 每个方案占一行，显示图标（个人方案用人形，共享方案用群组）、名称和“个人”或“所有人”标签。勾选标记表示当前方案。
- 可在行内重命名和删除，删除前在同一行确认。无编辑权限的方案显示锁图标，默认方案不提供这两项操作。
- 点击“新建方案…”在列表中展开表单，填写名称并选择“个人”或“所有人”。新方案复制当前方案的配置。
- 设置 `resettable` 后，面板底部显示“恢复默认方案”。

通过 `open()`、`close()` 和 `toggle()` 可在代码中打开、关闭或切换面板。

### 网站管理方案和权限

组件发出用户的操作请求，由网站提供更新后的 `profiles` 和 `current`，或在 `message` 中说明拒绝原因。

```js
const picker = document.querySelector('sf-profile-picker');
picker.profiles = [
  {id: 'regular', label: '常规', shared: true, builtin: true},
  {id: 'editors', label: '编辑人员', shared: true},
  {id: 'mine', label: '我的方案', shared: false},
];
picker.rights = {create: {personal: false, shared: true}};
picker.setAttribute('current', 'regular');
picker.addEventListener('sf-profile-picker-select', (event) => openProfile(event.detail.id));
```

| 事件 | `detail` | 用户请求的操作 |
|:---|:---|:---|
| `sf-profile-picker-select` | `{id}` | 选择方案 |
| `sf-profile-picker-create` | `{label, shared, from}` | 复制 `from` 创建方案 |
| `sf-profile-picker-rename` | `{id, label}` | 重命名 |
| `sf-profile-picker-delete` | `{id}` | 删除 |
| `sf-profile-picker-reset` | `{id}` | 恢复默认方案 |

旧事件名称见[旧名称](/zh-hans/guide/smart-components/names/)。

## 无障碍

- 使用方向键、`Home` 和 `End` 在行间移动，按 `Enter` 选择、`F2` 重命名、`Delete` 删除。
- 按 `Escape` 先关闭表单，再关闭面板。
- 默认标签使用页面语言。

## API 参考

### 属性

| 属性 | 类型 | 默认值 | 值 | 说明 |
|:---|:---|:---|:---|:---|
| `label` | 字符串 | — | — | 在此处显示的方案名称，如“方案”或“视图”。省略时使用页面语言中的“方案”。 |
| `size` | 字符串 | `1` | `1/2`, `1` | 触发按钮、行和面板的尺寸规格。默认为 `1`，紧凑后台按 `data-sf-density` 自动缩小，手机按响应式规格缩小（C22，无需手动设为 `1/2`）。仍可显式指定 `1/2`。 |
| `resettable` | 布尔值 | 否 | — | 在底部显示“恢复公共默认设置”。 |
| `message` | 字符串 | 空 | — | 上次操作被应用拒绝的原因，显示在面板内。 |
| `disabled` | 布尔值 | 否 | — | — |
| `current` | 字符串 | 空 | — | 当前方案的标识符。 |
| `profiles` | 数组 | — | — | 应用提供的方案列表 `[{id, label, shared, builtin, editable}]`。`builtin` 表示不可重命名或删除的默认方案；`editable: false` 的方案可选但不可编辑。列表由应用更新。 |
| `rights` | 对象 | — | — | 通过 `{create: {personal, shared}}` 指定用户可创建的方案。两项均不允许时隐藏新建操作。`resettable` 控制重置操作。 |

#### 各组件共有的属性

| 属性 | 类型 | 默认值 | 值 | 说明 |
|:---|:---|:---|:---|:---|
| `template` | 字符串 | `default` | — | 渲染模板名称，内置模板为 `default`。 |
| `root-class` | 字符串 | 空 | — | 为渲染出的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染出的元素添加自定义样式，例如 `max-width: 20rem`。 |

HTML 属性对应同名的驼峰式 JavaScript 属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的属性名为 `templateName`。

### 方法

| 方法 | 返回值 | 说明 |
|:---|:---|:---|
| `open()` | 对象 | 执行 open 操作。 |
| `close()` | 对象 | 执行 close 操作。 |
| `toggle()` | 对象 | 执行 toggle 操作。 |

### 事件

事件在元素本身触发并向上冒泡，命名中的动词来自[通用词汇表](/zh-hans/guide/smart-components/names/)。基类的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
|:---|:---|:---|
| `sf-profile-picker-select` | `{ id: string, ids: array }` | — |
| `sf-profile-picker-create` | `{ label: string, shared: boolean, from: string, kind: "personal" \| "shared" }` | — |
| `sf-profile-picker-rename` | `{ id: string, label: string, title: string }` | — |
| `sf-profile-picker-delete` | `{ id: string, ids: array }` | — |
| `sf-profile-picker-reset` | `{ id: string }` | — |

### 组件信息

| | |
|:---|:---|
| 标签 | `<sf-profile-picker>`，契约 `smart.profile-picker`，版本 `1.9.1` |
| 分发 | Framework 版本 `ui-da57c86bfa12` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：后续版本可能变更。已在 Studio 中运行，尚未经产品验证。 |
| 代码加载前 | 代码加载期间，服务器通过 `data-sf-skeleton="block"` 显示区块占位。见[代码加载前的占位](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 以菜单形式朗读。建议提供标签或 `aria-label`。支持 `↑`、`↓`、`Home`、`End`、`Enter`、空格、`F2`、`Delete` 和 `Esc`。 |
| 源码 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/profile-picker` |
| 类名规则 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-profile-picker` |

## 相关内容

- [属性视图](/zh-hans/sets/view/properties/)
- [管理菜单](/zh-hans/sets/admin/admin-menu/)
