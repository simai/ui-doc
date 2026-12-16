---
title: "管理菜单基础"
description: "为管理应用的侧边导航设置面板、菜单项和紧凑模式的外观。"
profile: reference
---

# 管理菜单基础

:badge[sf-admin-menu]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

在管理应用的侧边导航中，用户可以查看带图标的分区、打开下级面板、按名称搜索菜单项、将菜单收起为窄栏，以及访问未能在屏幕内显示的项目。[管理菜单](/zh-hans/sets/admin/admin-menu/)智能组件提供包含搜索和设置的完整交互。普通站点导航请使用[菜单](/zh-hans/components/navigation/menu/)。

## 示例

:::example {id="components/admin-menu/overview" label="管理菜单"}
:::

## 标记结构

上面的示例展示了最简标记。嵌套关系为：`<aside class="sf-admin-menu">` → 面板 `sf-admin-menu-panel` → 页眉 `sf-admin-menu-head`、搜索 `sf-admin-menu-search`、分区 `sf-admin-menu-section sf-admin-menu-main` 和页脚 `sf-admin-menu-bottom`。

- 根元素是 `sf-admin-menu`，使用工具类 `flex` 和 `aria-label`。面板使用工具类 `flex flex-col`，宽度由组件决定。
- 面板头部 `sf-admin-menu-head` 包含 `sf-admin-menu-head-container`，用于显示图标和名称。
- 每个分区由 `<nav>` 和 `aria-label` 组成，其中的列表使用 `<ul class="p-0 m-0">`，列表项使用 `<li class="sf-admin-menu-item-wrap flex flex-col">`。
- 每个菜单项是带有 `sf-admin-menu-item-container` 的链接或按钮 `sf-admin-menu-item flex items-cross-center`；其中包含图标 `sf-icon` 和位于 `<span>` 中的文字。可以在容器后添加[徽标](/zh-hans/components/feedback/badges/)来显示计数。
- 页脚 `sf-admin-menu-bottom` 将设置等菜单项固定在面板底部。

## 变体

### 下级面板

下级面板是另一个 `sf-admin-menu-panel`，带有 `sf-admin-menu-panel-sub` 类、分区 `sf-admin-menu-main-sub` 以及位于头部的返回按钮 `sf-admin-menu-back-button`。面板关闭时会移出菜单边缘，应用通过添加或移除 `open` 类控制其显示。按钮 `button[data-menu="名称"]` 将菜单项与面板 `section[data-panel="名称"]` 关联；点击时，脚本会切换面板的 `inline-end-full` 和 `inline-end-0` 工具类。

:::example {id="components/admin-menu/submenu" label="分区的下级面板"}
:::

### 紧凑模式

在面板上添加 `small` 类后，它会缩窄为一列图标，同时隐藏菜单项的文字并将头部居中。带 `data-admin-menu-toggle` 属性的按钮可切换此模式。由于紧凑模式没有可见文字，请为菜单项提供 `aria-label`。

:::example {id="components/admin-menu/compact" label="常规面板与紧凑面板"}
:::

### 高度受限

如果外层容器限制了菜单高度，使用 `h-full` 工具类拉伸根元素和面板。脚本会保留放得下的项目，其余项目收在“展开”项下。点击“展开”可滚动查看全部项目，按钮文字随即变为“收起”。如果容器高度由内容决定，则显示全部项目。

:::example {id="components/admin-menu/overflow" label="高度受限"}
:::

## 状态

指针悬停或按下时，组件自动突出显示相应菜单项。菜单项带 `disabled` 类或属性时，悬停不再高亮，但外观不会变淡；建议直接隐藏不可用的项目。

### 当前分区

`active` 类为当前分区的菜单项添加背景高亮。请同时在链接上添加 `aria-current="page"`。

:::example {id="components/admin-menu/state-current" label="当前分区"}
:::

## 无障碍

- 根元素使用带 `aria-label` 的 `<aside>`，每个分区使用带 `aria-label` 的 `<nav>`。
- 为当前菜单项同时设置 `aria-current="page"` 与 `active` 类。
- 使用 `aria-hidden="true"` 对屏幕阅读器隐藏图标。在紧凑模式中，通过 `aria-label` 提供菜单项的无障碍名称。
- 打开下级面板的按钮应指明分区名称，返回按钮应说明返回的位置。
- 菜单项使用原生链接或按钮。按 Tab 在各项之间移动，按 Enter 激活当前项。

## JavaScript

脚本自动加载，为所有 `.sf-admin-menu` 提供交互，包括稍后插入的元素，但会跳过 `<sf-admin-menu>` 智能组件中的根元素。它将菜单项与下级面板关联，切换紧凑模式，并在高度变化时重新计算可见项目。该脚本不会派发事件。

`SF.AdminMenu.init(scope)` 初始化 `scope` 内的菜单。组件注册 `AdminMenu` 类：当 `window` 上触发 `sf-loader-init` 事件时，`SF.Loader` 已经可用；脚本加载完成后，`SF.Loader.ready('AdminMenu', callback)` 会调用 `callback`。

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('AdminMenu', () => {
  SF.AdminMenu.init(document.querySelector('#app-shell'));
}));
```

## 类名

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-admin-menu` |
| 组成部分 | `sf-admin-menu-back`, `sf-admin-menu-back-button`, `sf-admin-menu-bottom`, `sf-admin-menu-divider`, `sf-admin-menu-head`, `sf-admin-menu-head-container`, `sf-admin-menu-item`, `sf-admin-menu-item-container`, `sf-admin-menu-item-icon`, `sf-admin-menu-item-placeholder`, `sf-admin-menu-item-segment`, `sf-admin-menu-item-settings`, `sf-admin-menu-item-wrap`, `sf-admin-menu-main`, `sf-admin-menu-main-sub`, `sf-admin-menu-panel`, `sf-admin-menu-panel-search`, `sf-admin-menu-panel-sub`, `sf-admin-menu-search`, `sf-admin-menu-search-field`, `sf-admin-menu-search-group-head`, `sf-admin-menu-search-keys`, `sf-admin-menu-search-mark`, `sf-admin-menu-search-results`, `sf-admin-menu-search-results-area`, `sf-admin-menu-search-row`, `sf-admin-menu-search-skeleton`, `sf-admin-menu-search-toggle`, `sf-admin-menu-section` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

组件会读取由修饰类赋值的变量。下表说明外观的组成。这些变量供内部使用，名称和实现可能变化。项目应通过共用令牌调整外观；若需深度定制智能组件，请修改其模板（见[组件变量](/zh-hans/guide/components/what-is/#组件变量)）。默认值来自区块的基础规则（`.sf-admin-menu`）；无默认值时仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-admin-menu-item--background-color` | 未指定，由修饰类设置，例如 `.sf-admin-menu-item:not(:disabled):not(.disabled):hover`：`var(--sf-secondary-container-hover)` | `background-color`, `--sf-surface-place-fill` |
| `--sf-admin-menu-item--border-color` | 未指定，由修饰类设置，例如 `.sf-admin-menu-item-segment:not(.disabled):hover .sf-admin-menu-item`：`var(--sf-transparent)` | `border-color` |
| `--sf-admin-menu-item--border-end-end-radius` | 未指定，由修饰类设置，例如 `.sf-admin-menu-item.segment-start`：`0` | `border-end-end-radius` |
| `--sf-admin-menu-item--border-end-start-radius` | 未指定，由修饰类设置，例如 `.sf-admin-menu-item.segment-middle`：`0` | `border-end-start-radius` |
| `--sf-admin-menu-item--border-start-end-radius` | 未指定，由修饰类设置，例如 `.sf-admin-menu-item.segment-start`：`0` | `border-start-end-radius` |
| `--sf-admin-menu-item--border-start-start-radius` | 未指定，由修饰类设置，例如 `.sf-admin-menu-item.segment-middle`：`0` | `border-start-start-radius` |
| `--sf-admin-menu-item--mask-size` | 未指定，由修饰类设置，例如 `.sf-admin-menu-item-wrap.settings-on:hover .sf-admin-menu-item.settings-active`：`calc(var(--sf-space-7) * 2)` | `mask-image` |
| `--sf-admin-menu-item-container--color` | 未指定，由修饰类设置，例如 `.sf-admin-menu-item:not(:disabled):not(.disabled):hover .sf-admin-menu-item-container`：`var(--sf-on-secondary-container)` | `color` |
| `--sf-admin-menu-item-segment--background-color` | 未指定，由修饰类设置，例如 `.sf-admin-menu-item-segment:not(.disabled):hover`: `var(
                    --sf-secondary-container-hover
    )` | `background-color`, `--sf-surface-place-fill` |
| `--sf-admin-menu-main--padding-inline-end` | 未指定，由修饰类设置，例如 `.sf-admin-menu-main.open`：`0` | `margin-inline-end`, `padding-inline-end` |

## 另请参阅

- [菜单](/zh-hans/components/navigation/menu/)
- [管理菜单智能组件](/zh-hans/sets/admin/admin-menu/)
