---
title: "参考链接"
description: "显示链接及其路径、来源或其他简要说明。"
profile: reference
---

# 参考链接

:badge[sf-reference-link]{variant=outline scheme=on-surface size=1/2} :badge[1.4.3]{variant=outline scheme=on-surface size=1/2}

参考链接会显示带简要说明的跳转：路径、来源、记录标识符。整个卡片是可点击区域。对于无说明的普通文本链接，请使用 [链接](/zh-hans/components/navigation/link/)。

## 示例

:::example {id="components/reference-link/overview" label="参考链接带路径"}
:::

## 标记结构

上方示例展示了最简标记。各部分嵌套关系如下：`sf-reference-link` → `sf-reference-link__main` 包含图标 `sf-reference-link__icon` 和链接 `sf-reference-link__link`，随后是路径或记录编号 `sf-reference-link__meta`。之前的部分名称 `sf-reference-link-left` 和 `sf-reference-link-text` 也得以读取。

- 链接为实际的 `<a href>`；其点击区域扩展至整个卡片。
- 图标和说明不是必需的。图标为装饰性：`aria-hidden="true"`。
- 组件无需 JavaScript。

## 变体

### 尺寸

`sf-reference-link--size-1/2` · [参考](#类名)

未指定尺寸类时，链接显示为栏内卡片：路径或记录编号在名称下方单独显示一行，使用 1/2 级的次要文字色，与名称左侧对齐；较长的名称最多显示两行，随后以省略号截断。`sf-reference-link--size-1/2`、`--size-1` 和 `--size-2` 将链接和说明排列在同一行，并将间距和文字与同尺寸的字段对齐。

:::example {id="components/reference-link/sizes" label="参考链接的尺寸"}
:::

### 按文本行

`sf-reference-link--line-1/2` · [参考](#类名)

`sf-reference-link--line-1/2`、`--line-1` 和 `--line-2` 删除内部缩进，并将链接置于与同一层级文本高度对齐的同一行——用于文本中或列表内的链接。

:::example {id="components/reference-link/line" label="按文本行"}
:::

### 无边框

`sf-reference-link--plain` · [参考](#类名)

`sf-reference-link--plain` 删除边框、背景和缩进，并缩小文本中的超链接。在超链接已位于其边框内之处（如记录字段或表格单元格）使用它：若存在第二层边框，将被解读为独立的控件。此类位置请勿放置带箭头的图标。

:::example {id="components/reference-link/plain" label="带有边框和不带边框的链接"}
:::

### 在文本中

`sf-reference-link--inline` · [参考](#类名)

在 `<span>` 根元素上使用 `sf-reference-link--inline` 可将链接嵌入句子。它随正文换行并继承字号，没有边框或内边距。将图标和名称的第一个词放在 `sf-reference-link__start` 中，二者之间不加空格，可避免图标单独留在行末。正文中的名称 `sf-reference-link__label` 始终带下划线，编号 `sf-reference-link__number` 使用次要文字色且不换行。卡片和独立行中的链接仅在悬停或键盘聚焦时显示下划线。正文链接只有位于 `data-sf-visited="on"` 内时才使用已访问状态的颜色。

:::example {id="components/reference-link/inline" label="文本中的参考资料链接"}
:::

## 状态

悬停和点击卡片会自动显示：背景和边框会变色。

### 是否已删除或无访问权限

`sf-reference-link--gone` · [参考](#类名)

如果记录已被删除或无访问权限，则链接不存在：根节点显示 `sf-reference-link--gone`，图标为 `link_off`，名称后接的 `sf-reference-link__reason` 中会注明原因（“已删除”、“无访问权限”）。文字和图标采用淡化颜色。

:::example {id="components/reference-link/gone" label="远程记录和无访问权限的记录"}
:::

### 禁用

类 `disabled` 或 `aria-disabled="true"` 会隐藏卡片。请将 `<a>` 替换为无 `href` 的非交互元素：该类不会阻止链接的跳转。

:::example {id="components/reference-link/state-disabled" label="禁用"}
:::

### 焦点

按 Tab 键切换时，焦点环会覆盖整个卡片，而不仅限于链接文本。在示例中，焦点通过类 `focus-visible` 标记在链接上，CSS 会像 `:focus-visible` 一样读取该类。

:::example {id="components/reference-link/state-focus" label="焦点处的参考链接"}
:::

## 无障碍

- 链接文本说明了其指向的位置；说明中的路径不替代无障碍名称。
- 链接到新标签页获取 `rel="noopener"`，在文字之后添加 `<i class="sf-reference-link__tab sf-icon" aria-hidden="true">arrow_outward</i>` 和对眼睛不可见的单词 `sf-reference-link__tab-words` “(将在新标签页中打开)” 以供屏幕阅读器使用。智能组件会自行书写这些内容。
- 不可访问的链接——不是链接：没有 `href` 它不会获得焦点。
- 在高对比模式下，焦点环会使用系统高亮颜色。

## 类名

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-reference-link` |
| 组成部分 | `sf-reference-link-left`, `sf-reference-link-text`, `sf-reference-link__copy`, `sf-reference-link__icon`, `sf-reference-link__label`, `sf-reference-link__link`, `sf-reference-link__main`, `sf-reference-link__meta`, `sf-reference-link__number`, `sf-reference-link__reason`, `sf-reference-link__start`, `sf-reference-link__tab`, `sf-reference-link__tab-words` |
| 修饰类 | `sf-reference-link--copy`, `sf-reference-link--gone`, `sf-reference-link--inline`, `sf-reference-link--line-1`, `sf-reference-link--line-1/2`, `sf-reference-link--line-2`, `sf-reference-link--plain` |
| 尺寸 | `sf-reference-link--size-1`, `sf-reference-link--size-1/2`, `sf-reference-link--size-2` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

### 配置

以下变量用于配置组件。变量名称保持稳定，与属性一样，重命名或删除前会在变更日志中提前公告。Framework 不会为它们赋值，因此可以直接在组件上（`.sf-reference-link`）或任意祖先元素上设置。它们控制默认外观，悬停、聚焦、按下、禁用和错误等状态会覆盖默认样式，保持清晰可辨。

| 变量 | 作用 | 默认值 |
| :--- | :--- | :--- |
| `--sf-reference-link-background-color` | 卡片在空闲状态下的填充；在悬停、点击和关闭状态下的行为。 | `transparent` |
| `--sf-reference-link-border-color` | 卡片框在静止状态下的样式；在悬停和关闭状态具有不同的样式。 | `var(--sf-outline-variant)` |
| `--sf-reference-link-radius` | 卡片角的圆角。 | `var(--sf-radius--ui)` |
| `--sf-reference-link-link-color` | 链接的颜色。 | `var(--sf-link)` |
| `--sf-reference-link-padding-inline` | 卡片开头和结尾的边距；在`plain`中没有。 | `var(--sf-space-1)`；取决于尺寸，line，类型 |
| `--sf-reference-link-padding-block` | 卡片内容上方和下方的边距；在`plain`中没有。 | `var(--sf-space-1)`；取决于尺寸，line，类型 |
| `--sf-reference-link-gap` | 链接与其后文本之间的间距。 | `var(--sf-space-1)`；取决于大小，line |

```css
.sf-reference-link {
  --sf-reference-link-radius: 0;
}
```

### 组成结构

其余变量供组件内部使用，由修饰类赋值、由组件的各个部分读取。名称和实现可能随版本变化，项目不应直接设置。默认值来自区块的基础规则（`.sf-reference-link`）；未提供默认值时，仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-reference-link--accent` | `var(--sf-primary)` | `color` |
| `--sf-reference-link--background-color` | `var(--sf-reference-link-background-color, transparent)` | `background-color` |
| `--sf-reference-link--border-color` | `var(--sf-reference-link-border-color, var(--sf-outline-variant))` | `border-color` |
| `--sf-reference-link--font-size` | 未指定，由修饰类设置，例如 `.sf-reference-link.sf-reference-link--size-1/2`：`var(--sf-text-size-1/2)` | `font-size` |
| `--sf-reference-link--gap` | `var(--sf-space-1)` | `gap`, `padding-inline-end` |
| `--sf-reference-link--line-height` | 未指定，由修饰类设置，例如 `.sf-reference-link.sf-reference-link--size-1/2`：`var(--sf-text-height-1/2)` | `line-height`, `height`, `block-size`, `width`, `inline-size`, `font-size`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `padding-inline-start` |
| `--sf-reference-link--link` | `var(--sf-link)` | `color` |
| `--sf-reference-link--main-gap` | 未指定，由修饰类设置，例如 `.sf-reference-link.sf-reference-link--line-1/2`：`var(--sf-space-1/4)` | `gap`, `padding-inline-start` |
| `--sf-reference-link--padding-block` | `calc((var(--sf-ui-3--control-height) - var(--sf-text-height-1)) / 2 - var(--sf-px))` | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-reference-link--padding-inline` | `var(--sf-space-1)` | `padding-inline`, `padding-inline-end`, `inset-inline-end` |

## 另请参阅

- [链接](/zh-hans/components/navigation/link/)
- [参考链接智能组件](/zh-hans/smart/content/reference-link/)
