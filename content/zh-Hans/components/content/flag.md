---
title: "旗帜"
description: "在所有系统中，以单个样式图片的形式显示国家旗帜。"
profile: reference
---

# 旗帜

:badge[sf-flag]{variant=outline scheme=on-surface size=1/2} :badge[1.3.0]{variant=outline scheme=on-surface size=1/2}

旗帜以图片形式显示国家：在电话字段、国家列表、价格或地址旁边。请使用图片代替 emoji 旗帜：emoji 会使用系统字体，不同系统中旗帜外观可能不同，而在某些系统（如 Windows）中则会显示两个字母。图片集在各处的显示效果完全一致。

## 示例

:::example {id="components/flag/overview" label="国家旗帜"}
:::

## 标记结构

上方示例展示了最简标记：空的 `<span class="sf-flag sf-flag--rect" data-country="ru">`。

- `data-country`为由 ISO 3166-1 alpha-2 规定的两位字母国家代码，大小写不敏感。脚本将在元素中插入图片 `<img>`。
- 形式类 `sf-flag--rect` 或 `sf-flag--circle` 选择配方文件和比例；没有它，脚本将使用矩形。
- `data-alt` 为图片提供文本替代内容；没有它，则视为装饰性元素（参见「无障碍」）。
- `data-lazy="false"` 立即加载文件。默认情况下，当标志接近屏幕时会加载文件：长列表国家不会为了可见性而加载所有文件。
- `data-flag-base` 在元素或其任意祖先上设置一组属性。它重复 Framework 的布局：`<数据库>/rect/<代码>.svg`、`<数据库>/circle/<代码>.svg` 和 `<数据库>/index.json`，并包含每种形式的代码列表。若没有该属性，则路径从 Framework 运行时获取。

## 变体

### 形状

`sf-flag--rect`、`sf-flag--circle` · [参考](#类名)

`sf-flag--rect`为28×20 的矩形，是表单、列表和表格字段的默认形状。`sf-flag--circle`为24×24 的圆形，位于头像旁边，此时整体形状更为重要。国旗为独立图形，而非裁剪的矩形：尼泊尔保留旗帜的完整形态，新加坡为带有星标的半圆形。因此形状由类决定，而非 `border-radius`。如果代码中没有对应形状的文件，脚本将显示其他形状并更改类。

每组形式包含 247 个代码。其中 37 个由 [flag-icons](https://github.com/lipis/flag-icons)（MIT 许可）构建，并映射到组件配色方案；其圆形版本是从矩形版本中裁剪出来的。版权说明位于 `flags/index.json` 组件中。

:::example {id="components/flag/shapes" label="矩形和圆形旗帜"}
:::

### 尺寸

高度由公共变量 `--sf-flag-size` 定义，宽度则根据形状比例计算得出。默认情况下，矩形旗帜的高度为文本行高度的 1/2（20 px，手机端及紧凑区域为 16 px），圆形旗帜为文本行高度的 1（24 px，紧凑区域为 20 px）。元素的尺寸应从刻度级的层级中获取，例如 `var(--sf-text-height-1)`，并将其赋值给元素或其所在层。旧名称 `--sf-flag--size` 仍可读取。

:::example {id="components/flag/sizes" label="旗帜的尺寸"}
:::

## 状态

### 无图片

只要文件未上传或代码未指定，该元素将保持大小并显示中性背景：图片加载时，行不会跳动。

:::example {id="components/flag/state-empty" label="无图片的旗帜"}
:::

## 无障碍

- 没有 `data-alt` 图片获得 `aria-hidden="true"` 和空的 `alt`：屏幕阅读器会跳过它。当国家名称或代码相邻书写时，这种情况是正确的。
- `data-alt` 国家名称仅在图片本身不传达含义时才需标注，例如与电话区号一同出现时。
- 旗帜表示国家，而非语言：一种语言可能对应多个国家，一个国家也可能使用多种语言。旗帜旁边标注国家名称，而在语言切换器中则标注该语言的名称（`lang` 在标签上）。
- 圆角与细边框遵循主题：颜色 `--sf-outline-variant` 的边框不会让白色旗帜与页面融为一体。

:::example {id="components/flag/accessibility" label="带标签文字的旗帜"}
:::

## JavaScript

脚本在页面加载时连接标志，并连接后续添加的标志。对象 `SF.Flag` 与组件脚本一同出现；Loader 在页面中发现 `.sf-flag` 时会加载它。组件不会发送事件。

- `SF.Flag.render(element)`为重新绘制旗帜。脚本本身不会检测到 `data-country` 或形式的变更：变更后请调用 `render`。
- `SF.Flag.mount(element)` 和 `SF.Flag.mountAll(root)`为启用 `root` 内部的标志或所有标志，并考虑懒加载。

名称 `SF.flag` 指向同一对象。

```js
const flag = document.querySelector('#phone-country');
flag.dataset.country = 'de';
SF.Flag.render(flag);
```

## 类名

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-flag` |
| 修饰类 | `sf-flag--circle`, `sf-flag--rect` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

### 配置

以下变量用于配置组件。变量名称保持稳定，与属性一样，重命名或删除前会在变更日志中提前公告。Framework 不会为它们赋值，因此可以直接在组件上（`.sf-flag`）或任意祖先元素上设置。它们控制默认外观，悬停、聚焦、按下、禁用和错误等状态会覆盖默认样式，保持清晰可辨。

| 变量 | 作用 | 默认值 |
| :--- | :--- | :--- |
| `--sf-flag-size` | 旗帜高度，梯子长度（var(--sf-icon-size-3)）；宽度应遵循形状比例。默认为图案自身尺寸：矩形为 20（28×20），圆形为 24。 | `var(--sf-icon-size-2)` |
| `--sf-flag-radius` | 矩形的角度半径；如果变量未指定，则圆保持为圆形。 | `var(--sf-radius--ui)` |
| `--sf-flag-outline-color` | 一条微妙的界限，将白旗与白页区分开来。 | `var(--sf-outline-variant)` |
| `--sf-flag-outline-width` | 这条线的厚度是在图像边界内绘制的。 | `var(--sf-px)` |
| `--sf-flag-placeholder-color` | 填充内容，用于在旗帜文件加载期间保持旗帜位置。 | `var(--sf-surface-container)` |

```css
.sf-flag {
  --sf-flag-radius: 0;
}
```

### 组成结构

其余变量供组件内部使用，由修饰类赋值、由组件的各个部分读取。名称和实现可能随版本变化，项目不应直接设置。默认值来自区块的基础规则（`.sf-flag`）；未提供默认值时，仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-flag--default-size` | 未指定，由修饰类设置，例如 `.sf-flag--circle`：`var(--sf-text-height-1)` | `--sf-flag--height` |
| `--sf-flag--height` | `var(--sf-flag-size, var(--sf-flag--size, var(--sf-flag--default-size, var(--sf-text-height-1/2))))` | `vertical-align`, `height`, `block-size`, `width`, `inline-size` |
| `--sf-flag--outline-color` | `var(--sf-flag-outline-color, var(--sf-outline-variant))` | `outline` |
| `--sf-flag--outline-width` | `var(--sf-flag-outline-width, var(--sf-px))` | `outline`, `outline-offset` |
| `--sf-flag--radius` | `var(--sf-flag-radius, var(--sf-radius--ui))` | `border-radius` |

## 另请参阅

- [国家和地区代码](/zh-hans/components/forms/country-code/)
