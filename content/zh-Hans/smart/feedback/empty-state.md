---
title: "空状态"
description: "当列表、面板或整页没有内容时，说明原因：暂无数据、未找到匹配项、无访问权限或发生错误。"
---

# 空状态

:badge[sf-empty-state]{variant=outline scheme=on-surface size=1/2} :badge[1.6.10]{variant=outline scheme=on-surface size=1/2}

空状态说明列表、面板或页面没有内容的原因。每种原因都有对应的图标、标题和说明，必要时还会提供操作。

## 示例

:::example {id="smart-components/empty-state/overview" label="四种常见原因"}
:::

## 标记

指定原因即可；省略 `kind` 时使用 `no-data`。

```html
<sf-empty-state kind="nothing-found" heading-level="4"></sf-empty-state>
```

用 `heading-level` 指定标题在页面结构中的级别（2 至 6，默认 3）。整页空状态通常用 2，面板中用 3 或 4。级别不影响标题外观。可将任意 `sf-button` 放入 `actions` 插槽。

## 变体

### 原因

`kind`, `icon`, `heading` • [参考](#属性)

| `kind` | 图标 | 默认标题和说明 |
| :--- | :--- | :--- |
| `no-data`（默认） | `inbox` | “暂无数据”／“有记录时将在此显示” |
| `nothing-found` | `search_off` | “未找到结果”／“请尝试更改查询或筛选条件” |
| `no-access` | `lock` | “无访问权限”／“请联系管理员” |
| `error` | `error` | “加载失败”／“请再试一次”，并显示“重试”按钮 |
| `first-use` | `inbox` | 首次进入此分区时显示介绍和主要操作按钮“创建” |
| `offline` | `cloud_off` | 显示“网络连接已中断”和“重试”；网络恢复时自动重试 |
| `processing` | 加载指示器 | 处理会自动完成，说明当前操作和预计等待时间；如提供 `value`，显示带百分比的进度环 |

默认文案随页面语言变化。用 `icon`、`heading` 和 `text` 提供更具体的内容，例如“暂无主机”“创建第一台主机”。请将标题写入 `heading`；HTML 全局属性 `title` 会被浏览器当作鼠标悬停时的原生提示。

:::example {id="smart-components/empty-state/kinds" label="内置原因与自定义文案"}
:::

首次使用、网络断开和数据准备中三种状态如下。

:::example {id="smart-components/empty-state/more-kinds" label="first-use、offline 和 processing"}
:::

### 尺寸

`size` • 默认值 `1` • [参考](#属性)

- `size="1/2"`：表格或面板内。
- `size="1"`：默认尺寸。
- `size="2"`：整页。

尺寸决定图标、标题的视觉层级、正文和间距。最大宽度默认为 28rem，可通过 `--sf-empty-state-max-inline-size` 调整。

:::example {id="smart-components/empty-state/sizes" label="空状态尺寸"}
:::

### 紧凑布局

`layout`, `size`, `text` • [参考](#属性)

`layout="inline"` 或 `size="1/3"` 均采用单行布局，高度与 1/2 档控件一致，间距与列表行一致。仅显示小图标、文字（优先取 `text`，否则取对应原因的标题）及至多一个操作链接，不另设标题。适合导航菜单、下拉列表和搜索结果。在 `listbox` 或菜单中应置于列表项之外，避免它被当作可选项。

:::example {id="smart-components/empty-state/inline" label="紧凑布局"}
:::

## 行为

### 操作

可将任意 `sf-button` 放入 `actions` 插槽，也可将 `[{id, text, appearance}]` 列表赋给 `actions` 属性。通过属性生成的按钮与组件同尺寸，点击时触发携带 `{id}` 的 `sf-empty-state-action`。未自定义操作时，`kind="error"` 提供“重试”（`id: retry`）。显式设置 `actions = []` 或向 `actions` 插槽放入按钮都算自定义操作，会隐藏默认按钮；设置 `actions = null` 可恢复它。

```html
<sf-empty-state kind="error" id="failed"></sf-empty-state>
<script>
  failed.addEventListener('sf-empty-state-action', (event) => {
    if (event.detail.id === 'retry') reload();
  });
</script>
```

## 无障碍

- 默认的 `live="auto"` 会在合适的时机播报“未找到结果”和错误（`role="status"`），其他原因不主动播报。用户操作直接引发的错误可用 `live="alert"`；宿主自行负责播报时使用 `live="off"`。
- 标题是 `heading-level` 所指定级别的真正标题，因此可出现在页面大纲中。
- 图标仅用于装饰。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `kind` | 字符串 | `no-data` | `no-data`, `first-use`, `nothing-found`, `no-access`, `error`, `offline`, `processing` | 原因决定默认图标、色调、标题和说明。first-use 提供“创建”主按钮（id 为 create）；error 和 offline 提供“重试”（id 为 retry），网络恢复时 offline 还会自动请求重试。processing 在图标圆圈中显示加载指示器，用于无需用户干预即可完成的工作；设置 value 后显示百分比进度环。 |
| `size` | 字符串 | `1` | `1/3`, `1/2`, `1`, `2` | `1/3` 总是采用行内布局；`1/2` 适用于表格或面板，`2` 适用于整页。图标、标题的视觉层级和正文随尺寸调整，各档位均与 sf-placeholder 的间距规则一致。 |
| `icon` | 字符串 | 空 | — | no-data 和 first-use 可使用分区图标（与对应菜单项相同）；未指定时使用 inbox。筛选后没有匹配项时可传入 filter_alt_off。其他原因默认保留自己的图标。 |
| `heading` | 字符串 | 空 | — | — |
| `value` | 数值 | — | 0 至 100 | 仅用于 processing。完成比例为 0–100 的整数，越界时取边界值。设置后在圆圈中显示带百分比的 sf-progress-ring；省略时使用旋转指示器。行内布局始终保留旋转指示器。属性名暂定。 |
| `text` | 字符串 | 空 | — | — |
| `heading-level` | 整数 | `3` | 2 至 6 | 指定标题在页面结构中的级别。标题外观取决于组件尺寸。 |
| `layout` | 字符串 | `block` | `block`, `inline` | inline 在菜单、下拉列表和搜索结果中显示一行小图标、文字和至多一个操作链接，不另设标题。 |
| `live` | 字符串 | `auto` | `auto`, `alert`, `off` | auto 在合适时机播报 nothing-found 和 error，其他原因保持静默；alert 用于用户操作引发的错误，off 表示由应用负责播报。 |
| `expressive` | 布尔值 | 否 | — | 装饰样式。对于整页（尺寸 2）的无数据或无匹配结果状态，在图标背后添加一个柔和的 primary 色圆形背景。列表、表格和卡片内维持简洁外观。默认使用严格样式，可在根元素或容器上用 data-sf-style="expressive" 为内部状态启用装饰，再用 data-sf-style="strict" 关闭。 |
| `actions` | 列表 | — | — | — |

#### 通用属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `template` | 字符串 | `default` | — | 渲染模板的名称，`default` 为内置模板。 |
| `root-class` | 字符串 | 空 | — | 为渲染的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染的元素添加自定义样式，例如 `max-width: 20rem`。 |

每个 HTML 属性都有对应的驼峰式元素属性，例如 `icon-start` 对应 `iconStart`。例外是 `template`，其元素属性名为 `templateName`。

### 方法

没有公开方法。

### 事件

事件在元素本身触发并冒泡，事件名中的动词来自[统一词汇表](/zh-hans/guide/smart-components/names/)。基类提供的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
| :--- | :--- | :--- |
| `sf-empty-state-action` | `{ id: string, auto: boolean }` | 用户点击操作按钮。error 和 offline 在没有自定义操作时发送 retry，first-use 发送 create。对于 offline，窗口收到 online 事件时也会自动发出请求，并携带 auto: true。 |

### 组件信息

|  |  |
| :--- | :--- |
| 标签 | `<sf-empty-state>`，契约 `smart.empty-state`，版本 `1.6.10` |
| 发行版本 | Framework 版本 `ui-22467e65a6a9` |
| [可用程度](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：已用于 Studio，尚未在产品中验证，后续版本可能变更。 |
| 代码加载前 | 代码加载时，服务器通过 `data-sf-skeleton="block"` 为组件预留块状骨架。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 屏幕阅读器将其识别为状态区域，名称由组件提供。键盘支持 `Tab`、`Enter` 和空格。 |
| 源文件 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/empty-state` |
| 类名规则 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-empty-state` |

## 另请参阅

- [复合组件中的空状态](/zh-hans/guide/smart-components/data/#空状态)

- [骨架屏](/zh-hans/smart/feedback/skeleton/)
- [数据视图](/zh-hans/sets/view/table/)
- 界面配方：[后台布局](/zh-hans/recipes/navigate/admin-frame/)、[列表底栏](/zh-hans/recipes/find/list-bottom/)、[入门清单](/zh-hans/recipes/progress/onboarding-checklist/)、[页面首帧](/zh-hans/recipes/progress/first-paint/)、[空白分区与首次操作](/zh-hans/recipes/progress/empty-state/)、[记录列表](/zh-hans/recipes/find/resource-list/)、[抽屉筛选器](/zh-hans/recipes/find/filter-drawer/)。
