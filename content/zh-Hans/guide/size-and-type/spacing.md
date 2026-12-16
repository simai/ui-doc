---
title: "间距"
description: "界面中的间距用于表达相邻元素的关系，也用于分隔内容与容器边缘。"
---

# 间距

界面留白有两种用途。**元素间距**表示相邻元素之间的关联程度。**内边距**将内容与容器边缘分开。本章介绍这两种用途的等级和规则。

## 间距等级

所有间距使用同一套自适应等级 `--sf-space-*`。等级 `0`、`1/4`、`1/3`、`1/2`、`1` … `8` 与[相对等级](/zh-hans/guide/size-and-type/scales/#相对等级)中的写法相同。`1` 级表示常规间距，大小接近正文字号。

| 等级 | 移动端 | 桌面端 |
|:---|---:|---:|
| `--sf-space-1/4` | 4 px | 4 px |
| `--sf-space-1/2` | 8 px | 12 px |
| `--sf-space-1` | 12 px | 16 px |
| `--sf-space-2` | 16 px | 20 px |
| `--sf-space-3` | 16 px | 24 px |
| `--sf-space-4` | 24 px | 32 px |
| `--sf-space-8` | 48 px | 80 px |

完整列表见[间距等级值](/zh-hans/guide/size-and-type/spacing-scale/)。内边距、外边距和间隙工具类（`p-*`、`m-*`、`gap-*`、`space-y-*`）都从这套等级取值，例如 `gap-2` 相当于 `gap: var(--sf-space-2)`。语法见[工具类命名](/zh-hans/guide/utilities/naming/)和[取值](/zh-hans/guide/utilities/values/)。

- 避免在 `--sf-space-*` 之上再定义独立的数字等级，否则两套间距需要手动同步。

## 由父元素决定间距

组件默认**不为自身设置外边距**。间距描述相邻元素的关系。同一张卡片出现在信息流和侧面板中时，与邻项的距离可以不同，应由各自的布局决定。

父容器根据相邻元素的语义关系设置间距：

| 令牌 | 角色 | 关系 | 小于 `lg` | 从 `lg` 起 |
|:---|:---|:---|---:|---:|
| `--sf-content--space-text` | `text` | 常规文本节奏 | 12px | 16px |
| `--sf-content--space-related` | `related` | 同一内容块中紧密相关的元素 | 16px | 20px |
| `--sf-content--space-block` | `block` | 同一章节中的独立内容块 | 16px | 24px |
| `--sf-content--space-section` | `section` | 进入新的章节 | 24px | 32px |

按以下方式选择间距：

- 文本与后续文本：`--sf-content--space-text`；
- 同一块中的标签、控件或说明：`--sf-content--space-related`；
- 相邻的表格、通知、示例、卡片或其他独立内容块：`--sf-content--space-block`；
- 新的语义章节：`--sf-content--space-section`。

每个角色都对应 `--sf-space-*` 的一级。在标记中，该级的工具类会提供相同的间距：

| 角色 | 等级 | 间隙工具类 |
|:---|:---|:---|
| `text` | `--sf-space-1` | `gap-1` |
| `related` | `--sf-space-2` | `gap-2` |
| `block` | `--sf-space-3` | `gap-3` |
| `section` | `--sf-space-4` | `gap-4` |

例如，在一个章节中纵向排列独立内容块可使用 `flex flex-col gap-3`。如果项目重新配置角色，工具类不会跟随，因为它直接引用等级。此时应在 CSS 中使用角色设置布局间距，如下例所示。

相邻元素的边界**只设置一次间距**。不要将前一块的下边距与后一块的上边距叠加。

下面的文章布局仅通过后一项的上边距设置距离：

```css
.article-flow > :where(p, ul, ol) + :where(p, ul, ol) {
    margin-top: var(--sf-content--space-text);
}

.article-flow > [data-content-block] + [data-content-block] {
    margin-top: var(--sf-content--space-block);
}

.article-flow > :where(p, ul, ol, [data-content-block]) + :where(h2, h3, h4, h5, h6) {
    margin-top: var(--sf-content--space-section);
}
```

示例中的选择器由项目定义，框架不要求添加特定类名的容器。

## 文本流

普通 HTML 标记已经具备框架提供的文本节奏：

- 段落、列表、表格和引用具有下边距 `--sf-text--space-bottom`（文本间距）；
- `h2` 至 `h6` 的上边距为 `--sf-heading--space-top`（章节间距），下边距为 `--sf-heading--space-bottom`（文本间距）；
- `h1` 通常位于页面开头，没有上边距。

标题与后续内容在视觉上形成一组：标题后使用文本间距，标题前使用章节间距。

这些变量引用[由父元素决定间距](#由父元素决定间距)中列出的角色，因此修改角色也会改变文本流：

- `--sf-text--space-bottom` 引用 `--sf-content--space-text`；
- `--sf-heading--space-top` 引用 `--sf-content--space-section`；
- `--sf-heading--space-bottom` 引用 `--sf-content--space-text`；
- `--sf-heading--margin` 是 `--sf-heading--space-top` 的兼容名称。

独立内容块之间应使用 `--sf-content--space-*`。核心如何设置未带类的文本，见[默认文本](/zh-hans/guide/size-and-type/default-text/)。

## 应避免的做法

- 不要为所有组件设置相同的 `margin-bottom`。
- 不要将标题间距用于每一对块级元素。
- 表达组件与邻项关系的间距应在父级设置，避免改动子组件的内部间距。

## 内容块内边距

卡片和面板等内容块的内边距与圆角使用同一等级；每个内层使用较低等级。详见[嵌套时让内边距和圆角使用同一等级](/zh-hans/guide/size-and-type/borders-and-radii/#嵌套时让内边距和圆角使用同一等级)。

## 控件内边距与对齐轴

控件的内边距由阶梯决定（见[组件部件的尺寸等级](/zh-hans/guide/size-and-type/size-ladder/#组件部件的尺寸等级)）。水平内边距为 `--sf-ui-S--space-x`，图像与标签的距离为 `--sf-ui-S--text-space-x`，垂直内边距则取决于密度。

垂直内边距**为边框预留空间**：

```text
垂直内边距 = (H − L) / 2 − 边框
```

因此，40 px 高的控件由 `1 + 7 + 24 + 7 + 1` 组成，依次为边框、内边距、行高、内边距、边框。如果改为将内容缩小到 `L − 2`，该控件内的图片就会比其他位置的同一图片小 2 px。

**相关部件使用共同的对齐轴。** 输入框与展开的列表、标签与控件、行与其上方的标题都应精确对齐。容器有额外的内边距或边框时（如面板中的列表），应在内容内抵消这部分距离：

```text
内边距 = 邻项内边距 + 邻项边框 − 容器内边距
```

这样，下拉列表项的图像与字段图像对齐，文字与字段值对齐，对勾也与字段箭头对齐。测量时以字形为准。

## 相关内容

- [组件部件的尺寸等级](/zh-hans/guide/size-and-type/size-ladder/#组件部件的尺寸等级)介绍控件各部件的尺寸。
- [嵌套时让内边距和圆角使用同一等级](/zh-hans/guide/size-and-type/borders-and-radii/#嵌套时让内边距和圆角使用同一等级)介绍嵌套留白与圆角。
- [工具类命名](/zh-hans/guide/utilities/naming/)和[取值](/zh-hans/guide/utilities/values/)介绍内外边距及间隙工具类。
- [间距等级值](/zh-hans/guide/size-and-type/spacing-scale/)列出 `--sf-space-*` 的所有窄屏和宽屏数值。
- [间隙](/zh-hans/utilities/grid-and-flexbox-utilities/gap/)列出 `gap-*` 工具类。
