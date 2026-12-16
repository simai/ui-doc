---
title: "折叠面板"
description: "根据数据或标记生成可展开的区块，适用于字段组、设置面板和常见问题。"
---

# 折叠面板

:badge[sf-accordion]{variant=outline scheme=on-surface size=1/2} :badge[1.2.6]{variant=outline scheme=on-surface size=1/2}

折叠面板把一份内容分成若干区块，点击区块标题即可展开或收起。适合展示记录的字段组、设置项或常见问题。可用数据或 `<details>` 元素定义区块，其尺寸、样式、徽标和单项展开模式与 CSS 类版本一致。要切换同一对象的不同视图，请使用[选项卡](/zh-hans/smart/navigation/tabs/)。

静态标记可使用基于 CSS 类的[折叠面板](/zh-hans/components/content/accordion/)，无需 JavaScript。

## 示例

:::example {id="smart-components/accordion/overview" label="三个区块，展开一个" preview=sandbox log="sf-accordion-toggle" log_console=true log_open=false}
:::

## 标记

用 `items` 的 `{id, title, content, open, disabled, icon, badge}` 对象数组定义区块。通过 JS 属性传入数组，或通过 HTML 属性传入同一数组的 JSON 字符串。

```html
<sf-accordion items='[{"id":"main","title":"基本信息","content":"名称和说明."}]'></sf-accordion>
```

通过 `id` 在方法和事件中标识区块。未指定时，按顺序生成 `section-1`、`section-2` 等名称。

- `content` 只接受纯文本。要插入标记，请用插槽，例如 `{"id": "help", "title": "帮助", "slot": "help"}`，再提供带有 `slot="help"` 的子元素。
- 不指定 `items` 时，组件使用内部带 `<summary>` 的 `<details>`，并按数据区块的样式呈现。需要链接、列表或表单字段时，可以这样编写：

```html
<sf-accordion>
  <details open>
    <summary>用标记定义的区块</summary>
    <p>内容中包含 <a href="#">链接</a>.</p>
  </details>
</sf-accordion>
```

:::example {id="smart-components/accordion/markup" label="用 details 元素定义区块"}
:::

## 变体

### 表面样式

`appearance` · 默认值：`flush` · [参考](#属性)

`appearance` 控制外观。默认的 `flush` 无底色、无圆角，以线条分隔区块，适合嵌入页面、卡片和面板。`default` 为区块添加底色，`outline` 只显示细边框。嵌套在区块中的折叠面板始终绘制分隔线。

:::example {id="smart-components/accordion/appearance" label="flush、default 和 outline 三种外观"}
:::

### 尺寸

`size` · [参考](#属性)

省略 `size` 时，标题区留出较大间距，适合正文页面。设置 `size` 可使标题栏与同尺寸的 `sf-input` 和 `sf-button` 等高，适用于并排放置字段的面板。

:::example {id="smart-components/accordion/sizes" label="1/2、1 和 2 三种尺寸"}
:::

### 图标

`marker` · 默认值：`chevron` · [参考](#属性)

`marker` 指定展开标记，默认为箭头，也可用加减号（`plus-minus`）。

:::example {id="smart-components/accordion/marker" label="箭头和加减号"}
:::

### 每次只展开一个区块

`single` · [参考](#属性)

设置 `single` 后，展开一个区块会收起之前的区块，适合阅读常见问题。

:::example {id="smart-components/accordion/single" label="常见问题：single 模式"}
:::

### 只有一个区块

`single-section` · 默认值：`static` · [参考](#属性)

只有一个区块时，内容会直接显示，点击标题不会切换。设置 `single-section="toggle"` 可保留展开和收起功能，适用于稍后还会增加区块的列表。

:::example {id="smart-components/accordion/single-section" label="只有一个区块"}
:::

## 状态

### 展开

`open: true` 表示初始展开。其余区块会保持收起，直到用户将其展开。

:::example {id="smart-components/accordion/state-open" label="展开和收起的区块"}
:::

### 禁用

`disabled: true` 禁用标题，区块无法展开，键盘导航也会跳过该标题。

:::example {id="smart-components/accordion/state-disabled" label="可用与禁用的区块"}
:::

## 行为

### 通过代码控制区块并监听事件

`open(id)`、`close(id)` 和 `toggle(id)` 分别展开、收起或切换区块，并返回状态是否发生变化。`isOpen(id)` 返回指定区块当前是否展开。每次展开或收起都会触发 `sf-accordion-toggle`，携带 `id`、`open` 和 `source`。用户操作时来源为 `user`，调用方法时为 `method`。在 `single` 模式下，因此被收起的区块会随后触发自己的事件。

```js
const faq = document.querySelector('sf-accordion');
faq.addEventListener('sf-accordion-toggle', (event) => {
  if (event.detail.open) history.replaceState(null, '', `#${event.detail.id}`);
});
faq.open(location.hash.slice(1));
```

示例中的按钮调用 `open()` 和 `toggle()`。示例框没有独立地址，浏览器不允许它调用 `replaceState`，因此区块下方用一行文字显示已展开区块的地址。日志中的 `user` 和 `method` 表明操作来自用户还是方法调用。

:::example {id="smart-components/accordion/from-code" label="用代码控制区块" preview=sandbox log="sf-accordion-toggle" log_open=true}
:::

## 无障碍

- 标题为按钮，位于 `heading-level` 指定级别的标题元素内（默认为 3），带有 `aria-expanded` 和 `aria-controls`。
- `Enter` 和 `Space` 展开或收起区块；`↓` 和 `↑` 在标题间循环移动；`Home` 和 `End` 移至第一个和最后一个标题。禁用的标题会被跳过。
- 当区块不超过六个时，每个内容区都是以对应标题命名的区域。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 值 | 行为 |
| :--- | :--- | :--- | :--- | :--- |
| `single` | 是/否 | 否 | — | 每次只展开一个区块，展开其他区块会收起当前区块。 |
| `size` | 字符串 | 空 | 空、`1/3`、`1/2`、`1`、`2`、`3` | 标题高度与相同尺寸的字段和按钮一致，例如 `1`。省略时使用适合正文的宽松标题栏。 |
| `appearance` | 字符串 | `flush` | `default`, `outline`, `flush` | 默认为 `flush`（C154 (2)）：无底色、无圆角，使用分隔线，适合页面、卡片和面板。`default` 使用具有层次感的底色，`outline` 使用无底色的细边框。嵌套面板始终绘制分隔线（C154 (8)）。 |
| `marker` | 字符串 | `chevron` | `chevron`, `plus-minus` | 用箭头或加减号表示区块的展开和收起状态。 |
| `single-section` | 字符串 | `static` | `static`, `toggle` | 只有一个区块时直接显示内容，点击标题不会收起。使用 toggle 可保留切换行为，方便以后增加其他区块。 |
| `heading-level` | 整数 | `3` | 2 至 6 | 区块标题的级别（role heading、aria-level）。 |
| `link` | 是/否 | 否 | — | 区块元素使用自身的 id 作为地址锚点（C154 (5)）。页面加载或触发 `hashchange` 时，地址中的 `#id` 会展开区块并滚动到对应位置。点击展开区块时，通过 `history.replaceState` 写入 `#id`，不新增历史记录。 |
| `expand-all` | 是/否 | 否 | — | “全部展开／全部收起”（C154 (7)）：当区块至少有五个且未启用 `single` 时，在区块上方行末显示 `ghost` 按钮。它会展开所有可展开的区块；全部展开后，按钮变为“全部收起”，点击即可收起全部区块。每个状态发生变化的区块都会触发 `sf-accordion-toggle`，其 `source` 为 `user`。 |
| `items` | 对象数组 | `[]` | 例如 `[{"id":"main","title":"基本信息","content":"名称和说明","open":true},{"id":"seo","title":"SEO","content":"页面标题","badge":"3"}]` | 区块数组 `[{id, title, content \| slot, open?, disabled?, icon?, badge?, summary?}]`：通过 JS 属性传入数组，或通过 HTML 属性传入 JSON。省略 `items` 时，使用内部的 `<details>`（支持 `data-id`、`data-icon`、`data-badge`、`data-summary` 和 `data-disabled`）。 |

#### 所有组件的通用属性

| 属性 | 类型 | 默认值 | 值 | 行为 |
| :--- | :--- | :--- | :--- | :--- |
| `template` | 字符串 | `default` | — | 渲染模板名称，内置模板为 `default`。 |
| `root-class` | 字符串 | 空 | — | 为渲染出的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染出的元素添加自定义样式，例如 `max-width: 20rem`。 |

每个属性都对应同名的 camelCase 元素属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的元素属性名为 `templateName`。

### 方法

| 方法 | 返回值 | 行为 |
| :--- | :--- | :--- |
| `open(args: object\|string)` | 是/否 | 展开指定 id 的区块。在 single 模式下，原先展开的区块会收起。每个状态变化的区块都会触发 sf-accordion-toggle，来源为 method。返回状态是否发生变化。 |
| `close(args: object\|string)` | 是/否 | 收起指定 id 的区块，返回状态是否发生变化。 |
| `toggle(args: object\|string)` | 是/否 | 展开已收起的区块，或收起已展开的区块。返回状态是否发生变化。 |
| `isOpen(id: string)` | 是/否 | 查询指定 id 的区块是否展开。只有一个区块时，始终处于展开状态。 |

### 事件

事件由元素自身发出并冒泡，事件名中的动词来自[通用词汇表](/zh-hans/guide/smart-components/names/)。基类的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
| :--- | :--- | :--- |
| `sf-accordion-toggle` | `{ id: any, open: boolean, source: "user" \| "method", section: object }` | — |

### 组件信息

|  |  |
| :--- | :--- |
| 标签 | `<sf-accordion>`，契约 `smart.accordion`，版本 `1.2.6` |
| 发行版本 | Framework 版本 `ui-22467e65a6a9` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：后续版本可能调整。已在 Studio 中运行，尚未在产品中验证。 |
| 代码加载前 | 代码加载时，服务器通过 `data-sf-skeleton="block"` 为组件预留块状骨架。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 组件自行设置无障碍名称。支持的按键为 `Tab`、`Enter`、`空格`、`↓`、`↑`、`Home` 和 `End`。 |
| 源文件 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/accordion` |
| 类名规则 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-accordion` |

## 另请参阅

- [CSS 类折叠面板](/zh-hans/components/content/accordion/)：相同组件的静态标记。
- [选项卡](/zh-hans/smart/navigation/tabs/)：切换同一对象的不同视图。
