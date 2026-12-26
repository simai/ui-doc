---
title: "渐变"
description: "六种可直接使用的页面渐变，分别用于光晕、淡色衬底、醒目标签、封面、图片说明遮罩和边缘淡出。"
---

# 渐变

可在保持可读性的同时，用渐变装饰页面：在首屏后方添加光晕，为区段标题添加淡色衬底，突出套餐卡片，为缺少照片的封面提供占位背景，在图片说明下添加暗色遮罩，或让长文本的边缘淡出。每种效果使用一个 `gradient-<type>` 类，颜色来自调色板色阶和不透明度等级，会自动适应浅色与深色主题。渐变始终叠加在该区域的纯色背景上。

要使用自定义色标创建渐变，请参阅[渐变类型](/zh-hans/utilities/background/background-gradient-type/)和[渐变色标](/zh-hans/utilities/background/background-gradient-stops/)。

## 示例

### 六种效果

:::example {id="utilities/background/gradient" label="gradient-glow, -tint, -duo, -cover, -scrim, -fade"}
:::

### 颜色和方向

`gradient-color-<hue>` 设置主色，`gradient-to-<hue>` 设置第二种颜色，`gradient-dir-<side>` 设置方向。省略颜色时使用主题的 primary 和 tertiary。

:::example {id="utilities/background/gradient-colour" label="gradient-color-*, gradient-to-*, gradient-dir-*"}
:::

### 强度

透明效果（`gradient-glow`、`gradient-tint`）支持 8、12、16（默认）和 24 四个不透明度等级。文字下方请使用 8 或 12。

:::example {id="utilities/background/gradient-strength" label="gradient-strength-*"}
:::

### 图片说明

`gradient-scrim` 会逐渐压暗图片底部，使白色说明在各种照片上清晰可读；`gradient-scrim-plate` 则在较短的说明下方提供纯深色衬底。

:::example {id="utilities/background/gradient-scrim" label="gradient-scrim 和 gradient-scrim-plate"}
:::

## 工具类

| 类 | 效果 |
|:---|:---|
| `gradient-glow` | 在两个上角绘制柔和的半透明色斑，适合首屏和空状态 |
| `gradient-glow-spot` | 配合 `gradient-glow` 绘制一个圆形色斑（`--sf-gradient--spot-x`、`--sf-gradient--spot-y`、`--sf-gradient--spot-size`） |
| `gradient-tint` | 从边缘添加半透明色调，在 `--sf-gradient--tint-size` 指定的距离内淡出 |
| `gradient-duo` | 绘制两种色调之间的不透明过渡，内部文字、图标和按钮自动使用白色 |
| `gradient-cover` | 在同一色相内绘制浅色过渡（深色主题下为深色过渡），文字使用对应色调，适合占位封面 |
| `gradient-scrim` | 在图片说明下方添加渐暗遮罩，文字为白色 |
| `gradient-scrim-plate` | 配合 `gradient-scrim` 使用纯深色衬底代替渐变 |
| `gradient-fade` | 使用遮罩，让元素边缘在 `--sf-gradient--fade-size` 指定的范围内淡出 |
| `gradient-text` | 在文字字形内显示渐变 |
| `gradient-color-<hue>` | 主色可用 `primary`、`secondary`、`tertiary` 或调色板色相（`red` 至 `gray`）；`sf-hue-<hue>` 作用相同 |
| `gradient-to-<hue>` | 渐变的第二种颜色 |
| `gradient-strength-8`, `-12`, `-16`, `-24` | 透明效果的强度 |
| `gradient-dir-t`, `-tr`, `-r`, `-br`, `-b`, `-bl`, `-l`, `-tl` | 渐变方向 |

## 变量

| 变量 | 作用 |
|:---|:---|
| `--sf-gradient--angle` | 渐变角度，由 `gradient-dir-*` 类调整 |
| `--sf-gradient--strength` | 透明效果的强度，默认为 16 |
| `--sf-gradient--tint-size` | `gradient-tint` 的淡出距离 |
| `--sf-gradient--fade-size` | `gradient-fade` 的淡出宽度 |
| `--sf-gradient--scrim-ramp` | `gradient-scrim` 中渐变区域的高度 |
| `--sf-gradient--spot-x`, `--sf-gradient--spot-y`, `--sf-gradient--spot-size` | `gradient-glow-spot` 色斑的位置和尺寸 |

## 用法

| 用途 | 类 |
|:---|:---|
| 首屏、空状态 | `gradient-glow` |
| 区段标题、设置卡片 | `gradient-tint` |
| 醒目的套餐标签或行动号召 | `gradient-duo` |
| 无照片的封面、尺寸至少为 64 px 的占位图 | `gradient-cover` |
| 照片上的说明 | `gradient-scrim` |
| 提示被截断的文本还有更多内容 | `gradient-fade` |

```html
<section class="gradient-glow bg-surface-page p-6">…</section>
<div class="gradient-duo gradient-color-teal radius-2 p-4">…</div>
```

## 限制

- 渐变会设置 `background-image`，替换同一元素上的背景图像。请将照片放在 `gradient-scrim` 下方的独立元素中。
- 透明效果绘制在区域背景之上，应为元素设置纯色背景，如 `bg-surface-page` 或 `bg-surface-container`。
- 头像保持纯色外观；`gradient-cover` 用于尺寸至少为 64 px 的占位图。

## 相关内容

- [渐变类型](/zh-hans/utilities/background/background-gradient-type/)
- [渐变色标](/zh-hans/utilities/background/background-gradient-stops/)
- [背景颜色](/zh-hans/utilities/background/background-color/)
