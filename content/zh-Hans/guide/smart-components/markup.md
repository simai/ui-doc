---
title: "标记与模板"
description: "了解默认模板如何定义组件标记、HTML 模板如何编译为 Lit、状态如何反映在标记中，以及服务器如何输出静态标记并由浏览器接管。"
---

# 标记与模板

按照标准，智能组件的标记由使用 SIMAI Framework 类名的 HTML 模板定义，模板在构建时编译。这是标准规定的目标。当前发布的组件仍使用 JavaScript（`js/templates/`）渲染标记，并用快照记录初始视图，详见[首屏渲染与延迟加载](/zh-hans/guide/smart-components/first-paint/)。本页介绍模板语法、如何从标记读取状态，以及由服务器输出的静态标记。

## 默认模板定义标记

`default` 模板使用 SIMAI Framework 的 CSS 类描述组件标记。类名提供统一的视觉语言，因此可以直接编写新的智能组件，无需先开发一个纯 CSS 类组件。

## 模板语法

| 记录 | 作用 |
|:---|:---|
| `{{name}}` | 文本或属性值的一部分 |
| `:attr="name"` | 从值生成 HTML 属性；`false`、`null` 和空字符串都会移除该属性。对 `checked`、`value` 和 `disabled`，还会同步设置对应的 JavaScript 属性。 |
| `@event="action"` | 执行 `behaviour.js` 中的操作 |
| `if="name"` | 元素存在，但仅当值为真时 |
| `each="item in name" key="item.id"` | 元素对每条记录重复；`key` 为必填 |
| `<x-include name="…">` | 插入由通用特征带来的模板部分 |

- 模板中的名称可以是设置、值或 `behaviour.js` 中的计算值。允许使用 `!name` 和 `a || b`；更复杂的逻辑应通过计算值表达。
- 嵌套的 `each` 来自另一个列表：`each="column in columns"`。
- 在重复项中，`{{row.x}}`、`:attr="row.x"` 和 `@event="action(row)"` 都可以访问当前记录；记录自身的状态通过 `{{row.@current}}` 读取。
- 用户正在输入的文本字段仅在未获得焦点时才接收 `:value`，以免光标跳动。
- 在 JavaScript 中编写 Lit 模板是现有组件使用的过渡方式。

**模板在构建时编译为 Lit。** 标准规定模板语法，未绑定渲染引擎。构建过程将模板编译为 Lit 模板，具体的更新、按键重复、事件处理、HTML 属性及 JavaScript 属性赋值都由 Lit 完成。未来可在不改动清单和模板的前提下切换编译目标。标准本身不实现渲染引擎。

下面的示例用于说明模板语法；发行包内 `sf-switch` 的实际标记在本页后面给出：

```html
<label class="sf-switch flex items-cross-center gap-1/2">
  <input type="checkbox" class="sf-switch-input" role="switch"
         :name="name" :value="value" :checked="checked" :disabled="disabled">
  <span class="sf-switch-track"></span>
  <span class="sf-switch-label" if="label">{{label}}</span>
</label>

<ul class="sf-list">
  <li each="row in items" key="row.id" :aria-current="row.@current">
    <button type="button" @click="open(row)">{{row.title}}</button>
  </li>
</ul>
```

## 从标记读取状态

状态的外观可以直接从标记中确定：`:checked`、`[disabled]`、`[aria-*]`，以及模板写入的属性或类。组件的外观不能依赖脚本稍后追加的类名。

- **可见但不作为值公开的状态**，例如到达范围边界、值来自继承或正在拖动内容经过元素，应声明为宿主属性：

  ```json
  "host-states": {"data-at-min": "boolean", "data-at-max": "boolean", "data-inherited": "boolean"}
  ```

它们无意义且不发送 `change`。
- 如果组件的外观取决于这种状态，就必须将状态反映到宿主元素并在 `host-states` 中声明。通过脚本写入状态类无法通过检查。
- 焦点环绘制 `:focus-visible`，而非脚本中的类。

## 静态标记

**构建时的处理。** 构建过程在浏览器中打开每个组件的每个示例，把渲染结果保存为静态 HTML 快照，与源码一起提交并随组件分发，详见[构建时生成快照](/zh-hans/guide/smart-components/first-paint/#构建时生成快照)：

| 文件 | 那是什么？ |
|:---|:---|
| `static/<模板>/<示例>.html` | 示例的预置标记 |
| `static/<模板>/<示例>.skeleton.html` | 骨架示例：该组件的数据稍后到达 |
| `static/sheets.json` | 标记依赖哪些样式表（核心、组件、图标、工具类族），以及 `<html>` 是否需要主题类。 |

只加载 `core.css` 并不足够：以开关为例，它还需要十张样式表，并且 `<html>` 上要有 `theme-light` 或 `theme-dark` 类。

**谁负责输出。** 静态标记是组件的首次渲染结果。Larena、Bitrix 等服务器、Docara 静态页面和纯 CSS 类组件的文档都可以直接输出这些标记；它们也可以使用标为服务器安全的设置自行渲染模板。

**哪些模板可静态渲染。** 模板中的每个名称都必须属于以下类别之一：

- 设置
- 具有默认值；
- 仅根据设置计算的纯值（`"computed": {"state-classes": {"from": ["checked", "disabled"]}}`）。可用模板语法编写一次，或在 JavaScript 和服务器端分别实现。

列表和对象以宿主内的 JSON 数据块 `<script type="application/json" data-sf-settings>` 传入；元素在首次渲染前读取。对于只有浏览器才知道的数据（尺寸、焦点、端口数据），可使用静态替代模板 `skeleton.html`，其外框与组件加载完毕后的外框相同。详见[首屏渲染与延迟加载](/zh-hans/guide/smart-components/first-paint/)。

## 浏览器接管标记

动态元素位于静态标记之上：

1. 在首次渲染的一帧内，**接管或替换**带有 `data-sf-static` 标记的静态子节点，不会将动态内容并排追加到旧节点旁边；
2. 在相同设置下提供相同的 DOM；
3. **从宿主属性读取初始值**，而非从静态子节点读取，因此即使二者不一致，也不会意外反转状态；
4. **向表单发送与静态标记相同的价值**。

接管逻辑由智能元素的共享基类统一实现。在服务端生成的父组件中，已输出的部件只接管自己的那部分标记，不会再渲染一份。页面上存在静态标记或骨架屏时，核心不会隐藏整个页面；只有两者皆无且尚未定义的元素才允许暂时隐藏。

以下是随发行包提供的 `sf-switch` 的快照（示例 `reference`，文件 `static/default/reference.html`）。服务器直接输出这个文件，无需根据前面的语法示例重新拼装标记：

```html
<sf-switch style="display: contents;">
  <label class="sf-switch sf-switch--size-1 flex" data-sf-switch-bound="1" data-sf-static>
    <span class="sf-switch-toggler transition flex items-cross-center content-main-start">
      <input type="checkbox" role="switch" value="on">
      <span class="sf-switch-inner transition" aria-hidden="true"></span>
    </span>
  </label>
</sf-switch>
```

静态渲染的前提是标记本身能反映状态。如果把状态外观留给脚本处理，已打开的开关在静态页面上就会被错误地画成关闭状态。

## 电子邮件不在适用范围内

SIMAI Framework 的样式表使用 `@layer`、`var()`、`:has()` 和 `light-dark()`。邮件客户端通常会剔除这些内容以及表单。如果展示组件需要邮件版，应在单独的构建步骤中生成带内联样式的独立模板。

## 另请参阅

- [外观](/zh-hans/guide/smart-components/look/)介绍何时使用其他模板，何时只需调整设置。
- [记录、行与节点](/zh-hans/guide/smart-components/entries/)介绍记录状态 `row.@current`。
- [检查](/zh-hans/guide/smart-components/quality/)介绍静态标记与接管过程的验证。
