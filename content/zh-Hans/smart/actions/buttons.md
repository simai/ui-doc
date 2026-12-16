---
title: "按钮"
description: "使用带标签、图标和加载状态的按钮执行操作。"
---

# 按钮

:badge[sf-button]{value=1.20.0 variant=outline scheme=on-surface size=1/2}

按钮用于执行保存、发送或打开窗口等操作。通过属性设置外观、颜色、尺寸、图标和加载指示器。在模板或代码中创建按钮且需要动态变更其状态时，使用此组件。

无 JavaScript 的静态标记请参阅[基于 CSS 类的按钮](/zh-hans/components/actions/buttons/)。

## 示例

:::example {id="smart-components/buttons/overview" label="并排的按钮"}
:::

只需为按钮提供标签：

```html
<sf-button text="保存"></sf-button>
```

标签可以通过标签内部的文本或 `slot="text"` 元素传递。

## 适用场景

- **选择按钮还是链接。** 保存、发送和打开窗口等操作使用按钮，前往其他页面则使用链接。链接也可以显示为按钮，见[按钮样式的链接](#按钮样式的链接)。
- **每屏一个主操作。** 将 `default` 外观留给用户打开此页面最希望完成的操作。其他操作使用视觉强调较弱的 `tonal`、`outline` 或 `ghost`。
- **用动词作标签。** “保存”“发送报表”等标签能直接说明点击后的操作；“确定”“是”则不够具体。
- **危险操作。** 删除会标出 `status="danger"`，而标签会说明将被移除的内容：“删除项目”。

## 常见用法

### 保存时显示加载状态

在请求处理期间，按钮显示加载动画且无法被点击第二次。

```js
const save = document.querySelector('#save');

save.addEventListener('sf-button-press', async () => {
  save.loading = true;
  try {
    await saveProfile();
  } finally {
    save.loading = false;
  }
});
```

### 删除

用红色的 `danger` 状态配合明确指出删除对象的标签，提醒用户此操作不可撤销。

```html
<sf-button status="danger" icon-start="delete" text="删除项目"></sf-button>
```

危险按钮支持三种外观：打开确认步骤的按钮使用带边框的 `appearance="outline"`；窗口中的最终确认按钮使用实心的 `default`；列表或表格行中的图标操作使用 `ghost`。

### 带有菜单的按钮

`menu` · [属性参考](#属性)

如果多个操作没有明确的主要操作，可以设置 `menu` 将按钮变为菜单按钮。点击后，在下方打开[上下文菜单](/zh-hans/smart/navigation/context-menu/)，按钮末端显示箭头。选择菜单项会发送 `sf-button-select`，携带 `{id, entry}`。这种按钮不会发送 `sf-button-press`。通过元素属性传入菜单项，数据结构与上下文菜单相同。

```js
const exportButton = document.querySelector('#export');
exportButton.menu = [
  {id: 'xlsx', text: 'Excel 电子表格', icon: 'table_view'},
  {id: 'csv', text: '分隔符文本', icon: 'description'},
];
exportButton.addEventListener('sf-button-select', (event) => download(event.detail.id));
```

:::example {id="smart-components/buttons/menu" label="选择文件格式" preview=sandbox log="sf-button-select" log_console=true log_open=false}
:::

### 分隔按钮

`split`, `menu` · [属性参考](#属性)

分隔按钮适合一个常用操作加上几个不常用操作。点击标签所在部分执行常用操作并发送 `sf-button-press`；箭头所在部分打开其他操作的菜单，选中后发送 `sf-button-select`。主操作不应在菜单中重复。两部分等高并排、相距一条 1 px 的分隔线，可依次获得焦点。

分隔按钮仅支持主要样式（`default` 加 `primary`）和常规样式（`outline` 加 `on-surface`）。若两个操作同样常用，分别使用两个按钮。如果都不常用，使用菜单按钮。

:::example {id="smart-components/buttons/split" label="“添加商品” 和 “保存” 以及其他选项" preview=sandbox log="sf-button-press sf-button-select" log_console=true log_open=false}
:::

### 按钮样式的链接

即使外观是按钮，导航仍使用链接。用户可以按 Enter、在新标签页打开，并在悬停时看到目标地址。示例只将链接地址写入日志，不实际跳转。

:::example {id="smart-components/buttons/link" label="链接" preview=sandbox log_console=true log_open=false}
:::

```html
<sf-button href="/zh-hans/guide/" appearance="outline" text="指南"></sf-button>
```

相对地址、锚点、HTTP、HTTPS、电子邮件和电话地址都可生成链接。其他协议（如 ftp）仍显示为按钮。禁用或加载中的链接没有目标地址，不能跳转。

### 提交表单

发送按钮会像普通按钮一样，将表单的名称和值传递出去。

:::example {id="smart-components/buttons/form" label="表单" preview=sandbox log_console=true log_open=false}
:::

请注意：缺少 `native-type="submit"` 按钮时表单不会提交——默认其类型为 `button`。

## 外观设置

按钮的外观、颜色、大小和形状设定为独立的属性：每个属性只有一个值。

### 外观

`appearance` · 默认值 `default` · [属性参考](#属性)

该视图显示了操作的重要性，与其他操作并列展示。

:::example {id="smart-components/buttons/appearance" label="外观样式" preview=inline}
:::

| 值 | 适用场景 |
|:---|:---|
| `default` | 主屏：屏幕的主要操作，通常只有一个 |
| `tonal` | 柔和：重要，但非关键 |
| `outline` | 普通：次要操作，「返回」，「修改」 |
| `ghost` | 轻型：无背景和边框，初始未悬停状态；“取消”操作，位于表格行内或文本旁 |
| `plain` | 无背景和边框，在任何状态下，包括悬停时：文本工具位于文本或输入框附近；悬停时在标签上方出现一条线 |

在工具栏、彩色背景或图像中使用 `tonal` 与 `scheme="on-surface"`。

如果图标按钮在所有状态下都不需要背景，例如表头中用于设置列的齿轮，请使用 `appearance="plain"` 的[图标按钮](/zh-hans/smart/actions/icon-buttons/#外观)。

### 颜色与状态

`scheme`, `status` · 默认值 `scheme="primary"` · [属性参考](#属性)

颜色将强调操作与中性操作区分开来，而状态则标示危险。

:::example {id="smart-components/buttons/scheme" label="颜色" preview=inline}
:::

| 值 | 适用场景 |
|:---|:---|
| `primary` | 突出操作 |
| `on-surface` | 主区域旁的中性操作：以 `ghost` 形式呈现的“取消”按钮，位于面板中 |
| `on-surface-variant` | 一个类似于输入框的按钮：位于输入框旁边，形如 `outline` 或 `tonal`。 形如 `default` 的按钮与 `on-surface` 相同 |

`status="danger"` 会覆盖原有配色，使用红色错误色，适合删除和其他不可撤销的操作。按钮的交互方式保持不变。

### 尺寸

`size` · 默认值 `1` · [属性参考](#属性)

尺寸会将按钮调整为适应其所在字段和行的大小。

:::example {id="smart-components/buttons/sizes" label="尺寸" preview=inline}
:::

| 值 | 适用场景 |
|:---|:---|
| `1/3` | 最密集的区域：表格行、单元格 |
| `1/2` | 工具栏和紧凑型表单 |
| `1` | 表单、对话框和面板 |
| `2` | 页面上的显著操作 |
| `3` | 空屏幕或启动页的主要操作 |

按钮与字段具有相同尺寸——相同高度：在包含字段的行中，采用相同的尺寸。

### 高度

`height` · 默认值 `default` · [属性参考](#属性)

更改高度只会调整按钮的高度。文字和图标仍使用 `size` 指定的尺寸。需要与邻近控件等高，或希望突出按钮但不放大文字时，可以调整高度。

:::example {id="smart-components/buttons/height" label="高度" preview=inline}
:::

| 值 | 在 `size="1"` 时的高度 | 适用场景 |
|:---|:---|:---|
| `low` | 32 | 紧凑的表格和面板 |
| `default` | 40 | 大多数场合 |
| `high` | 48 | 大尺寸独立操作 |
| `highest` | 56 | 最大尺寸的独立操作 |

左右内边距随高度增长，使边缘到图标的间距保持一致。在紧凑区域（`data-sf-density="compact"`）中，所有档位下降一档。按钮的高度由 CSS 类实现：`height` 会设置对应的 `sf-button--height-{值}` 类，详见[按钮高度](/zh-hans/components/actions/buttons/#高度)。

### 圆角

`radius` · [属性参考](#属性)

圆角会根据相邻元素的形状调整按钮的外观。

:::example {id="smart-components/buttons/radius" label="圆角" preview=inline}
:::

`square` 去除圆角，`rounded` 使边框完全为圆形。缺少属性时，按钮会像所有控件一样呈现圆角。

### 占满宽度

`full-width` · 默认关闭 · [属性参考](#属性)

按钮占满容器宽度，标签和图标居中。适合窄列，例如登录表单、抽屉或手机卡片中纵向排列的按钮。

:::example {id="smart-components/buttons/full-width" label="占满列宽" preview=inline}
:::

该高度不会改变。若无属性，则按钮的宽度等于其标签的宽度。

### 图标

`icon-start`, `icon-end` · [属性参考](#属性)

图标按钮能让人一眼识别出操作行为。它可位于标签前或标签后。

:::example {id="smart-components/buttons/icons" label="图标" preview=inline}
:::

| 属性 | 图标位置 | 适用场景 |
|:---|:---|:---|
| `icon-start` | 在标签之前 | 操作通过图标识别：「下载」、「添加」 |
| `icon-end` | 签完名后 | 按钮显示为“继续”或“更多” |

```html
<sf-button text="下载报表" icon-start="download"></sf-button>
```

只有一个图标时可用简写：用 `icon` 指定图标，`icon-position` 指定位置。自定义图片可作为带 `slot="icon-start"` 或 `slot="icon-end"` 的子元素传入。只有图标、没有标签时，使用[图标按钮](/zh-hans/smart/actions/icon-buttons/)。

### 按钮组

`segment` · [属性参考](#属性)

相关操作并排排列，被视为一个由多个部分组成的按钮。

:::example {id="smart-components/buttons/segments" label="按钮组"}
:::

| 值 | 适用场景 |
|:---|:---|
| `start` | 组中的第一个按钮 |
| `middle` | 任意位于第一和最后之间的按钮 |
| `end` | 组中的最后一个按钮 |

为按钮组设置 `role="group"`，并通过 `aria-label` 提供组名。`segment` 适合多个独立操作，每个按钮执行各自的动作。若用户需要从中选择一项，请使用内置的[分段选择器](/zh-hans/smart/actions/segmented/)，它已支持选中状态、键盘操作和 `change` 事件。

## 状态

悬停、点击和焦点状态由按钮自身展示。其他状态通过属性设置。

### 禁用

`disabled` · [属性参考](#属性)

禁用的按钮表示当前无法执行该操作。

:::example {id="smart-components/buttons/state-disabled" label="禁用状态" preview=inline}
:::

禁用按钮无法点击，也会退出 Tab 顺序。在按钮旁用文字解释该操作不可用的原因。

### 加载中

`loading` · [属性参考](#属性)

在操作执行期间，按钮显示加载动画且不可重复点击。

:::example {id="smart-components/buttons/loading" label="加载中" preview=inline}
:::

| 按钮 | 加载指示器的位置 |
|:---|:---|
| 有图标 | 取代前置图标；没有前置图标时，取代后置图标 |
| 无图标 | 在标签上方；按钮宽度不变 |
| [纯图标按钮](/zh-hans/smart/actions/icon-buttons/) | 在图标位置 |

加载指示器随按钮尺寸一起增大：

:::example {id="smart-components/buttons/loading-sizes" label="按尺寸加载" preview=inline}
:::

[加载指示器](/zh-hans/smart/feedback/spinner/)只有一种外观：旋转的圆弧。

### 开启和关闭

`pressed`, `text-pressed` · [属性参考](#属性)

开关按钮用于启用和禁用设置：加粗字体、精选内容。

:::example {id="smart-components/buttons/toggle" label="开关" preview=sandbox log_console=true log_open=false}
:::

设置 `pressed` 表示开启，`pressed="false"` 表示关闭。省略此属性时是普通按钮。组件不会自行改变开关状态，由页面负责更新。

如果标签需要表示当前状态，请使用 `text-pressed`。例如，按钮开启时“加入收藏”变为“已收藏”。按钮保持按下外观，读屏软件播报新标签，而不再额外播报“已按下”。

```html
<sf-button id="bold" pressed="false" icon-start="format_bold" text="粗体"></sf-button>
<sf-button pressed="false" icon-start="star" text="加入收藏" text-pressed="已收藏"></sf-button>
```

```js
const bold = document.querySelector('#bold');

bold.addEventListener('sf-button-press', () => {
  bold.pressed = !bold.pressed;
  editor.setBold(bold.pressed);
});
```

### 循环切换多个值

`cycle`, `theme-cycle`, `value` · [属性参考](#属性)

按钮可循环切换多个值。每次点击切换到下一项，最后一项之后回到第一项。适合播放速度、排序方式和主题。点击示例按钮可在日志中查看 `change` 事件。速度按钮在图标旁用文字显示当前速度；排序按钮为不同排序方式提供不同图标。

:::example {id="smart-components/buttons/cycle" label="循环切换速度和排序方式" preview=sandbox log_console=true log_open=false}
:::

主题按钮会更改页面的主题。本示例拥有独立的主题，因此点击操作仅会在其内部更改主题。

:::example {id="smart-components/buttons/cycle-theme" label="主题按钮" theme_switch=true log_console=true log_open=false}
:::

`cycle` 是由 `{value, label, icon, pressed?}` 对象组成的值列表，`value` 指当前值。标签和图标表示当前值，工具提示显示当前值和下一值。选项有自己的 `icon` 时，只显示图标，标签保留在按钮的无障碍名称中；不同值应配不同的图标。没有 `icon` 时，标签作为可见文字。按钮的 `icon-start` 可在旁边放置公用图标，`aria-label` 提供无障碍名称的前缀，例如“速度：1.5×”。带有 `pressed: true` 的选项处于当前值时，按钮显示为按下。点击后发送 `change`，携带 `{previous, value, item}`。

```html
<sf-button icon-start="speed" aria-label="播放速度" value="1" cycle='[{"value":"1","label":"1×"},{"value":"1.5","label":"1.5×","pressed":true}]'></sf-button>
<sf-button theme-cycle></sf-button>
```

`theme-cycle` 可生成页面主题按钮。不指定值时，在三种主题之间循环，先切换到与当前外观相反的主题，随后循环至“跟随系统”。`theme-cycle="light dark"` 仅切换浅色和深色。循环按钮不使用二态开关设置，混用 `cycle` 时 `pressed` 和 `text-pressed` 不生效。

## 快捷键

`shortcut`, `shortcut-listen` · [属性参考](#属性)

按钮上显示的快捷键提示用户更快的操作方式；添加 `shortcut-listen` 可让快捷键直接触发按钮。在示例中按 Alt+K（Mac 上为 ⌥ K）可触发搜索按钮，示例下方的日志会显示事件。

:::example {id="smart-components/buttons/shortcut" label="快捷键列表" preview=sandbox log_console=true log_open=false}
:::

| 记录 | 在 Mac 上 | 在其他系统上 |
|:---|:---|:---|
| `mod+k` | ⌘ K | Ctrl K |
| `shift+mod+p` | ⇧ ⌘ P | Ctrl Shift P |
| `alt+n` | ⌥ N | Alt N |
| `escape` | Esc | Esc |

按键名称之间使用 `+`，触发键放在最后。`mod` 在 Mac 上代表 Cmd，在其他系统代表 Ctrl。按键的外观由[键帽组件](/zh-hans/components/content/kbd/)绘制。

| 记录 | 按键 |
|:---|:---|
| `ctrl`, `alt`, `shift`, `meta` | 修饰符 |
| `enter`, `escape`, `tab`, `space`, `backspace`, `delete` | Enter、Esc、Tab、空格、删除 |
| `up`, `down`, `left`, `right`, `home`, `end`, `pageup`, `pagedown` | 箭头和页面间切换 |
| `plus` | + 键 |

注意：在输入框内没有焦点时，不带修饰键的组合（例如 `/`）将不会生效。

## 在代码中操作

按钮通过 JavaScript 创建、监听和配置，如同普通元素一样。

### 按下

对于动作的监听仅响应 `sf-button-press`：它仅在用户点击时触发。

| 结果 | `sf-button-press` | `click` |
|:---|:---|:---|
| 点击、Enter 或空格键在按钮或链接上 | 是 | 是 |
| 组合 `shortcut-listen` | 是 | 是 |
| 在代码中调用标签的 `click()` | 否 | 是 |
| 点击禁用的链接 | 否 | 是 |
| 按钮不可用或正在加载，链接正在加载 | 否 | 否 |

`sf-button-press` 的 `detail` 是空对象。`onClick(handler)` 用于监听 `click` 事件。

### 属性和方法

最常使用的属性；每个属性都有一个同名的 camelCase 形式的属性 — 请参见 [指南](#属性)。

| 属性 | 作用 |
|:---|:---|
| `loading`, `disabled` | 加载与禁用：`true` 或 `false` |
| `pressed` | `true`、`false` 或 `undefined`，如果按钮不是切换按钮 |
| `text` | 标签 |
| `dataAttributes` | 标签上的属性 `data-*`：`data-add` — `.add` |

方法 — 参见 [手册](#方法)。

```js
const button = await SF.createAsync('button', {
  text: '导出',
  iconStart: 'download',
  appearance: 'outline',
});
document.querySelector('#toolbar').append(button);
```

## 无障碍

按钮名称 — 其标签。仅图标按钮需要在 `aria-label` 中指定名称，建议使用 [图标按钮](/zh-hans/smart/actions/icon-buttons/):

```html
<sf-button-icon icon="close" aria-label="关闭"></sf-button-icon>
```

焦点落在组件内的原生按钮上。Tab 可聚焦，Enter 和空格可激活。也可以通过宿主元素的方法设置焦点：

```js
document.querySelector('sf-button').focus();
```

用文字解释操作不可用的原因，并将说明与按钮关联：

```html
<sf-button text="发送" disabled aria-describedby="send-hint"></sf-button>
<p id="send-hint">填写地址后即可发送。</p>
```

一个打开菜单或面板的按钮会告知其当前是否已打开：

```js
menuButton.expanded = true; // aria-expanded="true" 位于组件内的按钮上
```

显示的快捷键键帽对读屏软件隐藏，按钮会自动设置 `aria-keyshortcuts` 提供等效信息。危险操作仍需文字标签，详见[删除](#删除)。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 值 | 说明 |
|:---|:---|:---|:---|:---|
| `size` | 字符串 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | 按钮大小：从 `1/3`（最小）到 `3`（最大）。 |
| `height` | 字符串 | `default` | `low`, `default`, `high`, `highest` | 控件高度可独立于 size 设置（决定 C27）。size 控制文字、图标和内部比例；height 根据自适应尺寸契约选择该尺寸的高度档位：low、default、high 或 highest。各档对应界面高度阶梯中的常规高度及其相邻高度。桌面端：1/3 为 24/28/32/40，1/2 为 28/32/40/48，1 为 32/40/48/56，2 为 40/48/56/68，3 为 48/56/68/80。手机：1/3 为 20/24/28/36，1/2 为 24/28/36/44，1 为 28/36/44/52，2 为 36/44/52/64，3 为 44/52/64/76。侧边内边距增加量为高度增量的一半，使边缘到图标的间隔保持一致。在紧凑区域（data-sf-density）中，尺寸先缩小一档，height 再从该档的相邻高度中选择。不支持的值按 default 处理，并在控制台警告一次。 |
| `appearance` | 字符串 | `default` | `default`, `tonal`, `outline`, `ghost`, `plain` | 按钮外观：`default`（实心）、`tonal`、`outline`、`ghost`（悬停前无填充和边框）或 `plain`。`plain` 在所有状态下都没有填充和边框，占用空间由内容决定，适合文字或字段旁的低强调操作。标签沿用 `ghost` 的文字颜色；悬停、按下、菜单打开或键盘聚焦时，标签像菜单链接或导航链接一样出现下划线，相当于文字按钮的 `plain` 样式。`link` 是 `ghost` 的旧名称，是否为链接由 `href` 决定。`surface` 是在 2027-01-01 之前兼容的旧名称，会显示为柔和的灰色按钮（配色 `on-surface` 的 `tonal`），每页警告一次。危险按钮支持 `default`、`outline` 和 `ghost`。在 2027-01-01 之前，状态为 `danger` 的 `tonal` 和 `surface` 会按 `outline` 显示。 |
| `scheme` | 字符串 | `primary` | `primary`, `on-surface`, `on-surface-variant` | 按钮采用的颜色系列。on-surface-variant 是较弱的 on-surface：填充和边缘沿用 on-surface，标签和图标使用 --sf-on-surface-variant，例如外观近似输入框的搜索按钮。secondary 是在 2027-01-01 前兼容的旧名称，会显示为 on-surface，每页在控制台警告一次。核心仍保留 secondary 颜色用于徽标、标签页和分段。按钮操作的性质由状态指定，状态优先于配色。 |
| `status` | 字符串 | 空 | 空，`danger` | danger 表示删除、丢弃或其他不可撤销的操作。按钮使用红色错误色，其行为与主要按钮一致。error 是其旧名称。按钮仅支持 danger 状态，不支持 success、warning 或 info；其他值不会产生状态样式，且每页在控制台警告一次。 |
| `text-position` | 字符串 | `center` | `start`, `center`, `end`, `justify` | 按钮标签文本宽度对齐：`start` — 靠左，`center` — 居中，`end` — 靠右。 |
| `text` | 字符串 | 空 | — | 按钮文字，例如 `保存`. |
| `segment` | 字符串 | 空 | 空，`start`，`middle`，`end` | 按钮在组合组中的位置：`start`、`middle` 或 `end` 会与邻近元素的相邻侧形成直角；若为空，则为独立的按钮。 |
| `icon` | 字符串 | 空 | 例如 `home`, `settings`, `search`, `edit`, `check`, `close` | 按名称命名的图标按钮，例如 `edit`。 |
| `icon-start` | 字符串 | 空 | 例如 `home`, `settings`, `search`, `edit`, `check`, `close` | 图标按钮位于标签前，例如 `add`. |
| `icon-end` | 字符串 | 空 | 例如 `home`, `settings`, `search`, `edit`, `check`, `close` | 图标按钮在标签之后，例如 `arrow_forward`. |
| `icon-position` | 字符串 | `start` | `start`, `end` | `icon` 指定的图标位置：`start` 位于标签前，`end` 位于标签后。 |
| `radius` | 字符串 | 空 | 空，`default`，`square`，`rounded` | 圆角：`square` — 直角，`rounded` — 完全圆角。 |
| `full-width` | 是/否 | 否 | — | 该元素填充容器，如同 `full-width` 中的 `sf-segmented`，内容居中显示；若无属性，按钮宽度与内容一致。高度不会改变。 |
| `overflow` | 字符串 | `wrap` | `wrap`, `truncate` | 当标签超过按钮宽度时，支持与 `sf-list-description` 的 `overflow` 相同的设置。默认 `wrap` 换行显示完整标签；`truncate` 以单行显示，在 `max-width` 与容器宽度中取较小值，用省略号截断。图标、菜单箭头和快捷键保持原尺寸。标签被截断时，悬停或键盘聚焦会通过 Framework 工具提示显示完整标签（页面为宿主设置了 `title` 时使用该文字），浏览器不会重复显示自己的 `title` 提示。无障碍名称始终为完整标签。标签能完整显示时不会出现该提示。 |
| `max-width` | 字符串 | 空 | — | 当 `overflow="truncate"` 时，指定标签开始截断的按钮最大宽度。可使用 CSS 长度（rem、vw、`min()` 组合或 `var(--sf-...)`）。此属性优先于页面在按钮或祖先元素上设置的公开变量 `--sf-button-max-width`。为空时取该变量，若未设置则以容器宽度为限。包含 `;`、`{`、`}`、`<`、`>`、`"` 或反斜杠的值无效。 |
| `loading` | 是/否 | 否 | — | 加载时，指示器与图标等大，优先替代前置图标，若没有则替代后置图标；没有图标时叠放在标签上。标签仍保留占位，因此按钮宽度不变。指示器沿用页面的 `data-sf-spinner` 样式和标签颜色。加载期间无法点击，但保留原配色；如果同时禁用，则显示禁用外观。 |
| `disabled` | 是/否 | 否 | — | 该按钮已禁用。 |
| `native-type` | 字符串 | `button` | `button`, `submit`, `reset` | 按钮类型：`button`、`submit` 或 `reset`，与普通按钮相同。 |
| `form` | 字符串 | 空 | — | 要提交或重置的表单 `id`。使用它可以在表单外触发提交，例如在向导底栏中放置提交按钮。对按钮样式的链接无效。 |
| `name` | 字符串 | 空 | — | 随表单提交按钮的 `value` 时使用的字段名称。 |
| `value` | 字符串 | 空 | — | 当通过按钮提交表单时（`next`、`skip`），按钮会向 `name` 发送值；对于循环，值为当前选项的值，点击会将其切换到下一个选项。 |
| `href` | 字符串 | 空 | — | 目标地址。设置后，组件变为按钮外观的链接，支持新标签页等普通链接行为。支持相对地址、`#anchor`、`http(s)`、`mailto` 和 `tel`；其他类型仍显示为按钮。链接忽略 `native-type`、`expanded` 和 `pressed`。禁用或加载中的链接不可跳转。 |
| `target` | 字符串 | 空 | — | 与普通链接的 `target` 相同，用于指定打开位置；`_blank` 表示在新标签页中打开。对按钮无效。 |
| `rel` | 字符串 | 空 | — | 链接关系，与普通链接的 `rel` 相同。打开新标签页（`target="_blank"`）且未设置 `rel` 时，默认使用 `noopener noreferrer`，阻止新页面控制原页面。对普通按钮无效。 |
| `shortcut` | 字符串 | 空 | — | 按钮末尾的快捷键，以标签颜色显示为 kbd 组件的弱化按键：键名之间用 + 分隔，例如 `mod+k`（Mac 上为 ⌘K，其他系统为 Ctrl K）、`shift+mod+p`（⇧⌘P、Ctrl Shift P）、`shift+/`、`/` 或 `escape`。`mod` 在 Apple 平台上代表 Cmd，在其他平台代表 Ctrl。这是唯一的入口：页面无需为按键设置样式。快捷键还会写入内部按钮的 `aria-keyshortcuts`。在 `SF.shortcuts` 中注册的操作 id（`block.duplicate`）会显示该操作的按键。留空则不显示按键。 |
| `shortcut-listen` | 是/否 | 否 | — | 按钮在页面上监听自己的快捷键，并通过页面统一注册表（`SF.shortcuts`）像点击一样被按下：如果两个按钮使用同一快捷键，只按下可用按钮中较晚的那个。会输入字符的快捷键在焦点位于可编辑字段时不生效；操作 id 会显示，但不会被监听。 |
| `shrink` | 字符串 | `none` | `none`, `icon` | 所在工具栏要求释放空间时如何折叠。`icon` 只显示图标，按钮变为高度不变的方形 `ghost` 按钮。保留无障碍名称（默认取标签文字，除非通过 `aria-label` 覆盖）、`aria-keyshortcuts` 以及显示文字和快捷键的 Framework 工具提示（如“搜索 ⌘K”）。`none` 表示不折叠。使用 `collapse="auto"` 的 `sf-header-site` 会先通过宿主状态 `data-shrunk` 要求按钮折叠，再折叠导航。按钮必须有图标才能折叠。 |
| `expanded` | 是/否 | 否 | — | 对于打开面板或菜单的按钮：`true` — 已打开，`false` — 已关闭。读屏软件会播报此状态；若无属性则不会播报。 |
| `pressed` | 是/否 | 否 | — | 切换按钮的开启状态，由内置按钮的 `aria-pressed` 和按下样式共同表示。中性配色的 `outline` 或 `ghost` 按钮在开启时使用 `primary-container` 的背景及其前景色，图标变为实心。`outline` 保留边框，`ghost` 无边框。实心（`default`）按钮可使用任意配色，开启时沿用自身配色的按下色阶和实心图标。其他外观保留原来的样式和 `aria-pressed`，控制台会提示一次该样式不适合作为切换按钮。需要多选一时使用 sf-segmented。`pressed="false"` 表示关闭；省略此属性表示普通按钮，不播报切换状态。 |
| `text-pressed` | 字符串 | 空 | — | 标签在切换器开启时显示，例如“已收藏”而非“收藏”。若已设置，则标签本身即表示状态。 |
| `theme-cycle` | 字符串 | 空 | — | 内置主题循环切换；点击进入下一种主题。空属性使用按项目约定排序的三种值：先切换到与当前外观相反的主题，再到另一个主题，然后是“跟随系统”（D11d）。`"light dark"` 只在两种主题之间切换。图标为 `contrast`、`light_mode` 和 `dark_mode`，文案使用页面语言，例如“当前为浅色，点击切换至深色”。同时设置 `cycle` 不生效。 |
| `split` | 是/否 | 否 | — | 与 menu 一起使用时生成分隔按钮。含标签的一侧执行主操作（press），相同高度的方形箭头按钮以“其他选项：〈标签〉”为无障碍名称，在其下方打开末端对齐的菜单。两部分各占一个 Tab 停靠点。箭头按钮获得焦点时，Enter、Space 和 ArrowDown 打开菜单并聚焦首项，ArrowUp 聚焦末项，Escape 关闭菜单并将焦点返回箭头。两部分像按钮组一样连接，内角为直角，接缝宽 1 px。仅支持主按钮（default primary）和常规按钮（outline）。其他外观或危险按钮会改为普通菜单按钮，并在控制台警告一次。不要在菜单中重复主操作。没有菜单项时 split 显示为普通按钮。 |
| `aria-label` | 字符串 | 空 | — | 为读屏软件设置按钮名称；需要没有标签的按钮。 |
| `cycle` | 列表 | `[]` | 例如 `[{"value":"off","label":"不循环","icon":"repeat"},{"value":"all","label":"列表循环","icon":"repeat","pressed":true},{"value":"one","label":"单曲循环","icon":"repeat_one","pressed":true}]` | 一个按钮循环切换多个值（D11d），选项格式为 `{value, label, icon, pressed?}`。`value` 是当前值。按钮名称和图标指示当前值（例如“速度：1.5×”），工具提示显示当前值和下一值。点击后，组件以礼貌模式播报新值，随后发送携带 `{previous, value, item}` 的 `change` 事件。与二态切换不同，混用 `pressed` 或 `text-pressed` 不生效，控制台会警告一次。 |
| `menu` | 列表 | `[]` | — | 菜单项使用 sf-menu-context 的格式：{id, text, icon?, caption?, shortcut?, disabled?, status?}，也支持分隔符和标题。仅指定 menu 时，按钮会在点击时打开菜单，代替发送 press 事件。按钮设置 aria-haspopup="menu" 和 aria-expanded，且在未指定 icon-end 时显示末尾箭头 expand_more。选择菜单项会发送携带 {id, entry} 的 select 事件。链接（href）或循环按钮不支持此设置，控制台会警告一次。 |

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
| `sf-button-press` | 空对象 | 点击：在按钮或链接上按下鼠标、按 Enter 或空格键，或按 `shortcut-listen`。如果按钮被禁用或正在加载，则不会触发。 |
| `change` | `{ previous: string, value: string, item: object\|null }` | 用户点击循环按钮（`cycle` 或 `theme-cycle`）切换到下一值后，在元素自身触发此冒泡事件，时机在 `press` 之后。主题循环会在主题生效后触发。普通按钮不会发送此事件。 |
| `sf-button-select` | `{ id: string\|null, entry: object\|null }` | 选中了菜单项（menu 或 split）。菜单关闭，焦点返回打开菜单的按钮。事件在组件上触发、向上冒泡并穿过影子 DOM。菜单自身的 sf-menu-context-select 事件保留在组件内部。 |

### 组件信息

| | |
|:---|:---|
| 标签 | `<sf-button>`，契约 `smart.button`，版本 `1.20.0` |
| 发行版本 | Framework 发行版 `ui-87018fb0417e` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：已编写文档并通过专门的场景检查，尚未在产品中验证，后续版本可能变更。 |
| 代码加载前 | 没有占位元素。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 读作按钮；建议带有标签或 `aria-label`；键盘操作：`Tab`, `Enter`, `空格`, `↓`, `↑`, `Esc`。 |
| [布局文档](/zh-hans/guide/layouts/building/smart-component/#声明式契约) | 节点 `smart.button`；属性 — 上表中除 `root-class`、`root-style`、`cycle`、`menu` 外的属性 |
| 源文件 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/button` |
| 类名规则 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-button` |

### 为开发者

**数据属性。** 宿主标签的 `data-*` 属性会转移到内层按钮，内层按钮负责占位、焦点和点击。仅从内层按钮移除属性会在下次渲染时恢复，应调用 `removeHostDataAttribute` 移除。

```js
const inner = panel.querySelector('[data-action="save"]'); // 组件内的按钮
const tag = inner.closest('sf-button');                    // 自定义元素本身
tag.dataAttributes.action;                                 // 'save'
```

**按钮值。** 标签的 `value` 属性是按钮设置对象，而非表单的值。随表单提交的是 HTML 的 `value` 属性值。

```js
const tag = document.querySelector('sf-button');
tag.value;                 // {size: '1', appearance: 'default', …}
tag.getAttribute('value'); // 'save' — 随表单提交
```

**其他属性。** 参考表中未列出的属性会复制到内层按钮，例如 `title` 和 `aria-describedby`。参考表中列出的属性及 `class`、`style`、`id`、`slot` 则保留在宿主标签上。

## 另请参阅

- [图标按钮](/zh-hans/smart/actions/icon-buttons/)：仅通过图标执行操作的按钮。
- [分段选择器](/zh-hans/smart/actions/segmented/)：从一组按钮或轨道分段中选择一项。
- [类上的按钮](/zh-hans/components/actions/buttons/) — 静态布局中的相同按钮。
- [加载指示器](/zh-hans/smart/feedback/spinner/)：设置页面的加载动画。
- [按键](/zh-hans/components/content/kbd/) — 键位组合的绘制方式。
- 界面配方：[选项卡片](/zh-hans/recipes/find/choice-cards/)、[选择行与批量操作](/zh-hans/recipes/remove/bulk-actions/)、[记录详情卡片](/zh-hans/recipes/edit/record-card/)、[复制内容](/zh-hans/recipes/notify/copy/)、[列表底栏](/zh-hans/recipes/find/list-bottom/)、[表单对话框](/zh-hans/recipes/edit/dialog-form/)、[结算](/zh-hans/recipes/edit/checkout/)、[外观设置：品牌色与主题](/zh-hans/recipes/edit/brand-theme/)、[列表工具栏](/zh-hans/recipes/find/list-toolbar/)、[入门任务清单](/zh-hans/recipes/progress/onboarding-checklist/)、[首屏加载](/zh-hans/recipes/progress/first-paint/)、[网站首屏与推广条](/zh-hans/recipes/decorate/hero-and-promo/)、[空状态与首次操作](/zh-hans/recipes/progress/empty-state/)、[表单保存与错误处理](/zh-hans/recipes/edit/save-and-errors/)、[记录列表](/zh-hans/recipes/find/resource-list/)、[通知列表](/zh-hans/recipes/notify/notifications/)、[删除](/zh-hans/recipes/remove/delete/)、[抽屉筛选器](/zh-hans/recipes/find/filter-drawer/)、[设置表单](/zh-hans/recipes/edit/settings-form/)。
