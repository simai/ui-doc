---
title: "图标按钮"
description: "使用带单个图标和无障碍名称的紧凑型按钮执行操作。"
---

# 图标按钮

:badge[sf-button-icon]{variant=outline scheme=on-surface size=1/2} :badge[1.14.2]{variant=outline scheme=on-surface size=1/2}

图标按钮用一个图标表示操作，例如编辑、分享、关闭或打开菜单。它适合工具栏和表格行等放不下文字标签、且图标含义明确的地方。如果用户可能猜不出其用途，请使用[带标签的按钮](/zh-hans/smart/actions/buttons/)。

无 JavaScript 的静态标记可使用[基于 CSS 类的图标按钮](/zh-hans/components/actions/icon-buttons/)。

## 示例

:::example {id="smart-components/icon-buttons/overview" label="并排的图标按钮"}
:::

为按钮指定图标和无障碍名称：

```html
<sf-button-icon icon="edit" aria-label="编辑"></sf-button-icon>
```

图标名称无法提供，因此`aria-label`是必需的。可以在绘制后设置新名称：按钮将立即获得该名称。

## 适用场景

- **图标不配文字也容易理解。** 铅笔、垃圾桶、叉号或省略号通常符合这个条件。如果含义难以判断，请使用[带标签的按钮](/zh-hans/smart/actions/buttons/)。
- **空间不足。** 工具栏、表格行、卡片标题。
- **重复操作。** 表格中每行的同一图标按钮比标签读取更快。
- **名称应描述操作和目标对象。** “删除行”，而不是“回收站”。

## 外观设置

外观、颜色、尺寸和形状分别由独立属性设置，与[按钮](/zh-hans/smart/actions/buttons/#外观设置)一致。

### 外观

`appearance` · 默认值 `default` · [属性参考](#属性)

该视图显示了操作的重要性，与其他操作并列展示。

:::example {id="smart-components/icon-buttons/appearance" label="外观样式" preview=inline}
:::

| 值 | 适用场景 |
|:---|:---|
| `default` | 面板的主要操作 |
| `tonal` | 重要的，但不是核心的 |
| `outline` | 次要的位于主要元素旁边 |
| `ghost` | 最简单的情况：无背景和边框，直到鼠标悬停；在表格行、窗口或卡片的标题区域，位于文本旁边。 |
| `plain` | 始终无背景和边框，只改变图标颜色。适合嵌入其他元素，例如字段内操作、帮助图标、代码块中的复制按钮，以及表头中的列设置齿轮 |
| `toggle` | 控件行中低强调的切换项，适合切换视图、面板或收藏状态。关闭时无背景，开启（`pressed`）时显示柔和的主色背景和细边框，图标保持空心 |

### 颜色与状态

`scheme`, `status` · 默认值 `scheme="primary"` · [属性参考](#属性)

颜色将强调操作与中性操作区分开来，而状态则标示危险。

:::example {id="smart-components/icon-buttons/scheme" label="颜色" preview=inline}
:::

| 值 | 适用场景 |
|:---|:---|
| `primary` | 突出操作 |
| `on-surface` | 行和面板中的中性操作 |
| `on-surface-variant` | 带有图标按钮，位于字段旁边或面板顶部；以 `default` 形式呈现，与 `on-surface` 相同 |

`status="danger"` 使用红色错误色，适合删除及其他不可撤销的操作。按钮的交互行为不变。

### 图标

`icon`, `filled`, `kind` · 默认值 `icon="add"` · [属性参考](#属性)

图标表示操作。填充的图标表示已启用，而关闭按钮绘制其标志。

:::example {id="smart-components/icon-buttons/content" label="图标" preview=inline}
:::

| 属性 | 作用 |
|:---|:---|
| `icon` | 图标名称 Material Symbols |
| `filled` | 相同图标样式：已选中，标记为 favorites |

其图像由子元素传入 `slot="icon"`。

关闭按钮 — 一个独立的组件： [`<sf-button-close>`](/zh-hans/smart/actions/close/).

### 尺寸

`size` · 默认值 `1` · [属性参考](#属性)

尺寸会将按钮调整为适应其所在字段和行的大小。

:::example {id="smart-components/icon-buttons/sizes" label="尺寸" preview=inline}
:::

| 值 | 适用场景 |
|:---|:---|
| `1/3` | 最密集的区域：表格行、单元格 |
| `1/2` | 工具栏和紧凑型表单 |
| `1` | 表单、对话框和面板 |
| `2` | 页面上的显著操作 |
| `3` | 空屏的主要操作 |

图标按钮与带有标签的按钮高度相同，字段大小也相同。

### 圆角

`radius` · [属性参考](#属性)

圆角会根据相邻元素的形状调整按钮的外观。

:::example {id="smart-components/icon-buttons/radius" label="圆角" preview=inline}
:::

`square` 去除圆角，`rounded` 使按钮呈圆形。缺少属性时，按钮会像所有控件一样具有圆角。

### 按钮组

`segment` · [属性参考](#属性)

相关操作依次排列，并作为一个包含多个部分的按钮整体读取。该组中的每个按钮执行各自的操作。

:::example {id="smart-components/icon-buttons/segments" label="紧密排列的图标按钮"}
:::

`segment` 的取值和无障碍规则见[按钮组](/zh-hans/smart/actions/buttons/#按钮组)。如果几个按钮只能选一个，例如选择文字对齐方式，请使用[分段选择器](/zh-hans/smart/actions/segmented/)。

### 计数器和点

`badge-count`, `badge-dot`, `badge-cap`, `badge-label` · [属性参考](#属性)

角落的按钮计数器显示新内容的数量，而点则表示有新内容。

:::example {id="smart-components/icon-buttons/badge" label="计数器和点" preview=inline}
:::

| 属性 | 作用 |
|:---|:---|
| `badge-count` | 数值大于 `0`; `0` 或为空时隐藏计数器 |
| `badge-dot` | 没有数字的圆点表示有新内容 |
| `badge-cap` | 阈值，默认值 `99`：大于阈值的数字将显示为 `99+` |
| `badge-label` | 自定义“未读”表述：通过 `\|` 以 `{count}` 替代数字 |

计数器与图标按钮一同增长，在 `1/3` 和 `1/2` 的尺寸上绘制一个点：

:::example {id="smart-components/icon-buttons/badge-sizes" label="尺寸计数器" preview=inline}
:::

按钮的无障碍名称始终包含准确数量，例如“通知，3 条未读”。计数徽标的结构见[锚定徽标](/zh-hans/components/feedback/badges/#锚状徽标)。

## 状态

悬停、点击和焦点状态由按钮自身展示。其他状态通过属性设置。

### 禁用

`disabled` · [属性参考](#属性)

禁用的图标按钮表示当前无法执行该操作。

:::example {id="smart-components/icon-buttons/state-disabled" label="禁用状态" preview=inline}
:::

禁用按钮无法点击，也会退出 Tab 顺序。在按钮旁用文字解释该操作不可用的原因。

### 加载中

`loading` · [属性参考](#属性)

在操作执行期间，图标按钮会显示图标位置的加载动画，并且无法再次点击。

:::example {id="smart-components/icon-buttons/loading" label="按尺寸加载" preview=inline}
:::

加载指示器的大小与图标一致，因此按钮尺寸不变，无障碍名称也保留。[加载指示器](/zh-hans/smart/feedback/spinner/)采用旋转圆弧。

### 开启和关闭

`pressed`, `label-pressed` · [属性参考](#属性)

开关按钮用于启用和禁用设置：加粗字体、精选内容。

:::example {id="smart-components/icon-buttons/toggle" label="开关" preview=sandbox log_console=true log_open=false}
:::

设置 `pressed` 表示开启，`pressed="false"` 表示关闭。省略此属性时是普通按钮。组件不会自行改变开关状态，由页面负责更新。

一排视图或面板开关使用 `appearance="toggle"`。开启时有柔和的主色背景和 1 px 的 `primary` 内边框，图标保持空心。背景和边框共同提示选中状态，无须仅凭色差判断。

```html
<sf-button-icon appearance="toggle" pressed icon="view_list" aria-label="列表"></sf-button-icon>
<sf-button-icon appearance="toggle" pressed="false" icon="grid_view" aria-label="卡片"></sf-button-icon>
```

如果按钮名称需要随状态变化，使用 `label-pressed`。例如开启后将“加入收藏”改为“取消收藏”。按钮保留按下外观，读屏软件朗读新名称，而不再另读“已按下”。

```html
<sf-button-icon pressed="false" icon="star" aria-label="加入收藏" label-pressed="取消收藏"></sf-button-icon>
```

```js
const bold = document.querySelector('#bold');

bold.onClick(() => {
  bold.pressed = !bold.pressed;
  editor.setBold(bold.pressed);
});
```

### 循环切换多个值

`cycle`, `theme-cycle`, `value` · [属性参考](#属性)

一个按钮可以循环切换多个值，例如列表循环方式或页面主题。每次点击选择下一项，最后一项之后回到第一项。点击示例按钮，下方日志会显示 `change` 事件。

:::example {id="smart-components/icon-buttons/cycle" label="循环切换按钮" preview=sandbox log_console=true log_open=false}
:::

文档网站控制示例的主题，因此示例中的按钮不会切换主题或触发 `change`。在你自己的页面中，每次点击会切换到下一种主题。

`cycle` 是由 `{value, label, icon, pressed?}` 对象组成的列表，`value` 是当前值。名称和图标表示当前值（如“单曲循环”），工具提示会同时显示当前值和下一值。循环按钮不需要额外指定 `aria-label`。点击后触发 `change`，携带 `{previous, value, item}`。

```html
<sf-button-icon value="off" cycle='[{"value":"off","label":"不循环","icon":"repeat"},{"value":"one","label":"单曲循环","icon":"repeat_one","pressed":true}]'></sf-button-icon>
<sf-button-icon theme-cycle></sf-button-icon>
```

`theme-cycle` 是内置的页面主题切换器，与[普通按钮](/zh-hans/smart/actions/buttons/#循环切换多个值)相同。设置了 `cycle` 时，`pressed` 和 `label-pressed` 不生效。

## 在代码中操作

按钮通过 JavaScript 创建、监听和配置，如同普通元素一样。

### 按下

`native-type` · 默认值 `button` · [属性参考](#属性)

点击会通过事件 `click` 传递。带有图标按钮 `native-type="submit"` 的按钮会像普通提交按钮一样提交表单。

:::example {id="smart-components/icon-buttons/press" label="点击与表单" preview=sandbox log_console=true log_open=false}
:::

`onClick(handler)` 监听 `click` 事件并返回元素本身。

### 属性和方法

| 属性或方法 | 作用 |
|:---|:---|
| `loading`, `disabled`, `pressed` | 状态：`true` 或 `false` |
| `setDisabled(true)` | 使按钮禁用并返回元素 |
| `dataAttributes` | 标签上的属性 `data-*` |

其余内容参见[手册](#方法)。

```js
const remove = await SF.createAsync('icon-button', {
  icon: 'delete',
  appearance: 'ghost',
  scheme: 'on-surface',
  ariaLabel: '删除此行',
});
row.querySelector('.row-actions').append(remove);
remove.onClick(() => deleteRow(row));
```

## 无障碍

每个按钮都需要通过 `aria-label` 命名，因为图标本身不提供名称。请描述操作；如果有多个按钮，还要写明对象，例如“删除此行”。图标对读屏软件隐藏。

焦点落在组件内的原生按钮上。按 Tab 可聚焦，按 Enter 或空格可激活。使用键盘时显示焦点环，鼠标点击不显示。在代码中可调用元素的方法设置焦点：

```js
document.querySelector('sf-button-icon').focus();
```

图标按钮通过 `aria-pressed` 通知其状态，因此在开启时其名称不会发生改变。

SIMAI Framework 通过工具提示显示按钮名称。指针停留 0.5 秒后、键盘聚焦时（立即）或触摸长按时显示，按 `Escape` 可隐藏。用 `tooltip` 设置自定义提示。如果名称已显示在旁边，设置 `tooltip="off"` 可关闭提示。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 值 | 说明 |
|:---|:---|:---|:---|:---|
| `kind` | 字符串 | `icon` | `icon`, `close` | 按钮功能：`icon` — 普通操作，`close` — 关闭。 |
| `size` | 字符串 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | 图标大小和控件尺寸档位，默认为 `1`。位于文字行中的值旁边时，选择对应的文字档位：`size="1/2"` 与 `1/2` 文字搭配（控件 32 px，图标 20 px）；`1` 与 `1` 文字搭配（控件 40 px，图标 24 px）。处于按钮行或字段中时采用它们的尺寸，密度与所在行同步变化（C103）。 |
| `height` | 字符串 | `default` | `low`, `default`, `high`, `highest` | 高度规则与 `sf-button` 相同。`size` 指定图标大小和内部比例；`height` 选择该尺寸的高度档位：`low`、`default`、`high` 或 `highest`，对应界面高度阶梯中的常规档及相邻档。按钮始终为正方形，四边内边距同步变化。桌面端：1/3 为 24/28/32/40，1/2 为 28/32/40/48，1 为 32/40/48/56，2 为 40/48/56/68，3 为 48/56/68/80。手机：1/3 为 20/24/28/36，1/2 为 24/28/36/44，1 为 28/36/44/52，2 为 36/44/52/64，3 为 44/52/64/76。紧凑区域（`data-sf-density`）下降一档。`kind="close"` 使用相同高度序列。不支持的值按 `default` 处理。 |
| `appearance` | 字符串 | `default` | `default`, `tonal`, `outline`, `ghost`, `plain`, `toggle` | 图标按钮的视觉强调由强到弱为 `default`（实心）、`tonal`、`outline`、`ghost`（未悬停或键盘聚焦时无背景和边框）以及 `plain`。`plain` 在任何状态下都不显示填充和边框，只有图标颜色变化：常态为 `on-surface-variant`，悬停为 `on-surface`，按下为 `primary`。适合字段内操作、标题旁的帮助或代码块内的复制按钮；任何配色和状态下均保持中性。`toggle` 是控件行中的弱强调开关（例如视图或面板切换）。关闭时采用中性的 `ghost`，没有填充，图标为 `on-surface-icon`，悬停时使用表面容器色阶。开启（`pressed`）后使用柔和的 `primary-container` 背景和 1 px 的 `primary` 内边框，图标仍为空心。此样式同样不受配色和状态影响。`link` 是 `ghost` 的旧名称；已移除的 `surface` 显示为配色为 `on-surface` 的 `tonal`。危险图标按钮支持 `default`、`outline` 和 `ghost`。在 2027-01-01 之前，指定 `danger` 的 `tonal` 和 `surface` 将按 `outline` 显示，并在控制台警告一次。 |
| `scheme` | 字符串 | `primary` | `primary`, `on-surface`, `on-surface-variant` | 按钮配色（C15）。`primary` 为主色；`on-surface` 为中性的文字颜色；`on-surface-variant` 为低强调中性色，适合窗口标题栏、表格行或清空字段的操作，悬停时图标加深为 `on-surface`。实心按钮的 `on-surface-variant` 按 `on-surface` 渲染，以保证深色背景上的对比度。已移除的 `secondary` 按 `on-surface-variant` 渲染。`status` 指明操作的性质，并优先于配色。 |
| `status` | 字符串 | 空 | 空，`danger` | danger 表示删除、丢弃或其他不可撤销的操作，使用红色错误色，并保持与主按钮相同的行为。error 是旧名称。图标按钮只支持 danger 状态，不支持 success、warning 或 info。其他值不会设置状态样式，且每页会在控制台警告一次。 |
| `segment` | 字符串 | 空 | 空，`start`，`middle`，`end` | 在按钮组中的按钮位置；组会自行设置该位置。 |
| `icon` | 字符串 | `add` | — | 按名称命名的图标按钮，例如 `edit`。 |
| `filled` | 是/否 | 否 | — | 图标按钮替代了轮廓按钮。 |
| `radius` | 字符串 | 空 | 空，`default`，`square`，`rounded` | 圆角：`square` — 直角，`rounded` — 完全圆角。 |
| `loading` | 是/否 | 否 | — | 正在加载：图标位置显示旋转指示器，按钮不可点击。 |
| `disabled` | 是/否 | 否 | — | 该按钮已禁用。 |
| `native-type` | 字符串 | `button` | `button`, `submit`, `reset` | 表单中的图标按钮功能：`button` — 无操作，`submit` — 提交，`reset` — 重置。 |
| `href` | 字符串 | 空 | — | 目标地址。与 sf-button 的 href 一样，图标按钮按自身外观渲染为链接（`<a href>`）。例如，表格行末尾的“下载〈文件名〉”可以是一个真正的文件链接。支持相对地址、锚点、http(s)、mailto 和 tel，其他协议回退为普通按钮。链接忽略 native-type、pressed 和循环设置；disabled 或 loading 时会移除 href 并设置 aria-disabled。与普通图标按钮一样，名称由 aria-label 提供。 |
| `target` | 字符串 | 空 | — | 与普通链接的 `target` 相同，用于指定打开位置；`_blank` 表示在新标签页中打开。对按钮无效。 |
| `rel` | 字符串 | 空 | — | 链接关系，与 `<a rel>` 相同。在新标签页打开（target 为 _blank）且未指定 rel 时，使用 noopener noreferrer。普通按钮不输出此属性。 |
| `download` | 字符串 | 空 | — | 用于下载文件的链接（href），行为与 `<a download>` 相同。值为保存的文件名；空属性表示使用服务器提供的名称。普通按钮不输出此属性。 |
| `badge-count` | 字符串 | 空 | — | 按钮徽标中的数字，如 `5`。为 `0` 或为空时不显示。超过 `badge-cap` 后用加号显示，例如“99+”。读屏软件和工具提示仍会给出准确数字。`1/3` 和 `1/2` 尺寸的按钮将数字显示为圆点。 |
| `badge-dot` | 是/否 | 否 | — | 用无数字的圆点表示有新内容。如果同时设置 `badge-count`，其计数也会显示为圆点。读屏软件播报“有新内容”，可用 `badge-label` 更换文案。 |
| `badge-cap` | 整数 | `99` | 不小于 1 | 图标按钮上显示的最大数字；较大的数字以加号表示，例如「99+」。 |
| `badge-label` | 字符串 | 空 | — | 徽标在读屏软件和工具提示中的文案。圆点使用完整短语，如“有新内容”；数字徽标使用以“\|”分隔的形式，在数量位置写 `{count}`，例如 `{count} 条新内容\|{count} 条新内容\|{count} 条新内容`。 |
| `pressed` | 是/否 | 否 | — | 切换按钮的开启状态，由内置按钮的 `aria-pressed` 和按下样式共同表示。中性配色的 `outline` 或 `ghost` 按钮在开启时使用 `primary-container` 的背景及其前景色，图标变为实心。`outline` 保留边框，`ghost` 无边框。实心（`default`）按钮可使用任意配色，开启时沿用其配色的按下色阶和实心图标。`toggle` 开启时显示 `primary-container` 背景和 1 px 的 `primary` 内边框，图标仍为空心。其他外观保留原来的样式和 `aria-pressed`，控制台会提示一次该样式不适合作为切换按钮。需要多选一时使用 sf-segmented。`pressed="false"` 表示关闭；省略此属性表示普通按钮，不播报切换状态。 |
| `label-pressed` | 字符串 | 空 | — | 切换按钮开启时的无障碍名称，例如用“取消收藏”取代“加入收藏”。如果设置了此项，名称本身就能表达状态。 |
| `tooltip` | 字符串 | 空 | — | 图标按钮通过 Framework 工具提示显示名称（C160 (1)）：指针停留 0.5 秒、键盘聚焦或触摸长按时显示。键盘聚焦会立即显示。提示默认位于下方，靠近窗口底部时翻转到上方。按 Escape 或点击按钮可隐藏。文字取自无障碍名称（`aria-label`、开启状态名称，或循环切换的当前值和下一值）。如果页面在宿主元素上设置了 `title`，则优先使用该文字，并避免叠加浏览器的原生提示。提示在首次悬停、聚焦或长按时才创建。通过 `data-tooltip` 关联了自定义提示的按钮会保留自定义提示。设置 `"off"` 可关闭提示，适用于旁边已写有名称或自行打开说明的按钮（如 sf-help-mark 的问号）。 |
| `theme-cycle` | 字符串 | 空 | — | 内置主题循环切换；点击进入下一种主题。空属性使用按项目约定排序的三种值：先切换到与当前外观相反的主题，再到另一个主题，然后是“跟随系统”（D11d）。`"light dark"` 只在两种主题之间切换。图标为 `contrast`、`light_mode` 和 `dark_mode`，文案使用页面语言，例如“当前为浅色，点击切换至深色”。同时设置 `cycle` 不生效。 |
| `value` | 字符串 | 空 | — | 循环列表中的当前值（选项的 `value`），点击后更新为下一值。请从 HTML 属性或 `change` 事件读取；元素的 `value` 属性仍返回配置对象。 |
| `aria-label` | 字符串 | 空 | — | 屏幕读屏软件的名称。 |
| `button-attributes` | 对象 | — | — | 项目自定义模板中按钮的属性；内置视图不使用这些属性。 |
| `cycle` | 列表 | `[]` | 例如 `[{"value":"off","label":"不循环","icon":"repeat"},{"value":"all","label":"列表循环","icon":"repeat","pressed":true},{"value":"one","label":"单曲循环","icon":"repeat_one","pressed":true}]` | 一个按钮可循环切换多个值（D11d）。每次点击按顺序选择 `{value, label, icon, pressed?}` 列表中的下一项。`value` 是当前值，按钮名称和图标表示当前状态（如“单曲循环”），工具提示则显示当前和下一个状态。点击后会以礼貌模式播报新值，随后发送携带 `{previous, value, item}` 的 `change` 事件。这类按钮不使用布尔切换状态，混用 `pressed` 或 `label-pressed` 不会生效，控制台会警告一次。 |

#### 所有组件共用的属性

| 属性 | 类型 | 默认值 | 值 | 说明 |
|:---|:---|:---|:---|:---|
| `template` | 字符串 | `default` | — | 渲染模板名称，内置模板为 `default`。 |
| `root-class` | 字符串 | 空 | — | 按钮的CSS类。 |
| `root-style` | 字符串 | 空 | — | 为渲染出的元素添加自定义样式，例如 `max-width: 20rem`。 |

每个属性都对应同名的 camelCase 元素属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的元素属性名为 `templateName`。

### 方法

| 方法 | 返回值 | 说明 |
|:---|:---|:---|
| `setButtonAttributes(attributes?: object)` | 对象 | 为项目自定义模板中的按钮设置属性；内置视图不会使用这些属性。返回标签。 |
| `onClick(handler: function, options?: object\|boolean)` | 对象 | 为标签的`click`注册事件。返回标签。 |
| `onFocus(handler: function, options?: object\|boolean)` | 对象 | 监听元素的 `focusin` 事件，返回元素本身。 |
| `onBlur(handler: function, options?: object\|boolean)` | 对象 | 监听元素的 `focusout` 事件，返回元素本身。 |
| `onMouseEnter(handler: function, options?: object\|boolean)` | 对象 | 为标签的 `mouseenter` 绑定事件。返回标签。 |
| `onMouseLeave(handler: function, options?: object\|boolean)` | 对象 | 为标签的 `mouseleave` 绑定事件。返回标签。 |
| `setDisabled(nextValue?: boolean)` | 对象 | 使按钮禁用 (`true`) 或重新启用 (`false`）。返回标签。 |

### 事件

事件在元素自身触发并冒泡。事件名中的动词遵循[公共词汇表](/zh-hans/guide/smart-components/names/)。基础元素的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
|:---|:---|:---|
| `change` | `{ previous: string, value: string, item: object\|null }` | 用户点击循环按钮（`cycle` 或 `theme-cycle`）切换到下一值后，在元素自身触发此冒泡事件，时机在 `press` 之后。主题循环会在主题生效后触发。普通按钮不会发送此事件。 |

### 组件信息

| | |
|:---|:---|
| 标签 | `<sf-button-icon>`，契约 `smart.button-icon`，版本 `1.14.2` |
| 发行版本 | Framework 发行版 `ui-da57c86bfa12` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：已编写文档并通过专门的场景检查，尚未在产品中验证，后续版本可能变更。 |
| 代码加载前 | 没有占位元素。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 读作图标按钮；需要标签或 `aria-label`；键盘操作：`Tab`，`Enter`，`空格`。 |
| 源文件 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/button-icon` |
| 类名规则 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-button-icon` |

### 为开发者

**数据属性。** 自定义标签上的 `data-*` 属性会移到内层按钮。内层按钮具有实际尺寸、焦点和点击行为，因此 `[data-…]` 选择器只会匹配它。宿主元素自身没有独立的交互区域，可通过 `closest('sf-button-icon')` 找到。只从内层按钮移除属性，会在下一次渲染时恢复；应调用 `removeHostDataAttribute` 移除。

```js
const inner = menu.querySelector('[data-search-toggle]'); // 组件内的按钮
const tag = inner.closest('sf-button-icon');              // 自定义元素本身
tag.dataAttributes.searchToggle;                          // 属性值
```

`focus()` 和 `blur()` 作为属性传递给按钮内部元素。

## 另请参阅

- [按钮](/zh-hans/smart/actions/buttons/) — 带标签的按钮。
- [关闭按钮](/zh-hans/smart/actions/close/) — 一个带有“×”的图标按钮，用于关闭窗口、面板或消息。
- [基于 CSS 类的图标按钮](/zh-hans/components/actions/icon-buttons/)：在静态标记中使用相同的按钮。
- 界面配方：[后台布局](/zh-hans/recipes/navigate/admin-frame/)、[记录详情卡片](/zh-hans/recipes/edit/record-card/)、[复制内容](/zh-hans/recipes/notify/copy/)、[通知列表](/zh-hans/recipes/notify/notifications/)、[删除](/zh-hans/recipes/remove/delete/)、[网站页眉](/zh-hans/recipes/navigate/site-header/)。
