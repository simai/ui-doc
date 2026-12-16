---
title: "提示框"
description: "在页面内容中持续显示一条消息，可包含状态、文字、最多两个操作和一个关闭按钮。"
---

# 提示框

:badge[sf-alert]{variant=outline scheme=on-surface size=1/2} :badge[1.5.5]{variant=outline scheme=on-surface size=1/2}

提示框会一直显示在页面中，直到用户将其关闭。适合在执行操作前发出警告、指出表单错误或显示检查结果。要在界面上方短暂显示会自行消失的结果，请使用[浮动通知](/zh-hans/smart/feedback/toast/)。

该元素基于[提示框的 CSS 类](/zh-hans/components/feedback/alerts/)构建。没有 JavaScript 的静态页面也可以直接用这些类编写标记。

## 示例

:::example {id="smart-components/alert/overview" label="警告与成功提示" preview=sandbox log="sf-alert-action sf-alert-close" log_console=true log_open=false}
:::

## 标记

为提示框指定状态和标题。

```html
<sf-alert status="info" heading="有更新可用"
  supporting-text="请先保存更改，再刷新页面。"></sf-alert>
```

`heading` 简述消息要点，`supporting-text` 以正文字号提供说明。`supporting-text` 插槽也支持标记，例如在说明末尾添加帮助链接。

```html
<sf-alert status="warning" heading="邮件未送达">
  <span slot="supporting-text">请核对地址。 <a href="/help/mail">查看操作说明</a></span>
</sf-alert>
```

## 变体

### 状态

`status` • 默认值 `neutral` • [参考](#属性)

`status` 使用统一的状态值：`neutral`、`info`、`success`、`warning` 和 `error`。请根据消息的实际含义选择状态；状态也会决定显示的图标。

:::example {id="smart-components/alert/status" label="提示框状态"}
:::

### 外观

`appearance` • 默认值 `default` • [参考](#属性)

`appearance` 决定提示框如何与周围内容区分。`default` 使用背景和边框，`outlined` 仅显示边框，`flat` 仅使用背景，适用于已有边界的容器。

:::example {id="smart-components/alert/appearance" label="提示框外观"}
:::

### 组成部分

`icon`, `action-text`, `secondary-action-text` • [参考](#属性)

只有标题必填。`icon` 可以替换状态图标，`icon="none"` 将其隐藏。`action-text` 显示主要操作按钮，`secondary-action-text` 显示次要操作按钮，`closable` 显示关闭按钮。

:::example {id="smart-components/alert/composition" label="提示框的组成"}
:::

### 行内操作和下置操作

`actions-layout` • 默认值 `auto` • [参考](#属性)

默认的 `auto` 布局在宽度足够时将按钮与正文排在同一行，宽度不足时将按钮移至正文下方。`actions-layout="under"` 始终把按钮放在正文下方，适合较长的说明和两个操作按钮。最后一个按钮下方的留白与状态图标上方的留白相等。

正文中最多放一个“了解更多”链接，指向帮助页面。其他操作均使用按钮。

:::example {id="smart-components/alert/actions-layout" label="按钮与文字并排或置于文字下方"}
:::

## 行为

### 操作

`action` 和 `secondary-action` 分别指定两个按钮的操作标识符，默认值为 `action` 和 `secondary`。点击按钮会发送可冒泡的 `sf-alert-action` 事件，`event.detail.action` 包含所选操作的值。提示框保留在页面中，具体操作由应用执行。

### 关闭

点击关闭按钮会发送 `sf-alert-close`。其中 `event.detail.reason` 的值为 `close`（点击按钮）或 `api`（脚本调用）。退出动画结束后，组件从页面移除；启用减少动态效果时立即移除。调用 `preventDefault()` 可保留消息。脚本可使用 `close()` 关闭提示框。

```js
const alert = document.querySelector('sf-alert');
alert.onAction((action) => {
  if (action === 'edit-address') openAddressForm();
});
alert.onClose(() => saveDismissed('delivery-warning'));
```

`onAction(handler)` 向处理函数传入操作值、`detail` 和事件对象；`onClose(handler)` 传入 `detail` 和事件对象。

:::example {id="smart-components/alert/actions" label="操作和关闭" preview=sandbox log="sf-alert-action sf-alert-close" log_open=true}
:::

### 使用脚本创建

```js
const alert = await SF.createAsync('alert', {
  status: 'error',
  heading: '保存失败',
  supportingText: '请检查网络连接，然后重试。',
  role: 'alert',
});
form.prepend(alert);
```

## 无障碍

- 首次加载页面时已经存在的消息是普通文本，无须设置实时区域角色。用户执行操作后才插入的消息可使用 `role="status"`；紧急错误使用 `role="alert"`，让屏幕阅读器播报。
- 图标只起装饰作用，消息的含义应通过文字传达。在 `heading` 中明确写出要点，避免仅凭颜色区分状态。
- 操作按钮和关闭按钮都是原生按钮，按正常的 `Tab` 顺序获取焦点。俄语页面的默认关闭标签意为“关闭消息”，其他语言默认为“Close alert”；可通过 `close-label` 设置本地化名称。
- 如果关闭前焦点位于提示框内，请将它移回合理的位置，例如与这条消息关联的表单字段。组件不会自行移动焦点。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `status` | 字符串 | `neutral` | `neutral`, `info`, `success`, `warning`, `error` | 表示语义的颜色，可选 `neutral`、`info`、`success`、`warning` 或 `error`。兼容值 `clear` 和 `danger` 分别等同于 `neutral` 和 `error`。 |
| `appearance` | 字符串 | `default` | `default`, `outlined`, `flat` | 三种外观：default 同时使用边框和状态背景色；outlined 仅显示边框；flat 使用状态背景色和卡片阴影，不显示边框。 |
| `icon` | 字符串 | 空 | — | 替换默认状态图标。使用 `none` 可隐藏图标。 |
| `heading` | 字符串 | 空 | — | — |
| `supporting-text` | 字符串 | 空 | — | 使用正文字号显示的补充说明。 |
| `action-text` | 字符串 | 空 | — | 可选主要操作的可见标签。 |
| `action` | 字符串 | `action` | — | 通过 sf-alert-action 传递的主要操作标识符。 |
| `secondary-action-text` | 字符串 | 空 | — | 可选次要操作的可见标签。 |
| `secondary-action` | 字符串 | `secondary` | — | 通过 sf-alert-action 传递的次要操作标识符。 |
| `actions-layout` | 字符串 | `auto` | `auto`, `under` | 指定操作区的位置。auto 在宽度足够时同行显示，否则移至文字下方；under 固定在文字下方，适合长文本。其他值按 auto 处理。 |
| `closable` | 布尔值 | 否 | — | 显示带有明确名称的关闭按钮。 |
| `close-label` | 字符串 | — | — | 关闭操作在当前页面语言中的无障碍名称。为空时使用默认标签，英语为“Close alert”。 |
| `aria-label` | 字符串 | 空 | — | — |

#### 通用属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `template` | 字符串 | `default` | — | 渲染模板的名称，`default` 为内置模板。 |
| `root-class` | 字符串 | 空 | — | 为渲染的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染的元素添加自定义样式，例如 `max-width: 20rem`。 |

每个 HTML 属性都有对应的驼峰式元素属性，例如 `icon-start` 对应 `iconStart`。例外是 `template`，其元素属性名为 `templateName`。

### 方法

| 方法 | 返回值 | 说明 |
| :--- | :--- | :--- |
| `onAction(handler: function, options?: object\|boolean)` | 对象 | 添加 sf-alert-action 处理函数，接收 (action, detail, event)，返回当前元素。 |
| `onClose(handler: function, options?: object\|boolean)` | 对象 | 添加 sf-alert-close 处理函数，接收 (detail, event)，返回当前元素。 |
| `dismiss()` | 对象 | 发出 sf-alert-close，并在淡出动画结束后从 DOM 中移除提示框；启用减少动态效果时立即移除。返回当前元素。 |

### 事件

事件在元素本身触发并冒泡，事件名中的动词来自[统一词汇表](/zh-hans/guide/smart-components/names/)。基类提供的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
| :--- | :--- | :--- |
| `sf-alert-action` | `{ action: string }` | 提示框内的操作按钮（[data-action] 或 [data-alert-action]）被激活。事件会冒泡，composed 为 true，不可取消；提示框保留在页面中。 |
| `sf-alert-close` | `{ reason: "close" \| "api" }` | 点击关闭按钮或调用 `dismiss()`、`close()` 时发出关闭请求。该事件会冒泡，且 `composed: true`。调用 `event.preventDefault()` 可保留提示。 |

### 组件信息

|  |  |
| :--- | :--- |
| 标签 | `<sf-alert>`，契约 `smart.alert`，版本 `1.5.5` |
| 发行版本 | Framework 版本 `ui-22467e65a6a9` |
| [可用程度](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段，后续版本可能调整。已按组件自身的使用场景编写文档并完成测试，尚未在产品中验证。 |
| 代码加载前 | 代码加载时，服务器通过 `data-sf-skeleton="block"` 为组件预留块状骨架。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 屏幕阅读器将其识别为状态区域，名称由组件提供。键盘操作使用 `Tab`。 |
| 源文件 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/alert` |
| 类名规则 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-alert` |

## 另请参阅

- [提示框的 CSS 类](/zh-hans/components/feedback/alerts/)：使用 CSS 类显示消息。
- [浮动通知](/zh-hans/smart/feedback/toast/)：在界面上方临时显示消息。
- 界面配方：[选项卡片](/zh-hans/recipes/find/choice-cards/)、[带表单的对话框](/zh-hans/recipes/edit/dialog-form/)、[颜色与主题](/zh-hans/recipes/edit/brand-theme/)、[保存表单与错误处理](/zh-hans/recipes/edit/save-and-errors/)、[订单或申请状态](/zh-hans/recipes/progress/order-status/)。
