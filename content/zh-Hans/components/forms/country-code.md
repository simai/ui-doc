---
title: "国家和地区代码"
description: "接收带有国家代码、标志和掩码的电话号码。"
profile: reference
---

# 国家和地区代码

:badge[sf-country-code]{variant=outline scheme=on-surface size=1/2} :badge[1.13.1]{variant=outline scheme=on-surface size=1/2}

国家代码字段接收带国际区号电话号码：旗帜显示国家，列表允许切换国家，掩码根据国家规则格式化号码。对于预先已知的单一国家电话，只需使用[文本字段](/zh-hans/components/forms/inputs/)并配以掩码。

## 示例

:::example {id="components/country-code/overview" label="带国家选择的电话号码"}
:::

## 标记结构

上方示例展示了最简标记。各部分嵌套关系如下：`label.sf-country-code` → 标签文字 `sf-country-code-label`，边框 `sf-country-code-field` 包含国家按钮 `sf-country-code-left` 和 `<input type="tel">`，提示信息 `sf-country-code-hint`。

- 外壳为`<label class="sf-country-code">` 与尺寸类及工具 `flex flex-col`；其上的属性设置为 `data-*`。组件脚本根据 `.sf-country-code` 查找字段。
- `sf-country-code-left` 为空 `sf-country-code-flag-icon` 且带有箭头 `<i class="sf-icon sf-country-code-caret">arrow_drop_down</i>`为国家选择按钮。旗帜由脚本自行绘制，按钮则被赋予角色 `button` 和无障碍名称。
- 原生 `<input type="tel">` 同时保存编号与代码，`name` 和 `required`，并参与 `FormData`、表单验证及表单重置。在输入时，脚本会保持国家代码位于值的起始位置。
- 国家列表 `sf-country-code-list` 脚本从包含 243 个国家的参考目录中自行构建；国名取自语言 `data-locale` 或页面语言。
- `data-iso2` 指定初始国家（ISO 3166-1 国家代码，例如 `RU`），`data-max-items` 表示在列表中显示的国家数量。

## 变体

### 选择国家

`sf-country-code--fixed-dial-code` · [参考](#类名)

`data-multi-country="true"`（默认）点击旗帜时展开国家列表。`data-multi-country="false"` 从 `data-iso2` 或 `data-dial-code` 中固定一个国家：脚本将移除箭头，为外壳添加类 `sf-country-code--fixed-dial-code`，并使旗帜不再作为按钮。当无法接受其他国家编号时，应固定一个国家。

:::example {id="components/country-code/modes" label="选择国家"}
:::

如果输入的代码不对应任何国家，脚本将为界面设置 `sf-country-code--unknown`：旗帜位置保留空框，而国家按钮将显示未知代码。

### 尺寸

`sf-country-code--size-1/3`、`sf-country-code--size-1/2`、`sf-country-code--size-1`、`sf-country-code--size-2`、`sf-country-code--size-3` · [参考](#类名)

五级——从 `sf-country-code--size-1/3` 到 `sf-country-code--size-3`，与文本框相同：字段高度等于同一级的按钮。尺寸会同时改变标签、边框、标志和列表。

:::example {id="components/country-code/sizes" label="国家代码字段的大小"}
:::

### 遮罩

没有掩码时，号码保持输入时的原样。`data-use-mask="true"` 根据所选国家的掩码格式化号码；切换国家时，掩码会更新，但已输入的号码部分会保留。`data-mask-style="brackets"` 将运营商或城市置于括号内。所有国家统一的掩码在 `data-mask-pattern` 中通过 `data-use-country-masks="false"` 设置。

:::example {id="components/country-code/masks" label="无掩码字段和带国家掩码的字段"}
:::

### 国家列表

为了限制选择，请将您的列表放入外壳中：`sf-country-code-list` → `sf-country-code-items` → 项目 `sf-country-code-item` 从 `data-iso2`、`data-code` 开始，并可选地使用掩码 `data-mask-pattern`。项目可见文本将作为其无障碍名称。在掩码 `0` 中为数字；掩码中国家代码的数字也应按目录中的方式用零表示：掩码会按顺序用值中的数字替换零。列表将限制选择，但不会验证编号：国家的有效性由服务器验证。

:::example {id="components/country-code/countries" label="两个国家的列表"}
:::

## 状态

不无障碍和焦点设置原生字段，错误使用类 `error` 在外壳上，打开的列表使用类 `open`，该类由脚本自行设置。鼠标悬停组件会自动显示。

### 打开的列表

点击旗帜、Enter、空格或国家按钮上的箭头将打开列表；容器获得类 `open`。选择国家、Escape、点击字段外部或失去焦点将关闭它。在示例中，点击国家按钮将触发脚本以打开列表，就像人操作一样。

:::example {id="components/country-code/state-open" label="开放国家清单"}
:::

### 禁用

原生 `disabled` 会隐藏边框、旗帜和文本；脚本为外壳添加类 `disabled` 并关闭国家按钮。

:::example {id="components/country-code/state-disabled" label="不可用字段"}
:::

### 错误

类 `error` 在外壳上会为字段边框及其下方的行 `sf-country-code-hint` 涂上错误颜色：提示将变为错误消息。通过 `aria-describedby` 与字段关联，并为字段设置 `aria-invalid="true"`。

:::example {id="components/country-code/state-error" label="错误的编号"}
:::

### 焦点

点击鼠标或按 Tab 键时，焦点与文本框相同：字段边框会变为焦点色，且内边距为 2 px。国家按钮和列表行在使用方向键时会获得焦点边框。请点击示例字段或使用 Tab 键切换到该字段。

:::example {id="components/country-code/state-focus" label="处于焦点的字段"}
:::

## 无障碍

- 国家按钮为`role="button"` 与 `aria-haspopup="listbox"`、`aria-expanded`，名称为「国家：所选国家」；列表为`role="listbox"`，条目为`role="option"` 与 `aria-selected`。
- 光标键、Home 和 End 可在列表中移动焦点，输入字母可按国家名称查找国家，按 Enter 或空格键选择该国家，按 Escape 关闭列表并把焦点返回到按钮上。
- 可见的标签文字标识了该字段；脚本将其与标签文字和提示关联。
- 浏览器将包含单个国家代码的必填字段视为未填写：当号码中国家代码后没有数字时，脚本会显示验证消息。
- 星号和箭头对辅助技术是不可见的。

## JavaScript

选择国家会修改字段值并为其创建冒泡事件 `input` 和 `change`。表单重置会恢复初始的编号和国家，并在不触发额外事件的情况下关闭列表。

:::example {id="components/country-code/form" label="在表单中" preview=sandbox log="input change" log_console=true log_open=false}
:::

`SF.CountryCode.setState(target, state)` 修改字段：`target`为外壳或其内部元素。状态字段：`value`, `disabled`, `open`, `iso2` 或 `dialCode`（选择国家）。更改 `value` 和国家将生成 `input` 和 `change`。

:::example {id="components/country-code/set-state" label="代码之国" preview=sandbox log="change" log_open=true}
:::

组件注册类 `CountryCode`。当 `window` 上触发 `sf-loader-init` 事件时，`SF.Loader` 已经可用。注册完成后，`SF.Loader.ready('CountryCode', callback)` 会传入该类。

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('CountryCode', (CountryCode) => {
  const field = new CountryCode({
    param: {label: '电话', name: 'phone', iso2: 'RU', useMask: true, placeholder: ''},
  });
  document.querySelector('#contacts').append(field.render());
}));
```

参数：`label`, `name`, `value`, `placeholder`, `hint`, `size` (`1/2`, `1`, `2`), `required`, `disabled`, `open`, `locale`, `iso2`, `dialCode`, `multiCountry`, `useMask`, `useCountryMasks`, `maskPattern`, `maskStyle` (`native` 或 `brackets`), `showCode`, `maxItems`, `countries` (自定义列表：`iso2`, `dialCode`, `maskPattern`, `label`), `flagBase`。默认类会设置标签文字 `Label` 和俄罗斯占位符：需显式指定。

## 类名

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-country-code` |
| 组成部分 | `sf-country-code-caret`, `sf-country-code-empty`, `sf-country-code-field`, `sf-country-code-flag`, `sf-country-code-flag-icon`, `sf-country-code-group`, `sf-country-code-hint`, `sf-country-code-item`, `sf-country-code-items`, `sf-country-code-label`, `sf-country-code-left`, `sf-country-code-list`, `sf-country-code-required`, `sf-country-code-search`, `sf-country-code-text` |
| 修饰类 | `sf-country-code--fixed-dial-code`, `sf-country-code--unknown` |
| 尺寸 | `sf-country-code--size-1`, `sf-country-code--size-1/2`, `sf-country-code--size-1/3`, `sf-country-code--size-2`, `sf-country-code--size-3` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

### 配置

以下变量用于配置组件。变量名称保持稳定，与属性一样，重命名或删除前会在变更日志中提前公告。Framework 不会为它们赋值，因此可以直接在组件上（`.sf-country-code`）或任意祖先元素上设置。它们控制默认外观，悬停、聚焦、按下、禁用和错误等状态会覆盖默认样式，保持清晰可辨。

| 变量 | 作用 | 默认值 |
| :--- | :--- | :--- |
| `--sf-country-code-background-color` | 在空闲状态下填充字段。 | `var(--sf-transparent)` |
| `--sf-country-code-border-color` | 空闲状态下的字段边界；在对焦、误操作和关闭状态下的字段边界。 | `var(--sf-outline)` |
| `--sf-country-code-radius` | 边框的圆角。 | `var(--sf-ui-radius-default)` |
| `--sf-country-code-color` | 空闲状态时编号的颜色；关闭状态下的属性。 | `var(--sf-on-surface)` |
| `--sf-country-code-list-background-color` | 开放国家列表的填充。 | `var(--sf-surface-popup)` |

```css
.sf-country-code {
  --sf-country-code-radius: 0;
}
```

### 组成结构

其余变量供组件内部使用，由修饰类赋值、由组件的各个部分读取。名称和实现可能随版本变化，项目不应直接设置。默认值来自区块的基础规则（`.sf-country-code`）；未提供默认值时，仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-country-code--flag-height` | `var(--sf-space-1)` | `--sf-country-code-flag-icon--height`, `--sf-country-code-flag-icon--width`, `--sf-icon--width`, `--sf-country-code-flag--height`, `--sf-country-code-flag--width` |
| `--sf-country-code--inset` | `var(--sf-space-1)` | `--sf-country-code-field--padding-inline-end`, `--sf-country-code-field--padding-inline-start`, `--sf-country-code--flag-height`, `padding-inline`, `--sf-country-code-item--padding-inline-start`, `--sf-country-code-item--padding-inline-end` |
| `--sf-country-code-field--background-color` | 未指定，由修饰类设置，例如 `.sf-country-code .sf-country-code-field`：`var(--sf-country-code-background-color, var(--sf-transparent))` | `background-color` |
| `--sf-country-code-field--border` | 未指定，由修饰类设置，例如 `.sf-country-code .sf-country-code-field`：`var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-color` |
| `--sf-country-code-field--border-color` | 未指定，由修饰类设置，例如 `.sf-country-code .sf-country-code-field`：`var(--sf-country-code-border-color, var(--sf-outline))` | `border-color` |
| `--sf-country-code-field--border-end-end-radius` | 未指定，由修饰类设置，例如 `.sf-country-code .sf-country-code-field`：`var(--sf-country-code-radius, var(--sf-ui-radius-default))` | `border-end-end-radius` |
| `--sf-country-code-field--border-end-start-radius` | 未指定，由修饰类设置，例如 `.sf-country-code .sf-country-code-field`：`var(--sf-country-code-radius, var(--sf-ui-radius-default))` | `border-end-start-radius` |
| `--sf-country-code-field--border-start-end-radius` | 未指定，由修饰类设置，例如 `.sf-country-code .sf-country-code-field`：`var(--sf-country-code-radius, var(--sf-ui-radius-default))` | `border-start-end-radius` |
| `--sf-country-code-field--border-start-start-radius` | 未指定，由修饰类设置，例如 `.sf-country-code .sf-country-code-field`：`var(--sf-country-code-radius, var(--sf-ui-radius-default))` | `border-start-start-radius` |
| `--sf-country-code-field--padding-bottom` | 未指定，由修饰类设置，例如 `.sf-country-code.sf-country-code--size-1 .sf-country-code-field`：`calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))` | `padding-bottom` |
| `--sf-country-code-field--padding-inline-end` | 未指定，由修饰类设置，例如 `.sf-country-code.sf-country-code--size-1 .sf-country-code-field`：`calc(var(--sf-country-code--inset) - var(--sf-px))` | `padding-inline-end` |
| `--sf-country-code-field--padding-inline-start` | 未指定，由修饰类设置，例如 `.sf-country-code.sf-country-code--size-1 .sf-country-code-field`：`calc(var(--sf-country-code--inset) - var(--sf-px))` | `padding-inline-start` |
| `--sf-country-code-field--padding-top` | 未指定，由修饰类设置，例如 `.sf-country-code.sf-country-code--size-1 .sf-country-code-field`：`calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px))` | `padding-top` |
| `--sf-country-code-flag--background-color` | 未指定，由修饰类设置，例如 `.sf-country-code .sf-country-code-flag`：`transparent` | `background-color` |
| `--sf-country-code-flag--font-size` | 未指定，由修饰类设置，例如 `.sf-country-code--size-1 .sf-country-code-flag`：`var(--sf-text-size-3)` | `font-size` |
| `--sf-country-code-flag--height` | 未指定，由修饰类设置，例如 `.sf-country-code--size-1 .sf-country-code-flag`：`var(--sf-text-height-1/3)` | `height` |
| `--sf-country-code-flag--width` | 未指定，由修饰类设置，例如 `.sf-country-code--size-1 .sf-country-code-flag`：`var(--sf-text-size-3)` | `width` |
| `--sf-country-code-flag-icon--background-color` | 未指定，由修饰类设置，例如 `.sf-country-code .sf-country-code-flag-icon`：`transparent` | `background-color` |
| `--sf-country-code-flag-icon--font-size` | 未指定，由修饰类设置，例如 `.sf-country-code.sf-country-code--size-1 .sf-country-code-flag-icon`：`var(--sf-text-size-6)` | `font-size` |
| `--sf-country-code-flag-icon--height` | 未指定，由修饰类设置，例如 `.sf-country-code.sf-country-code--size-1 .sf-country-code-flag-icon`：`var(--sf-country-code--flag-height)` | `height` |
| `--sf-country-code-flag-icon--opacity` | 未指定，由修饰类设置，例如 `.sf-country-code:has(input:disabled) .sf-country-code-flag-icon`：`var(--sf-opacity-60)` | `opacity` |
| `--sf-country-code-flag-icon--width` | 未指定，由修饰类设置，例如 `.sf-country-code.sf-country-code--size-1 .sf-country-code-flag-icon`：`calc(var(--sf-country-code--flag-height) * 1.4)` | `width` |
| `--sf-country-code-hint--color` | 未指定，由修饰类设置，例如 `.sf-country-code .sf-country-code-hint`：`var(--sf-on-surface-variant)` | `color` |
| `--sf-country-code-hint--font-family` | 未指定，由修饰类设置，例如 `.sf-country-code .sf-country-code-hint`：`var(--sf-text--family)` | `font-family` |
| `--sf-country-code-hint--font-size` | 未指定，由修饰类设置，例如 `.sf-country-code.sf-country-code--size-1 .sf-country-code-hint`：`var(--sf-text-size-1/2)` | `font-size` |
| `--sf-country-code-hint--font-weight` | 未指定，由修饰类设置，例如 `.sf-country-code .sf-country-code-hint`：`var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-country-code-hint--line-height` | 未指定，由修饰类设置，例如 `.sf-country-code.sf-country-code--size-1 .sf-country-code-hint`：`var(--sf-text-height-1/2)` | `line-height` |
| `--sf-country-code-input--background-color` | 未指定，由修饰类设置，例如 `.sf-country-code .sf-country-code-field input`：`transparent` | `background-color` |
| `--sf-country-code-input--color` | 未指定，由修饰类设置，例如 `.sf-country-code input`：`var(--sf-country-code-color, var(--sf-on-surface))` | `color`, `caret-color` |
| `--sf-country-code-input--font-family` | 未指定，由修饰类设置，例如 `.sf-country-code.sf-country-code--size-1 input`：`var(--sf-text--family)` | `font-family` |
| `--sf-country-code-input--font-size` | 未指定，由修饰类设置，例如 `.sf-country-code.sf-country-code--size-1 input`：`var(--sf-text-size-1)` | `font-size` |
| `--sf-country-code-input--font-weight` | 未指定，由修饰类设置，例如 `.sf-country-code.sf-country-code--size-1 input`：`var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-country-code-input--line-height` | 未指定，由修饰类设置，例如 `.sf-country-code.sf-country-code--size-1 input`：`var(--sf-text-height-1)` | `line-height` |
| `--sf-country-code-input--padding-inline-end` | 未指定，由修饰类设置，例如 `.sf-country-code.sf-country-code--size-1 input`：`calc(var(--sf-px) * 0)` | `padding-inline-end` |
| `--sf-country-code-input--padding-inline-start` | 未指定，由修饰类设置，例如 `.sf-country-code.sf-country-code--size-1 input`：`var(--sf-space-1/4)` | `padding-inline-start` |
| `--sf-country-code-item--background-color` | 未指定，由修饰类设置，例如 `.sf-country-code .sf-country-code-item`：`transparent` | `background-color`, `--sf-surface-place-fill` |
| `--sf-country-code-item--color` | 未指定，由修饰类设置，例如 `.sf-country-code .sf-country-code-item`：`var(--sf-on-surface)` | `color` |
| `--sf-country-code-item--font-family` | 未指定，由修饰类设置，例如 `.sf-country-code.sf-country-code--size-1 .sf-country-code-item`：`var(--sf-text--family)` | `font-family` |
| `--sf-country-code-item--font-size` | 未指定，由修饰类设置，例如 `.sf-country-code.sf-country-code--size-1 .sf-country-code-item`：`var(--sf-text-size-1)` | `font-size` |
| `--sf-country-code-item--font-weight` | 未指定，由修饰类设置，例如 `.sf-country-code.sf-country-code--size-1 .sf-country-code-item`：`var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-country-code-item--gap` | 未指定，由修饰类设置，例如 `.sf-country-code .sf-country-code-item`：`var(--sf-space-1/3)` | `gap` |
| `--sf-country-code-item--line-height` | 未指定，由修饰类设置，例如 `.sf-country-code.sf-country-code--size-1 .sf-country-code-item`：`var(--sf-text-height-1)` | `line-height`, `--sf-icon--font-size`, `--sf-icon--height` |
| `--sf-country-code-item--padding-bottom` | 未指定，由修饰类设置，例如 `.sf-country-code--size-1 .sf-country-code-item`：`var(--sf-ui-1/2--space-y)` | `padding-bottom` |
| `--sf-country-code-item--padding-inline-end` | 未指定，由修饰类设置，例如 `.sf-country-code--size-1 .sf-country-code-item`：`var(--sf-ui-1/2--space-y)` | `padding-inline-end` |
| `--sf-country-code-item--padding-inline-start` | 未指定，由修饰类设置，例如 `.sf-country-code--size-1 .sf-country-code-item`：`var(--sf-ui-1/2--space-y)` | `padding-inline-start` |
| `--sf-country-code-item--padding-top` | 未指定，由修饰类设置，例如 `.sf-country-code--size-1 .sf-country-code-item`：`var(--sf-ui-1/2--space-y)` | `padding-top` |
| `--sf-country-code-label--background-color` | 未指定，由修饰类设置，例如 `.sf-country-code .sf-country-code-label`：`transparent` | `background-color` |
| `--sf-country-code-label--gap` | 未指定，由修饰类设置，例如 `.sf-country-code .sf-country-code-label`：`var(--sf-space-1/4)` | `gap` |
| `--sf-country-code-left--background-color` | 未指定，由修饰类设置，例如 `.sf-country-code .sf-country-code-left`：`transparent` | `background-color` |
| `--sf-country-code-list--background-color` | 未指定，由修饰类设置，例如 `.sf-country-code.open .sf-country-code-list`：`var(--sf-country-code-list-background-color, var(--sf-surface-popup))` | `background-color` |
| `--sf-country-code-list--box-shadow` | 未指定，由修饰类设置，例如 `.sf-country-code.open .sf-country-code-list`：`var(--sf-shadow-overlay)` | `box-shadow` |
| `--sf-country-code-list--padding-bottom` | 未指定，由修饰类设置，例如 `.sf-country-code.open .sf-country-code-list`：`var(--sf-space-1/3)` | `padding-bottom` |
| `--sf-country-code-list--padding-inline-end` | 未指定，由修饰类设置，例如 `.sf-country-code.open .sf-country-code-list`：`var(--sf-space-1/3)` | `padding-inline-end`, `--sf-country-code-item--padding-inline-end` |
| `--sf-country-code-list--padding-inline-start` | 未指定，由修饰类设置，例如 `.sf-country-code.open .sf-country-code-list`：`var(--sf-space-1/3)` | `padding-inline-start`, `padding-inline`, `--sf-country-code-item--padding-inline-start` |
| `--sf-country-code-list--padding-top` | 未指定，由修饰类设置，例如 `.sf-country-code.open .sf-country-code-list`：`var(--sf-space-1/3)` | `padding-top` |
| `--sf-country-code-placeholder--color` | 未指定，由修饰类设置，例如 `.sf-country-code .sf-country-code-field input::-webkit-input-placeholder`：`var(--sf-on-surface-variant)` | `color` |
| `--sf-country-code-placeholder--font-family` | 未指定，由修饰类设置，例如 `.sf-country-code .sf-country-code-field input::-webkit-input-placeholder`：`var(--sf-text--family)` | `font-family` |
| `--sf-country-code-placeholder--font-size` | 未指定，由修饰类设置，例如 `.sf-country-code--size-1 .sf-country-code-field input::-webkit-input-placeholder`：`var(--sf-text-size-1)` | `font-size` |
| `--sf-country-code-placeholder--line-height` | 未指定，由修饰类设置，例如 `.sf-country-code--size-1 .sf-country-code-field input::-webkit-input-placeholder`：`var(--sf-text-height-1)` | `line-height` |
| `--sf-country-code-required--color` | 未指定，由修饰类设置，例如 `.sf-country-code .sf-country-code-required`：`var(--sf-on-surface)` | `color` |
| `--sf-country-code-required--font-family` | 未指定，由修饰类设置，例如 `.sf-country-code .sf-country-code-required`：`var(--sf-text--family)` | `font-family` |
| `--sf-country-code-required--font-size` | 未指定，由修饰类设置，例如 `.sf-country-code.sf-country-code--size-1 .sf-country-code-required`：`var(--sf-text-size-1/2)` | `font-size` |
| `--sf-country-code-required--font-weight` | 未指定，由修饰类设置，例如 `.sf-country-code .sf-country-code-required`：`var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-country-code-required--line-height` | 未指定，由修饰类设置，例如 `.sf-country-code.sf-country-code--size-1 .sf-country-code-required`：`var(--sf-text-height-1/2)` | `line-height` |
| `--sf-country-code-row--block-size` | 未指定，由修饰类设置，例如 `.sf-country-code.sf-country-code--size-1/2`：`var(--sf-ui-1/2--control-height)` | `height`, `block-size`, `max-height`, `max-block-size` |
| `--sf-country-code-text--color` | 未指定，由修饰类设置，例如 `.sf-country-code .sf-country-code-text`：`var(--sf-on-surface)` | `color` |
| `--sf-country-code-text--font-family` | 未指定，由修饰类设置，例如 `.sf-country-code .sf-country-code-text`：`var(--sf-text--family)` | `font-family` |
| `--sf-country-code-text--font-size` | 未指定，由修饰类设置，例如 `.sf-country-code.sf-country-code--size-1 .sf-country-code-text`：`var(--sf-text-size-1/2)` | `font-size` |
| `--sf-country-code-text--font-weight` | 未指定，由修饰类设置，例如 `.sf-country-code .sf-country-code-text`：`var(--sf-font-weight-regular)` | `font-weight` |
| `--sf-country-code-text--line-height` | 未指定，由修饰类设置，例如 `.sf-country-code.sf-country-code--size-1 .sf-country-code-text`：`var(--sf-text-height-1/2)` | `line-height` |

## 另请参阅

- [文本输入框](/zh-hans/components/forms/inputs/)
- [旗帜](/zh-hans/components/content/flag/)
- [国家代码为智能组件](/zh-hans/smart/forms/country-code/)
