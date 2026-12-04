---
title: "什么是组件"
description: "组件提供可重复使用的界面元素及与主题一致的样式，无需在每个页面上重新拼装。"
---

# 什么是组件

本页介绍组件的定义、加载方式、组成及内部实现。

## 组件的定义

组件提供可重复使用的界面元素，其外观与当前主题一致，不必在每个页面重新创建。它是框架中连接工具类与交互行为的一层。

**组件**具有稳定的 HTML 结构和现成样式，例如按钮、输入字段、复选框、通知和选项卡。组件规定一个界面元素看起来是什么样的，以及它由哪些部分组成。

组件复用前文介绍的基础能力：

- **令牌**提供颜色、尺寸、圆角、阴影和持续时间，见 [令牌、颜色与主题](/zh-hans/guide/colour/) 和 [尺寸、间距、文字与形状](/zh-hans/guide/size-and-type/)。
- **工具类**排列组件内部的部件，见 [组件内部的布局](/zh-hans/guide/utilities/layout/#在标记中排列组件的各部分)。
- **组件自身的 CSS** 将设计令牌关联到各部件，并定义变体和状态。
- **少量 JavaScript** 处理标记本身无法完成的工作，例如关联标签与字段、启用输入掩码，或在表单重置后恢复样式。

切换主题或语言时，组件也会随页面变化：它们与页面其他部分使用同一套令牌。

组件在框架的各层中所处的位置：

| 层级 | 提供的能力 | 示例 |
|:---|:---|:---|
| 工具类 | 单个属性 | `gap-2`、`flex`、`shadow-raised` |
| 普通组件 | 一个完整元素的结构和外观 | `.sf-button`、`.sf-input` |
| 智能组件 | 在相同类的基础上提供行为、状态和事件 | `<sf-button>` |

普通组件不保存业务数据，也不作业务决定。字段值由原生 `<input>` 保存，表单由浏览器提交，服务器请求由项目发起。

**另请参阅：** [组件内部的布局](/zh-hans/guide/utilities/layout/#在标记中排列组件的各部分)、[智能组件](/zh-hans/guide/smart-components/)。

## 组件如何加载到页面

组件通过**标记中的类**加载，无需手动引入文件。Loader（见 [Loader 的工作方式](/zh-hans/guide/connection/loader/)）扫描页面，识别组件的根类后加载相应的 CSS 和 JavaScript。每个组件都有自己的加载规则，例如 `class` 中出现 `sf-button` 时加载按钮，出现 `sf-input` 时加载输入字段。

```html
<button type="button" class="sf-button sf-button--default sf-button--primary sf-button--size-1">
  <span class="sf-button-text-container">保存更改</span>
</button>
```

Loader 也会处理之后才添加到页面的标记，例如服务器返回的片段。

普通组件的 JavaScript 会自行找到已有和新添加的元素，每个元素只绑定一次。例如，字段在绑定时为控件分配 ID，并将标签与提示关联到控件，见 [表单字段](/zh-hans/guide/components/form-fields/)。

**另请参阅：** [Loader 的工作方式](/zh-hans/guide/connection/loader/)、[如何加载工具类](/zh-hans/guide/utilities/loading/)。

## 组件结构：根、部件、修饰类与状态

所有组件都遵循同一套类名规则。从类名就能判断它表示根元素、组成部件、外观变体还是当前状态。

| 类别 | 命名方式 | 示例 |
|:---|:---|:---|
| 根 | `sf-<component>` | `sf-button`、`sf-input`、`sf-checkbox` |
| 部件 | `sf-<component>-<part>` | `sf-button-text-container`、`sf-input-field`、`sf-checkbox-box` |
| 修饰类 | `sf-<component>--<value>` | `sf-button--outline`、`sf-button--primary`、`sf-input--filled` |
| 尺寸修饰类 | `sf-<component>--size-<step>` | `sf-button--size-1`、`sf-input--size-1/2` |
| 状态 | 无前缀的短类名或原生状态 | `error`、`active`、`loading`、`disabled`、`:disabled` |
| 通用类 | 不带组件自身的前缀 | `sf-icon`、`radius-rounded` |

根类供 Loader 识别，也是其余部件的命名基础。部件名以一个连字符连接根名，例如 `sf-input-label`、`sf-input-text`、`sf-input-field` 和 `sf-input-hint-text-wrap`。修饰类用两个连字符指定变体。状态用单独的短词，因为“错误”或“已按下”在各组件中的含义一致。

一个完整字段的示例：

```html
<label class="sf-input sf-input--size-1 sf-input--bordered flex flex-col">
  <span class="sf-input-label flex"><span class="sf-input-text">工作邮箱</span></span>
  <span class="sf-input-field items-cross-center transition flex">
    <i class="sf-icon" aria-hidden="true">mail</i>
    <input type="email" name="email" autocomplete="email" placeholder="name@example.com">
  </span>
  <span class="sf-input-hint-text-wrap">仅用于发送通知</span>
</label>
```

根类 `sf-input` 带有尺寸和外观两个修饰类，内部有 `sf-input-label`、`sf-input-text`、`sf-input-field` 和 `sf-input-hint-text-wrap`。示例还使用了通用图标类 `sf-icon` 及工具类 `flex`、`flex-col`、`items-cross-center`、`transition`。

**组件标记中的工具类是结构的一部分。** 部件按行或列排列、如何对齐，都由工具类控制，组件 CSS 无需重复定义。从参考页复制示例时，应保留这些工具类。

各组件的完整部件和修饰类列表位于组件参考页（`/zh-hans/components/…`）的公开类说明中。

**另请参阅：** [工具类的定义](/zh-hans/guide/utilities/what-is/#定义)、[组件的通用设置](/zh-hans/guide/components/settings/#组件的通用设置)、[组件状态](/zh-hans/guide/components/states/)。

## 组件的内部实现

本节介绍变体和状态如何通过变量改变外观、样式如何分层，以及组件在源码中的目录结构。

### 组件变量

组件不会把颜色或间距直接写死在属性中。每个部件读取**自己的变量**，变体和状态只需改变变量的值：

```css
.sf-button {
  background-color: var(--sf-button--background-color);
}
.sf-button.sf-button--default.sf-button--primary {
  --sf-button--background-color: var(--sf-primary);
}
```

变量名按部件构成，例如 `--sf-button--background-color`、`--sf-input-field--border-color`、`--sf-checkbox-box--border-color`。变量值来自令牌，例如颜色角色 `--sf-primary`、`--sf-outline`、`--sf-surface-page`，或透明度与尺寸等级。这样变体、状态和主题都通过同一个变量改变外观，无需争夺同一个 CSS 属性。

变量分为两类：

- **公开变量**是组件允许调整的少数选项，如颜色、边框、圆角和内边距。组件名后只有一个连字符，例如 `--sf-badge-color`、`--sf-button-radius`。其名称稳定，移除或更名必须通过变更日志预告。框架不赋初值，项目可在组件或任一祖先上设置。公开变量改变默认外观，悬停、焦点、禁用和错误样式仍显示在其上。
- **内部变量**在组件名后有两个连字符，例如 `--sf-button--background-color`。修饰类给它们赋值，部件从中读取。内部名称和结构在任一版本中都可能变化，项目不应设置这些变量。

```css
/* 为套餐卡片内的按钮使用更大的圆角 */
.pricing-card .sf-button {
  --sf-button-radius: var(--sf-radius-circle);
}
```

组件参考页在“变量 → 配置”中列出公开变量，在“内部结构”中列出内部变量。并非每个组件都有公开变量。项目的整体外观由通用令牌控制，智能组件的深层结构可通过模板调整，见 [如何调整设计](/zh-hans/guide/colour/themes/#调整设计)。

### 级联层

框架的级联层按以下顺序排列（见 [级联层](/zh-hans/guide/colour/cascade-layers/)）：`sf.reset`、`sf.tokens`、`sf.base`、`sf.paint`、`sf.utilities`、`sf.components`、`sf.overrides`、`sf.states`。填充、边缘和颜色位于工具类之前的 `sf.paint`，所以颜色工具类能重新为组件着色。几何属性位于工具类之后的 `sf.components`。悬停、焦点、按下和禁用的反馈位于最后的 `sf.states`；即使变体使用更长的选择器，状态仍清晰可见。

### 源码中的组件目录

阅读框架源码或编写框架组件时，可以在 `src/component/<name>/` 找到对应组件：

| 文件或目录 | 用途 |
|:---|:---|
| `index.js` | 入口，加载样式及脚本 |
| `rule.js` | Loader 规则，说明通过哪个类加载组件 |
| `scss/` | 样式目录；`index.scss` 加载 `_css__…` 文件，以及可选的 `_var__…` 文件 |
| `js/` | 可选的组件脚本 |
| `json/<root>.utility.json` | 可选的布局工具类清单，指定各部件需要的工具类，例如 `buttons/json/button.utility.json` |
| `docs/docs.md` | 可选的开发说明，记录标记、公开设置和状态 |

发布的 `ui` 分发文件由这些源码构建，请修改源码而非直接修改分发文件，见 [源码与分发文件](/zh-hans/guide/connection/delivery/#源码与构建产物)。

**另请参阅：** [级联层](/zh-hans/guide/colour/cascade-layers/)、[源码与分发文件](/zh-hans/guide/connection/delivery/#源码与构建产物)。
