---
title: "显示与隐藏"
description: "旧组件可使用至 2027-01-01。可折叠章节请使用手风琴；简单的展开区块可使用原生 details 和 summary。"
profile: reference
---

# 显示与隐藏

:badge[sf-hide-show]{variant=outline scheme=on-surface size=1/2} :badge[1.0.2]{variant=outline scheme=on-surface size=1/2}

`sf-hide-show` 将从 SIMAI Framework 中移除。在 2027-01-01 前仍保持原有外观和行为，页面首次使用时会记入 `SF.deprecations`。新页面请采用下列替代方案：

| 旧写法 | 新写法 |
| :--- | :--- |
| 使用 `sf-hide-show` 的可展开章节或章节组 | [手风琴](/zh-hans/components/content/accordion/) |
| 简单的“显示／隐藏”区块 | 原生 `details` 与 `summary` |

以下说明供仍在使用旧版标记的页面参考。

## 示例

:::example {id="components/hide-show/overview" label="“显示”和“隐藏”按钮"}
:::

## 标记结构

最简标记见上方示例：根元素 `sf-hide-show` 内包含带 `data-action` 属性的按钮和带 `data-content` 属性的内容。

- `data-action` 可取 `show`、`hide` 或 `toggle`。按钮与内容必须位于同一根元素内。嵌套的 `sf-hide-show` 仅控制自身的内容。
- 多个内容区块会同时显示或隐藏。未指定 `data-content` 时，除按钮外，根元素的所有后代都视为内容。
- 脚本将状态写入根元素的 `data-state`，取值为 `shown` 或 `hidden`。
- 组件没有专属 CSS。原生 `hidden` 属性负责隐藏内容，工具类负责布局。

## 变体

### 按钮

若显示和隐藏操作的按钮文字不同，可使用一对 `show` 和 `hide` 按钮。操作执行后，脚本会隐藏对应按钮，并将焦点移至另一个按钮。也可使用单个 `toggle` 按钮，它会切换状态并保留在原处。

:::example {id="components/hide-show/toggle" label="单个切换按钮"}
:::

## 状态

### 已隐藏

要在加载之初隐藏内容，请为根元素设置 `data-state="hidden"` 或为内容设置 `hidden` 属性，以免脚本启动前闪现。

:::example {id="components/hide-show/initial-hidden" label="已隐藏"}
:::

## 无障碍

- 每个按钮的 `aria-controls` 都会列出内容元素的 `id`，`aria-expanded` 表示当前状态。若内容没有 `id`，脚本将自动补上。
- 隐藏的内容具有 `hidden` 属性，因此既不会显示，也不会被屏幕阅读器读出。
- 使用一对按钮时，点击的按钮隐藏后，焦点会移到另一个按钮，避免焦点丢失。
- 按钮文字应明确指出操作或内容，如“显示条款”，避免使用含义模糊的“更多”。

## JavaScript

页面加载或插入新标记时，组件脚本会查找根元素 `.sf-hide-show`。每次更改前，根元素都会派发可冒泡事件 `sf-hide-show:change`。其 `detail` 中包含 `action`（`show`、`hide` 或 `toggle`）、`hidden` 及 `shown`（新状态）。调用 `preventDefault()` 可以取消更改。

:::example {id="components/hide-show/cancel" label="取消隐藏操作"}
:::

```js
document.querySelector('#filters').addEventListener('sf-hide-show:change', (event) => {
  if (event.detail.hidden && hasUnsavedChanges()) event.preventDefault();
});
```

组件注册类 `HideShow`。`new HideShow(root).init()` 可手动初始化根元素，`show()`、`hide()` 和 `toggle()` 方法通过同一事件改变状态。事件 `sf-loader-init` 发生后，`SF.Loader.ready('HideShow', callback)` 会传入该类。`sf-show`、`sf-hide`、`sf-hide-show-content` 分别是 `data-action="show"`、`data-action="hide"`、`data-content` 的别名。

## 另请参阅

- [手风琴](/zh-hans/components/content/accordion/)
