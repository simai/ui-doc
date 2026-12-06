---
title: "颜色"
description: "选择 SIMAI Framework 调色板中的颜色、产品已有的颜色或自定义颜色；也可恢复继承色，或根据品牌色生成网站主题。"
---

# 颜色

:badge[sf-input-color]{variant=outline scheme=on-surface size=1/2} :badge[1.20.4]{variant=outline scheme=on-surface size=1/2}

颜色字段以色样和颜色代码展示当前选择。点击后打开 SIMAI Framework 颜色选择器，其中包括带名称的调色板、产品已有的颜色、最近使用的自定义颜色，以及可选择其他颜色的“自定义”面板。适合设置标签颜色、图表数据系列颜色和网站外观。在页眉或“外观”设置页中，还可选择用于生成主题的品牌色。

## 示例

:::example {id="smart-components/color/overview" label="效果" preview=sandbox log="change sf-field-reset" log_console=true log_open=false}
:::

## 标记

为字段设置标签；用于表单时还要提供字段名称：

```html
<sf-input-color name="accent" label="强调色" value="blue"></sf-input-color>
```

`label` 在字段上方显示标签，与其他表单字段一致，也是屏幕阅读器使用的名称。表格行或面板中不显示标签时，请通过 `aria-label` 命名。`value` 表示选中的颜色，可以是调色板名称（如 `blue`、`green`）或自定义颜色代码 `#rrggbb`。简写 `#rgb` 会展开为完整的小写形式存储。

## 变体

### 外观

`appearance` · 默认值 `bordered` · [属性参考](#属性)

外观决定色样的边缘：`bordered`（默认）使用细边线，`outlined` 使用较明显的字段边框，`plain` 无边框。色块始终位于边界内，因此三种外观仅边缘不同。

:::example {id="smart-components/color/appearance" label="色样外观"}
:::

### 尺寸

`size` · 默认值 `1` · [属性参考](#属性)

尺寸沿用表单字段档位 `1/3`、`1/2`、`1`、`2`、`3`。选择与相邻字段相同的档位，使它们对齐。

:::example {id="smart-components/color/sizes" label="1/2、1 和 2 三种尺寸"}
:::

### 调色板与自定义颜色

`palette`、`custom` · 两者默认均为 `true` · [属性参考](#属性)

选择器默认打开带名称的 SIMAI Framework 调色板。调色板颜色以跨语言通用的名称（如 `blue`）存储，实际色调由主题选择。例如相同的“蓝色”在深色主题中更亮，因此使用该颜色的标签在两种主题下均清晰可读。

“自定义”可选择任意颜色，提供饱和度与亮度面板、色相滑条、吸管（浏览器支持时）及颜色代码行。可选择 Hex、RGB、HSL 或 HSB 格式并输入代码。自定义色将加入“最近使用的自定义颜色”。

`custom="false"` 仅保留调色板，适合无需自定义颜色的标签或图表系列。`palette="false"` 隐藏调色板，打开选择器时直接进入“自定义”。

:::example {id="smart-components/color/palette" label="仅使用调色板，或同时允许自定义颜色"}
:::

### 产品配色

`swatches` · [属性参考](#属性)

选择器第一行显示产品已有的颜色，用户可直接选择。使用逗号分隔各项，每项可为 `#hex`、`#hex|名称` 或调色板名称，例如 `#3375d9|蓝色, green|绿色`。名称可包含空格。

示例中的每个图表系列都使用独立的颜色字段。选择产品颜色或自定义颜色后，对应系列的柱形会随之变色。

:::example {id="smart-components/color/swatches" label="图表系列的颜色" preview=sandbox}
:::

### 透明度

`alpha` · 默认值 `false` · [属性参考](#属性)

启用 `alpha` 后，自定义颜色增加透明度滑条及以百分比表示的不透明度输入框，颜色值可以是 `#rrggbbaa`。半透明色样一分为二：左侧显示完全不透明的颜色，右侧在棋盘格上显示实际效果，便于辨别浅色的色相。

无 `alpha` 半透明代码会失去透明度并保留颜色。

:::example {id="smart-components/color/alpha" label="带有透明度的颜色"}
:::

### 主题色

`variant` · 默认值 `field` · [属性参考](#属性)

`variant="theme"` 只显示代表当前颜色的圆点，适合页眉。点击圆点会打开相同的选择器，不显示额外文字。拖动调整颜色时，主题实时重新生成；确认选择后保存该颜色。

设置 `clearable` 后，圆点旁会出现第二个按钮“恢复初始主题色”，将主题恢复为此字段修改前的颜色；若网站未自定义颜色，则恢复 SIMAI Framework 的主题色。

:::example {id="smart-components/color/theme" label="网站页眉主题颜色"}
:::

### 品牌色

`variant`、`target` · [属性参考](#属性)

`variant="brand"` 用于“外观”设置页。字段下方逐条显示颜色检查结果，例如按钮文字对比度较低、颜色接近错误色或灰色，或按钮将采用更亮或更暗的色调。主题更新方式与圆点相同。

品牌色控制主题的四组调色板以及页眉和封面的填充色（`--sf-brand`、`--sf-on-brand`），错误、警告、成功和信息等状态色保持独立。`target` 是应用主题的区域的 CSS 选择器，例如可将主题仅应用于设置页预览区，使后台其余部分保留原色。省略 `target` 时作用于整页。`theme` 和 `brand` 的值始终是不含透明度的颜色代码。

根据单个颜色生成调色板的过程见[调色板](/zh-hans/guide/colour/palettes/#如何从单一颜色推导调色板)。

:::example {id="smart-components/color/brand" label="品牌色与页眉中的色点" preview=sandbox log="change" log_open=false}
:::

## 状态

### 继承的颜色

`value`、`inherited-value`、`clearable` · [属性参考](#属性)

尚未选择颜色时，使用来自主题或上级设置的颜色。通过 `inherited-value` 指定该颜色，`value` 保持为空。字段在继承色旁标记“继承”，避免与显式选中的同色值混淆。主题变化时，只有继承色会随之变化。

设置 `clearable` 后，当前颜色旁显示“恢复继承色”图标；品牌色（`variant="brand"`）中显示为“恢复 SIMAI 颜色”。此图标与文本框内的清空或显示密码图标一样没有底色，默认使用说明文字颜色，悬停时使用正文颜色，用键盘聚焦时焦点环环绕图标。主题圆点（`variant="theme"`）的重置按钮位于字段外并保留底色。重置前触发可取消的 `sf-field-reset` 事件，调用 `preventDefault()` 可保留当前颜色。也可通过 `clear()` 执行重置。

:::example {id="smart-components/color/state-inherited" label="继承的颜色"}
:::

### 错误

`invalid`、`error-message`、`hint` · [属性参考](#属性)

`hint` 是字段下方的说明。启用 `invalid` 时，边框和下方线条使用错误颜色，说明由 `error-message` 取代。

:::example {id="smart-components/color/state-invalid" label="说明和错误"}
:::

### 禁用

`disabled` · [属性参考](#属性)

禁用的字段仍显示颜色，但无法打开选择器。

:::example {id="smart-components/color/state-disabled" label="不可用字段"}
:::

## 行为

### 颜色选择面板

点击色样，或聚焦字段后按 `Enter` 或 `Space` 打开选择器。方向键、`Home` 和 `End` 在颜色之间移动；`Enter` 和 `Space` 确认选择；`Escape` 关闭而不选择。选择调色板颜色或产品颜色会立即关闭选择器。可在[调色板与自定义颜色](#调色板与自定义颜色)示例中尝试。

色样（`choose-label`）和重置按钮（`clear-label`）的文字默认跟随页面语言，也可自行指定。

### 值与事件

在颜色面板或滑条上拖动时，组件会在每一步触发可冒泡的 `input`。颜色确定后触发一次 `change`，包括选择调色板色或产品色、松开滑条、离开代码框或按 `Enter` 确认，以及恢复继承色。两个事件包含相同的 `event.detail`：

| 字段 | 内容 |
|:---|:---|
| `value` | 调色板名称或颜色代码；空字符串表示恢复继承色 |
| `name` | 属性值 `name` |
| `theme`, `variables`, `css`, `checks` | `theme` 和 `brand` 已选定颜色时：主题、主题变量、适用于 `:root` 的 CSS 规则，以及颜色检查结果 |

[品牌色](#品牌色)示例会记录这些事件。`setValue(value)` 以与用户操作相同的方式指定颜色，颜色变化时触发 `change`；`clear()` 等效于 `setValue('')`。

### 表单中的值

设置 `name` 后，组件会在表单中添加该名称的隐藏字段。它的值为选中的颜色；使用继承色时为空字符串，因此无需额外代码即可提交“未设置”。可在页首示例中尝试。

```js
const accent = document.querySelector('sf-input-color[name="accent"]');
accent.addEventListener('change', (event) => {
  saveTheme({accent: event.detail.value || null});
});
```

### 通过代码设置主题

品牌色只需保存一次。即使后续页面不再显示颜色字段，
也可使用 `change` 事件的 `detail` 中的 `css`，其中包含完整的主题规则。将它保存在
网站 CSS 中（按约定放入 `@layer project`），主题就能应用到每个页面。

代码中也可以进行相同计算：使用 `theme` 或 `brand` 颜色字段时，页面会同时加载 `SF.ThemePalette`。

```js
const theme = SF.ThemePalette.themeFromColor('#2e7d32');
const css = SF.ThemePalette.themeToCss(theme, ':root');
```

| 函数 | 说明 |
|:---|:---|
| `themeFromColor(color, options)` | 主题为颜色 `#rgb` 或 `#rrggbb` |
| `themeFromHct({hue, chroma}, options)` | 主题色调和饱和度 |
| `colorToHct(color)` | 如何读取颜色：`{hex, hue, chroma, tone}` |
| `themeVariables(theme)` | 主题变量 `{名称: 值}`，包括色调和半透明色阶 |
| `themeToCss(theme, selector)` | CSS 规则中具有相同变量的 selectors，默认值为 `:root` |
| `applyTheme(theme, target)` | 将变量写入内置样式 `target` 并返回一个用于移除它们的函数 |

服务器或项目构建也可调用 SIMAI Framework 源码中的同一函数，
代码位于公开仓库的 `src/core/js/theme-palette.js`：
[`simai/ui-source`](https://github.com/simai/ui-source)。HCT 模型来自 Google 的 `material-color-utilities` 软件包，采用 Apache-2.0 许可证。

## 无障碍

- 字段 — 一组；其名称是 `label`，没有可见标签的是 `aria-label`。
- 色样是按钮：按 `Tab` 聚焦，按 `Enter` 或 `Space` 打开选择器，按 `Escape` 关闭。
- 字段内的重置图标是当前值之后的下一个 `Tab` 停靠点。其名称和提示为“恢复继承色”，品牌色字段则为“恢复 SIMAI 颜色”。可通过 `clear-label` 自定义。
- 颜色选择器中的按钮都有名称，如“蓝色”或“自定义颜色 #1f6feb”，选中的颜色带有标记。饱和度面板、色相和透明度滑条会以文字描述当前值，例如“色相 210°”和“不透明度 50%”。
- `brand` 下方以普通文本显示颜色检查结果。屏幕阅读器会随字段一同朗读。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
|:---|:---|:---|:---|:---|
| `size` | 字符串 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | 字段尺寸档位与 sf-input 一致（1/3、1/2、1、2、3），使颜色字段能够与旁边的文本输入框对齐。 |
| `appearance` | 字符串 | `bordered` | `bordered`, `outlined`, `plain` | 字段中色样的边缘样式：bordered 为细线（outline-variant），outlined 为较明显的字段边框，plain 无边框。色块位于边缘内，三种外观可清楚区分。 |
| `variant` | 字符串 | `field` | `field`, `theme`, `brand` | 元素形态。field 是标准尺寸的颜色字段（含色样、值和箭头），点击后打开 Framework 颜色选择器。theme 只显示当前颜色的圆点，如页眉中的控件；它打开正常大小的选择器，不带文字和主题行。brand 是“外观”设置页的字段，在下方逐条显示核心 themeChecks 的结果。theme 和 brand 会在调整品牌色时通过 SF.ThemePalette 实时更新 target 上的主题，包括四组动态调色板（不含状态色）及页眉和封面的品牌填充色 --sf-brand、--sf-on-brand，并在确认时确定主题。它们的值始终为不含透明度的颜色代码。 |
| `target` | 字符串 | 空 | — | 适用于 theme 或 brand。CSS 选择器指定在哪个元素的 style 中设置主题变量，例如仅应用设置页的预览区，使后台保留自己的配色。留空时使用文档根元素。选择器无匹配时不应用主题。 |
| `swatches` | 字符串 | 空 | — | 以逗号分隔已有产品颜色，每项可为 #hex、#hex\|名称 或调色板名称（blue\|名称）。名称可含空格。未命名部分可用空格列出多个颜色。它们显示在调色板第一行，用户可直接选择品牌色。 |
| `palette` | 布尔值 | 是 | — | 控制调色板选项卡是否显示静态调色板的十六种颜色。颜色以跨语言通用的名称（如 blue）存储，字段显示本地化名称，色调由主题选择（浅色主题 50，深色主题 70）。palette="false" 只显示产品色样或“自定义”。 |
| `custom` | 布尔值 | 是 | — | 控制是否提供“自定义”颜色面板，包括颜色区域、浏览器支持的吸管、色相滑条及底部的“代码 \| 应用”行。`custom="false"` 仅保留调色板，适合任务标签和图表系列。没有调色板时始终提供“自定义”。 |
| `alpha` | 布尔值 | 否 | — | 允许自定义颜色带有透明度。显示透明度滑条和百分比输入框，值可为 #rrggbbaa。未启用时，半透明代码保留原色但去除透明度，最近使用的半透明色不会显示。 |
| `clearable` | 布尔值 | 否 | — | 允许将选中颜色恢复为继承色。在 `theme` 形态下，第二个按钮会恢复页面修改前的主题；若未自定义，则恢复 SIMAI Framework 颜色。 |
| `disabled` | 布尔值 | 否 | — | — |
| `readonly` | 布尔值 | 否 | — | 只读颜色字段与 sf-input 的 `readonly` 一致。色样和名称或代码使用正文色，边框使用区域线条（`outline-variant`），不提供箭头、弹窗或重置按钮。字段不单独进入 Tab 顺序，屏幕阅读器将“名称：值”一同朗读，并随表单提交该值。记录卡片的查看模式（`module.smart-field-renderers`）按此方式显示颜色。`disabled` 表示暂不可用。 |
| `name` | 字符串 | 空 | — | 表单中的字段名。隐藏 input 以此名提交值，使用继承色时值为空。 |
| `label` | 字符串 | 空 | — | 行上方的可见标签，与 `sf-input` 相同，也作为颜色选择字段的名称。如需仅提供无障碍名称，请使用 `aria-label`。 |
| `hint` | 字符串 | 空 | — | 字段提示，类似于 sf-input：标签字体大小比字段文本小一档。 |
| `help` | 字符串 | 空 | — | 标签文字后显示“?”帮助标记（sf-help-mark，样式 C133，位置见 C153 (8)），与 sf-input 的 `help` 相同。标记和标签比输入值小一档，标签行高度保持不变。标记的无障碍名称包含主题，例如“了解更多：<标签>”。说明为空或没有标签时不显示。 |
| `invalid` | 布尔值 | 否 | — | 错误状态：字段边框和字段下方的线采用错误颜色。 |
| `error-message` | 字符串 | 空 | — | 字段出错时，错误消息取代下方的提示。 |
| `choose-label` | 字符串 | — | — | 色样上的文字。省略时使用页面语言的默认文案（英语为“Choose a colour”）。 |
| `clear-label` | 字符串 | — | — | 恢复继承色的元素上的文字。省略时使用页面语言的默认文案。`variant` 为 `theme` 时使用恢复主题色的文案，为 `brand` 时使用品牌文案（“恢复 SIMAI 颜色”）。 |
| `value` | 字符串 | 空 | — | 颜色值可以是跨语言通用的调色板名称（red、orange、amber、yellow、lime、green、teal、cyan、sky、blue、indigo、violet、purple、pink、brown、gray），也可使用自定义颜色 #rrggbb 或带透明度的 #rrggbbaa。#rgb 和 #rgba 会展开为小写的完整写法。空值表示尚未选择，使用继承色。theme 和 brand 存储颜色代码。 |
| `inherited-value` | 字符串 | 空 | — | 未选择颜色时生效的颜色，以继承色显示，与显式选择同一颜色的情形有别。主题更改后，继承色会随之更新。 |
| `inherited-text` | 字符串 | 空 | — | 未选择时替代值的文字。省略时使用页面语言的默认文案。 |
| `reset-label` | 字符串 | 空 | — | 恢复继承色按钮的无障碍名称，也可由 `clear-label` 提供。省略时使用页面语言的默认文案，例如“恢复继承色”（英语为“Reset to inherited”）。 |

#### 通用属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
|:---|:---|:---|:---|:---|
| `template` | 字符串 | `default` | — | 绘制元素的模板。 |
| `root-class` | 字符串 | 空 | — | 为渲染出的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染出的元素添加自定义样式，例如 `max-width: 20rem`。 |

每个属性都对应同名的 camelCase 元素属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的元素属性名为 `templateName`。

### 方法

| 方法 | 返回值 | 说明 |
|:---|:---|:---|
| `clear()` | 布尔值 | 返回继承的颜色；等同于 setValue("")。返回值是否已更改。 |
| `setValue(value: string)` | 布尔值 | 与用户选择颜色相同，设置并确认颜色：规范化后反映到 value，触发 input，与上次确认值不同时再触发 change。返回值表示颜色是否已改变。 |
| `resetToInherited()` | 布尔值 | 与重置按钮一样恢复继承值：先发出可取消的 `sf-field-reset`，再清除本地值并将焦点移回字段。没有可重置的值、字段禁用或只读、或事件被取消时，返回 `false`。 |
| `openPicker(options?: object)` | 布尔值 | 打开颜色选择器，默认显示当前值所属的选项卡，也可指定 {view: 'palette' \| 'own'}。传入 {anchor} 可将窗口定位在页面元素旁，关闭时将焦点返回该元素（如设置菜单行）。返回窗口是否已打开；字段禁用时返回 false。 |
| `closePicker(options?: object)` | 布尔值 | 关闭颜色选择器并将焦点返回按钮，除非设置了 {restoreFocus: false}。返回 true。 |

### 事件

事件在元素上触发并向上冒泡。事件名中的动词遵循[通用词汇表](/zh-hans/guide/smart-components/names/)。基类事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
|:---|:---|:---|
| `change` | `{ value: string, name: string, theme: object, variables: object, css: string, checks: array }` | 确认颜色后触发一次：选择色样、在颜色面板或滑条上结束拖动、移出代码框或按 Enter、完成滑条键盘操作或清空颜色时触发。不会在每次拖动时重复触发。携带颜色值和表单名称；空值表示恢复使用继承色。variant 为 theme 或 brand 且值非空时，还包含主题、主题变量（四组调色板和品牌填充色）、:root CSS 规则和检查结果，字段名与 sf-theme-generator 的事件一致。 |
| `input` | `{ value: string, name: string, theme: object, variables: object, css: string, checks: array }` | 颜色发生变化时触发，包括在面板或滑条上拖动的每一步、在代码框中键入可解析颜色的按键，以及每次 change 之前。携带颜色值和表单名称；variant 为 theme 或 brand 时，与 change 一样包含主题、变量、css 和检查结果。 |
| `sf-field-reset` | `{ tag: string, value: string, inheritedValue: string, name: string }` | 用户点击“恢复继承值”时触发。此事件由支持继承的字段共用，表单可统一监听并根据 `detail.tag` 区分字段。事件在清除值之前触发，`preventDefault()` 可保留原值。否则字段清除本地值，发出常规 `change`，重新显示继承值并获得焦点。 |

### 组件信息

| | |
|:---|:---|
| 标签 | `<sf-input-color>`，契约 `smart.input-color` 版本 `1.20.4` |
| 发行版本 | Framework 发行版 `ui-22467e65a6a9` |
| [就绪条件](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：已有说明并通过专用场景测试，尚未在产品中验证，后续版本可能变更。 |
| 代码加载前 | 代码加载期间，组件位置会显示块状占位元素（服务端输出 `data-sf-skeleton="block"`）。详见[代码加载前的占位框](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 屏幕阅读器将其读作一组，建议提供标签或 `aria-label`。支持 `Tab`、`Enter`、空格和 `Esc`。 |
| 源文件 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/input-color` |
| 类名规则 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-input-color` |

## 另请参阅

- [调色板](/zh-hans/guide/colour/palettes/) — 了解调色板颜色，以及如何从单个颜色生成主题调色板。
- [主题](/zh-hans/guide/colour/themes/) — 浅色和深色主题以及项目自己的主题。
- 示例方案：[外观设置：颜色与主题](/zh-hans/recipes/edit/brand-theme/)
