---
title: "主题"
description: "主题决定颜色角色使用的值。"
---

# 主题

切换主题时，颜色角色的值随之改变，而标记保持不变。本页介绍浅色和深色主题、主题选择 API、自定义项目主题以及相关检查。

## 主题

主题决定各颜色角色使用的值。框架提供浅色和深色两种主题，同一份标记可在两种主题下使用。核心会自动选择适用的主题。

### 主题的工作原理

`.theme-light` 和 `.theme-dark` 两个类用于指定主题。每个主题类本身只设置 `color-scheme`：

```css
.theme-light { color-scheme: light; }
.theme-dark  { color-scheme: dark; }
```

所有角色均**只声明一次**，在 `light-dark()` 函数中并排列出浅色与深色主题的值：

```css
--sf-primary: light-dark(var(--sf-primary-40), var(--sf-primary-80));
--sf-surface-page: light-dark(var(--sf-white), var(--sf-neutral-5));
```

浏览器在 `color-scheme: light` 时取第一个值，在 `dark` 时取第二个值。每个角色都要同时提供两个主题的值。

滚动条、原生输入框和复选框也会使用 `color-scheme`，因此原生元素能与页面主题保持一致。

### 页面如何选择主题

首次绘制前，核心会选择主题并在 `<html>` 上设置相应的类：

1. 如果用户已明确选定主题，核心会采用保存在 `sf-theme` Cookie 中的 `light` 或 `dark`。
2. 否则，核心跟随设备的系统设置（`prefers-color-scheme`），并在系统主题变化时立即更新。

通过 Loader 可以控制主题选择。以下示例演示三个方法调用以及如何订阅主题变更事件：

```js
SF.Loader.setTheme('dark');    // 明确选择深色主题并保存
SF.Loader.setTheme('system');  // 恢复跟随系统
SF.Loader.changeTheme();       // 在浅色与深色主题之间切换

window.addEventListener('sf-theme-change', (event) => {
  console.log(event.detail.theme, event.detail.preference);
});
```

`sf-theme-change` 事件的 `detail` 包含以下值：

| 字段 | 值 | 含义 |
|:---|:---|:---|
| `theme` | `light`, `dark` | 页面当前实际使用的主题 |
| `preference` | `system`, `light`, `dark` | 用户的主题偏好。`system` 表示未明确选择（没有 `sf-theme` Cookie），页面随系统切换 |

核心在启动时立即触发一次 `sf-theme-change` 并传递初始值，随后每次主题或用户偏好发生变化时再次触发。启动后，可从 Loader 的只读属性读取当前值：

```js
SF.Loader.theme;            // 'light' 或 'dark'
SF.Loader.themePreference;  // 'system'、'light' 或 'dark'
```

带有 `.sf-theme-button` 类的按钮即可切换主题。添加 `data-theme="system|light|dark"` 属性可让按钮选择特定偏好。框架自动设置 `aria-pressed` 属性和 `active` 类，使选中的按钮呈按下状态：

- 带 `data-theme` 的按钮会在其值与当前偏好（`preference`）一致时按下。尚未明确选择主题时，`system` 按钮处于按下状态。
- 没有 `data-theme` 的按钮在浅色和深色主题之间切换，且仅在页面为深色主题时按下。

主题选择组中的每个按钮都是具有 `aria-pressed` 的独立切换按钮，因此即使有多个按钮，每个按钮也使用 `aria-pressed`。

项目自行管理主题时，用 `window.SF_BOOT_CONFIG = { theme: false }` 关闭自动选择。此时必须在页面标记的 `<html>` 上指定主题类，否则颜色角色不会被声明（见[令牌的声明位置](/zh-hans/guide/colour/design-tokens/#令牌的声明位置)）。

### 使用不同主题的区域

核心已为页面设置颜色：`core.css` 中 `body` 的基本样式以 `--sf-surface-page` 为背景，以 `--sf-on-surface` 为文字颜色（见[各层的内容](/zh-hans/guide/colour/cascade-layers/#各层的内容)）。当 `<html>` 上已有主题类时，无需额外设置页面背景。

主题类也可以作用于页面的一部分，例如浅色页面中的深色区块。它会更改区域内的角色值，并自动应用主题文字颜色（`--sf-on-surface`），所以区域内的文字无需另加 `color-on-surface`。主题类**不设置背景**，因此区块必须显式使用本主题的背景：

```html
<section class="theme-dark bg-surface-page">
  浅色页面中的深色区块
</section>
```

如果没有设置背景，带填充色的字段、代码块和色调按钮等半透明元素就会透出页面底色。这样，深色主题的浅色文字将出现在浅色页面背景上，难以阅读。

单个元素需要在两种主题下都保持深色外观时，优先使用反色组合 `--sf-surface-inverse` / `--sf-on-surface-inverse` 或 `-fixed` 固定角色。

### 自定义项目主题

[品牌色字段](/zh-hans/smart/forms/color/#品牌色) 能从单一品牌色生成主题，输出项目层可直接使用的 CSS 规则，包含调色板的色调及其半透明等级。自定义主题时，在 `core.css` 之后加载的项目 CSS 层中覆盖基础值或角色即可，无需修改已构建的核心（见[如何覆盖默认值](/zh-hans/guide/colour/cascade-layers/#如何覆盖默认值)）。下面给出三种写法：

```css
@layer project {
  /* 自定义调色板：角色引用其基础值，因此会自动使用新值。 */
  :root {
    --sf-primary-40: #123456;
    --sf-primary-80: #9ab0c8;
  }

  /* 同时为两个主题设置角色。 */
  .theme-light,
  .theme-dark {
    --sf-link: light-dark(#0057b8, #7fb3ff);
  }

  /* 也可以只为一个主题设置。 */
  .theme-dark {
    --sf-link: #7fb3ff;
  }
}
```

规则：

- **在 `:root` 上设置基础值。** `light-dark()` 会在 `var()` 已解析后选择相应的值，因此新色调可立即用于两种主题。
- **在主题类上设置角色，而不是在 `:root` 上。** 角色在带主题类的元素上声明。页面内部的区域切换主题时，也会重新声明角色，因此来自 `:root` 的值不会在该区域生效。
- 用同样的方式，通过 `--sf-surface-popup`、`--sf-shadow-key-color`、`--sf-shadow-overlay`、`--sf-outline` 等专用角色可以调整表面、阴影与边框，无需修改组件。

### 附加主题

框架提供浅色与深色两种主题。需要柔和、高对比度或彩色等其他主题时，创建自己的类，在其中指定 `color-scheme` 并覆盖所需的基础值或角色即可。

### 另请参阅

- [令牌的声明位置](/zh-hans/guide/colour/design-tokens/#令牌的声明位置)：角色的声明位置。
- [如何覆盖默认值](/zh-hans/guide/colour/cascade-layers/#如何覆盖默认值)：项目 CSS 为何能覆盖框架样式。
- [更换调色板](/zh-hans/guide/colour/palettes/#更换调色板)：更改品牌色的色调。
- [检查](#检查)：`theme-owner` 契约。
- [调整设计](#调整设计)：如何更改组件外观。
- [主题切换器](/zh-hans/components/tools/theme/)：目录中的 `.sf-theme-button` 按钮。

## 主题与组件、工具类的关系

令牌、颜色与主题为框架的不同层级提供统一的设计规则。下面介绍工具类、组件和智能组件如何使用角色，以及为何切换主题时无需分别修改它们。

### 框架层级与角色

**工具类**（见[颜色](/zh-hans/guide/utilities/values/#颜色)）直接映射到角色。`color-primary` 设置 `color: var(--sf-primary)`，`bg-surface-container` 设置色块背景，`border-outline` 设置控件边框，`hover:bg-primary` 设置悬停状态。工具类本身不存储颜色值，因此主题变化时，工具类应用的颜色也会变化。完整列表见工具类参考。

**组件**（见[组件的构成](/zh-hans/guide/components/what-is/#组件的内部实现)和[组件设置](/zh-hans/guide/components/settings/#组件的通用设置)）通过各自的令牌引用颜色角色。`scheme` 选择角色系列，`status` 选择状态系列，`appearance` 选择系列中的填充、容器或轮廓等外观。因此每种配色都能提供各种外观，切换主题时组件会自动更新颜色。

**智能组件**（见[智能组件](/zh-hans/guide/smart-components/)）渲染相同的组件类，并使用相同的令牌，无需另设一套样式。

**层叠层**（见[层叠层](/zh-hans/guide/colour/cascade-layers/)）决定覆盖顺序：组件结构优先于工具类，状态优先于组件间的覆盖，而项目中未分层的普通声明优先于所有层内的普通声明。

### 工作流程

```text
调色板（基础值，:root）
   └─ 角色（主题类，light-dark）
        ├─ 组件令牌 → 组件和智能组件
        └─ 颜色、背景、边框和层级工具类
```

根据调整目的选择修改位置：

- 更换品牌色时修改调色板。
- 更改通用规则时修改角色。
- 大幅调整某个智能组件的结构与外观时修改其模板（见[标记与模板](/zh-hans/guide/smart-components/markup/)）。

以上修改均无需编辑组件本身或设置内部变量（见[调整设计](#调整设计)）。

### 另请参阅

- [颜色](/zh-hans/guide/utilities/values/#颜色)：颜色工具类。
- [组件的构成](/zh-hans/guide/components/what-is/#组件的内部实现)和[组件设置](/zh-hans/guide/components/settings/#组件的通用设置)：组件及其设置。
- [智能组件](/zh-hans/guide/smart-components/)：智能组件及其模板。

## 检查

框架通过源代码契约测试检查颜色系统。对于使用框架的项目，这些契约所检查的内容就是需要遵守的规则。

| 契约 | 检查内容 |
|:---|:---|
| `token-derivation` | 仅颜色基础值与尺寸刻度使用数值 |
| `declared-tokens` | 构建后的样式读取的每个令牌都已声明 |
| `core-layer-order` | 层叠层的顺序在开头声明，且只声明一次 |
| `alpha-scale` | 透明度来自统一刻度；每个基础值都有用途；变量名与实际不透明度一致 |
| `control-boundary`, `border-roles` | 控件使用 `--sf-outline` 边框且对比度达到 3:1；禁用边框弱于可交互边框 |
| `disable-role` | 禁用状态角色的值 |
| `muted-role` | 低对比度角色未用于需要阅读的内容 |
| `icon-colour-roles` | 图标使用三种允许的角色之一，图标颜色规则位于层内 |
| `elevation-shadow`, `elevation-text` | 各悬浮层级的表面与阴影配对；辅助文字在各级均达到对比度要求 |
| `theme-owner` | 主题选择、持久化和 `sf-theme-change` 事件 |

### 另请参阅

- [框架质量原则](/zh-hans/guide/standards/quality-principles/)和[框架如何自检](/zh-hans/guide/standards/framework-checks/)：测试与标准。
- [对比度](/zh-hans/guide/colour/contrast/)：对比度阈值。
- [统一刻度](/zh-hans/guide/colour/transparency/#统一刻度)：透明度等级。

## 调整设计

项目可以在下列三个层级中选择适当的层级调整外观，无需修改框架组件。每层支持的修改范围不同。

### 三个层级

| 等级 | 可调整内容 | 调整方式 | 相关文档 |
|:---|:---|:---|:---|
| 共享令牌 | 所有组件的整体外观 | 少量共享令牌，包括圆角、颜色角色、调色板基础值、尺寸刻度和排版 | [颜色基础值与调色板](/zh-hans/guide/colour/palettes/)、[颜色角色](/zh-hans/guide/colour/colour-roles/)、[自定义项目主题](#自定义项目主题)、[统一尺寸刻度](/zh-hans/guide/size-and-type/size-ladder/)、[排版](/zh-hans/guide/size-and-type/typography/)和[圆角](/zh-hans/guide/size-and-type/borders-and-radii/#圆角) |
| 组件公共变量 | 单个组件的颜色、边框、圆角和间距 | 组件块名之后用单连字符的变量（如 `--sf-button-radius`）；名称稳定 | [组件变量](/zh-hans/guide/components/what-is/#组件变量)，以及组件页面的“变量 → 配置”一节 |
| 智能组件模板 | 大幅调整一个智能组件的结构与外观 | 项目提供外部模板，组件行为保持一致 | [标记与模板](/zh-hans/guide/smart-components/markup/) |
| 组件内部变量 | 项目不应修改 | 组件的内部实现（`--sf-button--…`），不属于配置接口 | [组件变量](/zh-hans/guide/components/what-is/#组件变量) |

### 共享令牌

所有组件共享相同的设计令牌，修改这些值即可使整个界面保持一致。以下示例在项目层中调整圆角和字体，使全站圆角更小并采用新的字体（见[如何覆盖默认值](/zh-hans/guide/colour/cascade-layers/#如何覆盖默认值)）：

```css
@layer project {
  :root {
    --sf-radius--ui: var(--sf-radius-1\/3);
    --sf-radius--surface: var(--sf-radius-1\/2);
    --sf-text--family: "Golos Text", system-ui, sans-serif;
    --sf-heading--family: "Golos Text", system-ui, sans-serif;
    --sf-display--family: "Golos Text", system-ui, sans-serif;
  }
}
```

圆角值取自尺寸刻度。更改品牌色也采用相同原则：调整调色板中的色调（见[更换调色板](/zh-hans/guide/colour/palettes/#更换调色板)），或调整主题类上的角色（见[自定义项目主题](#自定义项目主题)）。

### 智能组件模板

如果共享令牌不足以实现所需的结构变化，可为单个智能组件加载外部模板。组件保留原有的行为、事件和状态，仅替换标记及其样式：

```html
<script>window.SF_SMART_TEMPLATE_PATH = '/assets/project/smart-templates';</script>
<sf-button template="compact"></sf-button>
```

模板位于 `/assets/project/smart-templates/button/compact/index.js`，样式与之同目录，文件名为 `index.css`。模块契约见[标记与模板](/zh-hans/guide/smart-components/markup/#默认模板定义标记)。

### 规则

- 调整整体设计时使用共享令牌，具体值取自刻度和调色板。
- 用外部模板大幅调整智能组件的外观（见[标记与模板](/zh-hans/guide/smart-components/markup/)），保留组件本身的实现。
- 如果组件提供公共变量（如 `--sf-button-radius`、`--sf-badge-color`），可以用它们调整该组件的外观。
- 请勿在项目中设置块名之后带双连字符的组件内部变量（如 `--sf-button--…`、`--sf-input-field--…`）。这些变量属于内部实现，其名称和结构可能变化。即使名称带有双连字符（如 `--sf-focus--width`、`--sf-radius--ui`），[所有变量](/zh-hans/guide/colour/all-tokens/)中列出的主题令牌仍可由项目设置。
- 请勿直接编辑已构建的发行文件，也不应依靠提高选择器优先级来覆盖组件规则。
- 如果当前缺少某种变体，且多个项目都会使用，应向框架提出需求（见[项目组件或工具类](/zh-hans/guide/components/examples-and-project/#使用工具类还是编写项目组件)）。

### 另请参阅

- [如何覆盖默认值](/zh-hans/guide/colour/cascade-layers/#如何覆盖默认值)：项目层。
- [更换调色板](/zh-hans/guide/colour/palettes/#更换调色板)和[自定义项目主题](#自定义项目主题)：项目调色板与主题。
- [统一尺寸刻度](/zh-hans/guide/size-and-type/size-ladder/)、[排版](/zh-hans/guide/size-and-type/typography/)和[圆角](/zh-hans/guide/size-and-type/borders-and-radii/#圆角)：尺寸、排版和圆角设置。
- [标记与模板](/zh-hans/guide/smart-components/markup/)：智能组件模板。
