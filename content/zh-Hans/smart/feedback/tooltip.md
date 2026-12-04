---
title: "工具提示"
description: "为自行控制显示时机的组件绘制带文字、说明和箭头的工具提示。"
---

# 工具提示

:badge[sf-tooltip]{variant=outline scheme=on-surface size=1/2} :badge[1.5.5]{variant=outline scheme=on-surface size=1/2}

工具提示在元素附近显示短文本，例如滑块手柄的当前值、数字说明或快捷键。它本身不监听悬停；负责触发它的组件（例如[范围滑块](/zh-hans/smart/forms/range-slider/)）控制其显示和位置。

要为按钮或字段添加悬停及键盘聚焦时打开的提示，可使用[工具提示的 CSS 类](/zh-hans/components/overlays-media/tooltip/)构建。

## 示例

:::example {id="smart-components/tooltip/overview" label="工具提示的外观"}
:::

## 标记

为提示面板指定文字。

```html
<sf-tooltip appearance="dark" arrow="bottom-center" text="保存更改"
  supporting-text="Ctrl + S"></sf-tooltip>
```

`text` 提供主要文字，`supporting-text` 提供补充说明或快捷键。尽量限制在一两句短句内。可用 `text` 和 `supporting-text` 插槽插入标记以替换对应内容，`content` 插槽替换整个内容区，`tail` 插槽替换箭头。

## 变体

### 外观

`appearance` • 默认值 `dark` • [参考](#属性)

`appearance` 控制外观。默认的 `dark` 采用高对比度深色面板，在各种背景上都清晰可见。`light` 使用无边框的浅色面板，适合深色遮罩或彩色背景，在浅色背景上则缺乏对比。

:::example {id="smart-components/tooltip/appearance" label="浅色和深色面板"}
:::

所有工具提示采用同一尺寸，与触发控件大小无关：文字字号/行高为 12/16 px，内边距为 4 × 8 px。旧属性 `size` 不影响外观；在 2027-01-01 前，非 `1/3` 值会记入 `SF.deprecations`。

### 箭头位置

`arrow` • 默认值 `none` • [参考](#属性)

`arrow` 通过箭头表明触发元素位于哪一侧。`bottom-center`、`bottom-inline-start`、`bottom-inline-end` 位于面板底边；`top-center` 位于顶边；`inline-start`、`inline-end` 位于行首或行末。默认的 `none` 隐藏箭头。

:::example {id="smart-components/tooltip/arrow" label="各种箭头位置"}
:::

## 行为

### 元素旁的工具提示

触发元素负责在悬停和获得焦点时显示工具提示。[图标按钮](/zh-hans/smart/actions/icon-buttons/#属性)可通过 `tooltip` 属性直接以 Framework 工具提示显示自己的名称，无须额外标记。为其他触发元素编写提示时，可采用[工具提示示例](/zh-hans/components/overlays-media/tooltip/)中的 `sf-tooltip` 类，并用 `data-tooltip` 和 `aria-describedby` 建立关联。

## 无障碍

- 工具提示是元素名称的补充。图标按钮应使用 `aria-label` 指定名称，并使用 `aria-describedby` 关联提示说明。
- 控制面板显示的组件负责设置关联：在面板上使用 `role="tooltip"`，并在触发元素的 `aria-describedby` 中引用面板的 `id`。
- 面板不获取焦点。含有链接、按钮或字段的交互内容应放在[弹出面板](/zh-hans/smart/overlays/popover/)或对话框中。
- 工具提示不是由触发元素控制的弹出窗口，无需在触发元素上设置 `aria-expanded` 或 `aria-haspopup`。
- 箭头仅用于装饰，对屏幕阅读器隐藏。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `appearance` | 字符串 | `dark` | `light`, `dark` | 工具提示外观：dark 使用反色面板，是默认的普通提示；light 使用略微抬高的浅色面板。 |
| `size` | 字符串 | `1/3` | `1/3`, `1/2`, `1`, `2`, `3` | 旧尺寸属性不影响显示（C160 (3)，兼容至 2027-01-01）。所有提示都使用字号/行高 12/16、内边距 4 × 8。除 `1/3` 外的值会记入 `SF.deprecations`。 |
| `arrow` | 字符串 | `none` | `none`, `top-center`, `bottom-center`, `inline-start`, `inline-end`, `bottom-inline-start`, `bottom-inline-end` | 箭头的逻辑位置。 |
| `text` | 字符串 | 空 | — | 简短的主要说明。 |
| `supporting-text` | 字符串 | 空 | — | 可选的补充说明。 |
| `shortcut` | 字符串 | 空 | — | 按钮快捷键，例如 mod+b 或 shift+/。使用 kbd 组件的低强调键帽显示在标签之后。 |

#### 通用属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `template` | 字符串 | `default` | — | 模板名称。 |
| `root-class` | 字符串 | 空 | — | 面板的自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染的元素添加自定义样式，例如 `max-width: 20rem`。 |

每个 HTML 属性都有对应的驼峰式元素属性，例如 `icon-start` 对应 `iconStart`。例外是 `template`，其元素属性名为 `templateName`。

### 方法

没有公开方法。

### 事件

没有专属事件。基础元素的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

### 组件信息

|  |  |
| :--- | :--- |
| 标签 | `<sf-tooltip>`，契约 `smart.tooltip`，版本 `1.5.5` |
| 发行版本 | Framework 版本 `ui-da57c86bfa12` |
| [可用程度](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 已发布，并已在产品中使用。 |
| 代码加载前 | 没有占位视图。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 屏幕阅读器将其识别为工具提示，名称由组件提供。按 `Esc` 关闭已打开的提示，焦点保持原位。 |
| 源文件 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/tooltip` |
| 类名规则 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-tooltip` |

## 另请参阅

- [工具提示的 CSS 类](/zh-hans/components/overlays-media/tooltip/)：在悬停和聚焦时显示提示。
- [弹出面板](/zh-hans/smart/overlays/popover/)：用于包含交互内容的浮层。
