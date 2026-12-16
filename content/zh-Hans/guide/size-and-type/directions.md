---
title: "文本方向"
description: "框架支持从左到右（LTR）和从右到左（RTL）的书写方向。"
---

# 文本方向

框架支持从左到右（LTR）和从右到左（RTL）的书写方向。本章介绍如何指定边和位置，让界面可自动镜像，无需两套布局。

## 使用行首和行尾

在 RTL 中，除了文本，间距、图标、菜单和导航的位置也会镜像。因此，对于随书写方向变化的边，框架使用**行首（`start`）**和**行尾（`end`）**。RTL 的行首在右侧。

在文档或容器上使用 `dir` 属性设置方向。组件通过 CSS 和 DOM 获取方向，数据顺序保持不变。

```html
<div dir="rtl" class="p-inline-start-4">行首位于右侧</div>
```

### 示例

下面的两个面板采用相同的行首内边距，但书写方向不同。请比较标签的位置。

:::example {id="guide/directions" label="同一行首间距"}
:::

请注意以下行为：

- **`lang` 与 `dir` 分别设置。** 阿拉伯语或希伯来语页面需要两个属性，例如 `<html lang="ar" dir="rtl">`。只有当 `<html>` 缺少 `dir` 时，核心才会根据 CSS 计算出的方向设置它。`lang` 始终由页面作者设置。
- **组件会镜像自身的箭头**，例如分页、菜单和面包屑中的箭头。**项目传入的图标**（按钮的 `icon-start`、`icon-end` 或标记中的图标）按原样显示。项目可选择适合 RTL 的图标或自行翻转，如 `[dir="rtl"] .project-next .sf-icon { transform: scaleX(-1); }`。图标字体本身不会镜像任何字形，包括 `arrow_*`、`chevron_*` 和 `keyboard_arrow_*`。
- **页面运行期间切换 `dir`。** `[dir="rtl"]` 和 `:dir()` 样式会立即生效。使用脚本计算位置的组件（如日历和弹出面板）会在下次打开时读取方向。
- **移至其他容器的面板。** `sf-dropdown` 的列表、`sf-input-date` 的日历、抽屉和提示框从组件或触发器所在位置读取方向，取最近带 `dir` 的祖先，否则取 `html`。在组件外层容器上设置 `dir` 即可。

## 规则

- 使用**逻辑属性**控制行内间距和位置，如 `padding-inline-start`、`margin-inline-end` 和 `inset-inline-start`。水平间距工具类同样使用逻辑方向，如 `p-inline-start-N`、`p-inline-end-N`、`p-x-N` 和 `m-inline-start-N`，没有物理方向 `left`/`right` 变体。
- 垂直方向（`top`、`bottom`）不随书写方向变化。
- 窗口坐标、拖动位置、滑块几何尺寸及第三方库中的定位代码仍使用物理坐标。它们测量实际位置。
- 如果 `translateX` 的位移取决于方向，必须为 RTL 单独指定变换。仅更换定位属性无法翻转位移。
- 构建时会在逻辑属性前添加物理属性作为旧浏览器的回退。支持逻辑属性的浏览器优先采用逻辑声明。

## 组件设置名称

智能组件也采用相同的命名：按钮和徽章使用 `icon-start`、`icon-end`，输入框使用 `icon-start`、`text-end`。抽屉的位置可设为 `inline-start` 或 `inline-end`。具体设置见各组件的参考页。

- 即使是通常从左向右阅读的页面（如俄语页面），也建议切换到镜像方向测试，以便发现误用物理方向的位置。

## 相关内容

- [值的类型](/zh-hans/guide/size-and-type/scales/#值的类型)介绍方向和对齐值。
- [工具类命名](/zh-hans/guide/utilities/naming/)和[取值](/zh-hans/guide/utilities/values/)介绍逻辑工具类的语法。
- [组件](/zh-hans/components/)和[智能组件](/zh-hans/smart/)列出各组件的位置设置。
- [界面语言](/zh-hans/guide/size-and-type/language/)介绍如何独立设置页面语言。
