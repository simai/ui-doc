---
title: "关闭按钮"
description: "用叉号按钮关闭窗口、面板或消息。"
---

# 关闭按钮

:badge[sf-button-close]{variant=outline scheme=on-surface size=1/2} :badge[1.4.7]{variant=outline scheme=on-surface size=1/2}

关闭按钮适用于窗口、侧栏、通知、提示条、标签、清空字段和照片预览。`<sf-button-close>` 是可通过键盘聚焦的按钮，支持 Enter 和空格，默认无障碍名称为页面语言中的“关闭”。页面可监听按钮的 `click`。叉号的线宽始终为 2 px，小号按钮上也清晰可见。

对于不使用 JavaScript 的静态标记，请参阅基于 CSS 类的[关闭按钮](/zh-hans/components/actions/close/)。

## 示例

:::example {id="smart-components/close/overview" label="关闭按钮" preview=inline}
:::

```html
<!-- 窗口、面板、通知或提示条 -->
<sf-button-close aria-label="关闭通知"></sf-button-close>
<!-- 标签、清空字段或移除行内项目 -->
<sf-button-close appearance="plain" scheme="on-surface-variant" aria-label="清除搜索"></sf-button-close>
<!-- 叠放在照片或视频上 -->
<sf-button-close appearance="media" size="1" aria-label="关闭预览"></sf-button-close>
```

## 适用场景

- **关闭窗口、面板或消息，或移除标签**时使用 `<sf-button-close aria-label="…">`。元素本身就是按钮，并提供大小合适的叉号。
- **在自定义按钮内嵌套叉号的旧写法**（`<button class="sf-icon-button …"><sf-button-close>`）仍然有效。内层元素只显示叉号，名称和点击操作由外层按钮提供。建议将名称直接设置在组件上：`<sf-button-close aria-label="…">`。
- **删除数据时使用垃圾桶图标按钮。** 叉号表示关闭或隐藏。

## 外观设置

### 外观

`appearance` · 默认值 `ghost` · [属性参考](#属性)

| 外观 | 呈现方式 | 适用场景 |
|:---|:---|:---|
| `ghost` | 叉号继承周围的颜色，悬停时显示背景 | 窗口、面板、通知和卡片 |
| `plain` | 无背景；悬停时叉号变深，聚焦时周围出现焦点环 | 标签、清空字段和行内的“移除”操作 |
| `media` | 深色半透明圆形背景搭配白色叉号，两种主题下外观相同 | 叠放在照片或视频上 |

`radius="rounded"` 让 `ghost` 样式的背景呈圆形，可与相邻的圆形图标按钮保持一致。在彩色横幅或色块上使用 `backdrop="color"`，叉号会继承横幅的文字颜色。

:::example {id="smart-components/close/appearance" label="ghost、plain 和 media" preview=inline}
:::

### 尺寸

`size` · 默认值 `1/3` · [属性参考](#属性)

关闭按钮使用控件尺寸阶梯：`1/3`、`1/2`、`1`、`2` 和 `3` 在桌面端分别为 28、32、40、48 和 56 px，手机上分别为 24、28、36、44 和 52 px。这与相同尺寸的 `sf-button-icon` 以及 `sf-button` 的高度一致。默认尺寸 `1/3` 为 28 px。与尺寸为 `1` 的按钮并排时，使用 `size="1"`。

:::example {id="smart-components/close/sizes" label="尺寸" preview=inline}
:::

`height` 可独立于尺寸设置高度，与 `sf-button` 一样支持 `low`、`default`、`high` 和 `highest`。按钮保持正方形，叉号大小不变。省略 `size` 的 `<sf-button-close height="low">` 高 32 px，在紧凑区域和手机上为 28 px，与通知的关闭按钮一致。

## 无障碍

`<sf-button-close>` 在 `Tab` 顺序中是一个按钮，可按 `Enter` 或空格触发。省略 `aria-label` 时，它使用页面语言中的“关闭”作为名称。同一屏幕有多个关闭按钮时，名称应说明关闭对象，例如“关闭通知”。所有外观样式下，`disabled` 都会将叉号置灰。

嵌套在原生按钮中时，此元素仅作为图标，不获得焦点，并对读屏软件隐藏。名称和点击行为都由外层按钮提供。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 值 | 说明 |
|:---|:---|:---|:---|:---|
| `size` | 字符串 | `1/3` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7` | 尺寸按控件阶梯计算。按钮外框与图标按钮相同（1/3 为 28 px，1/2 为 32，1 为 40，2 为 48，3 为 56；手机上分别为 24、28、36、44、52），叉号按对应档位缩放。1/4 和 4–7 仅指定图标大小，按钮使用最近的外框档位。所有尺寸的线宽均为 2 px。 |
| `height` | 字符串 | `default` | `low`, `default`, `high`, `highest` | 高度规则与 sf-button 和 sf-button-icon 相同。size 确定叉号大小及外框尺寸档位，height 从该档的 low、default、high、highest 四种高度中选择；外框始终为正方形，叉号大小保持不变。尺寸 1 在桌面端有 32/40/48/56 px 四档，在手机上为 28/36/44/52 px。只设置 height 时按尺寸 1 计算，在紧凑布局下降一档。因此，适合关闭通知的 `<sf-button-close height="low">` 在桌面端为 32 px，在紧凑区域和手机上为 28 px。显式指定的 size 在紧凑区域也会下降一档，通过 data-sf-density="normal" 可恢复常规档位。两者均省略时使用 1/3。若嵌套在外层按钮中，此元素只显示叉号，height 不生效。不支持的值按 default 处理。 |
| `appearance` | 字符串 | `ghost` | `ghost`, `plain`, `media` | 叉号外观（C14）。默认值 `ghost` 使用周围的文字颜色，悬停或按下时显示由 `radius` 决定形状的背景。`plain` 不显示背景，悬停时叉号变深，聚焦时显示焦点环，适合标签、清空字段和行内移除操作。`media` 用于照片和视频上方，始终显示深色半透明圆形背景和白色叉号。 |
| `radius` | 字符串 | `default` | `default`, `rounded` | `ghost` 的背景形状，可与相邻图标按钮保持一致：`default` 为圆角方形，`rounded` 为圆形。`plain` 没有背景，`media` 始终为圆形。 |
| `scheme` | 字符串 | `on-surface` | `on-surface`, `on-surface-variant` | 叉号使用文字颜色或更柔和的色阶；悬停时恢复 `on-surface`。`media` 的叉号始终为白色。 |
| `backdrop` | 字符串 | `surface` | `surface`, `color` | 叉号所在的背景。默认的 `surface` 适用于页面、卡片和窗口。`color` 适用于彩色横幅或色块，叉号继承文字颜色，交互背景使用同色的 8 / 12 状态层级。 |
| `disabled` | 是/否 | 否 | — | 禁用按钮。叉号使用禁用颜色，不显示背景，也无法通过 Tab 聚焦。 |
| `aria-label` | 字符串 | 空 | — | — |

#### 所有组件共用的属性

| 属性 | 类型 | 默认值 | 值 | 说明 |
|:---|:---|:---|:---|:---|
| `template` | 字符串 | `default` | — | 渲染模板名称，内置模板为 `default`。 |
| `root-class` | 字符串 | 空 | — | 为渲染出的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染出的元素添加自定义样式，例如 `max-width: 20rem`。 |

每个属性都对应同名的 camelCase 元素属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的元素属性名为 `templateName`。

### 方法

没有公开方法。

### 事件

没有专用事件。基础元素的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

### 组件信息

| | |
|:---|:---|
| 标签 | `<sf-button-close>`，契约 `smart.button-close`，版本 `1.4.7` |
| 发行版本 | Framework 发行版 `ui-da57c86bfa12` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：已编写文档并通过专门的场景检查，尚未在产品中验证，后续版本可能变更。 |
| 代码加载前 | 没有占位元素。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 读屏软件将其识别为按钮。建议提供标签或 `aria-label`。支持 `Tab`、`Enter` 和空格。 |
| 源文件 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/button-close` |
| 类名规则 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-button-close` |

## 另请参阅

- [图标按钮](/zh-hans/smart/actions/icon-buttons/)：用图标执行其他操作。
- [模态窗口](/zh-hans/smart/overlays/modal/)：带有关闭按钮的窗口。
- [基于 CSS 类的关闭按钮](/zh-hans/components/actions/close/)：在静态标记中使用相同的叉号。
- 界面配方：[网站首屏与推广内容](/zh-hans/recipes/decorate/hero-and-promo/)
