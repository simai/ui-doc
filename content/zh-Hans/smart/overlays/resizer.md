---
title: "宽度调节手柄"
description: "在面板边缘拖动手柄或按方向键调整宽度，双击即可恢复默认宽度。"
---

# 宽度调节手柄

:badge[sf-resizer]{variant=outline scheme=on-surface size=1/2} :badge[1.5.2]{variant=outline scheme=on-surface size=1/2}

这个手柄位于面板边缘。用户可以使用鼠标、触控笔、手指拖动，也可以按方向键调整宽度，双击恢复。适用于菜单栏、侧栏，以及与详情并排的列表区。

## 示例

:::example {id="smart-components/resizer/overview" label="菜单宽度"}
:::

## 标记

默认将手柄放在父元素的行内末端（`inline-end`）。如果面板不是直接父元素，可在 `target` 中指定最近的匹配祖先。对于使用 `position: static` 的面板，手柄会将其改为 `relative`。

```html
<nav style="inline-size: var(--menu-width, 16rem)">
  …
  <sf-resizer min="13rem" max="24rem" property="--menu-width"
              storage-key="menu" label="菜单宽度"></sf-resizer>
</nav>
```

- `min` 和 `max` 是宽度上下限，可使用任意 CSS 长度或设计令牌。百分比相对于面板的父元素。默认分别为 `12rem` 和 `40rem`。
- `property` 指定保存宽度的 CSS 自定义属性。省略时直接写入面板的 `inline-size`。
- `step` 是方向键每次移动的像素数，默认为 16。按住 `Shift` 时为四倍。可拖动区域以面板边缘为中心，通常宽 24 px，触摸时为 44 px。空闲时只显示面板自身的细边框。指针停留片刻后显示 2 px 线条，拖动或聚焦时立即显示。键盘焦点环环绕整个手柄区域。

如果面板可以滚动或裁切内容（如 `.sf-workspace` 区域的 `overflow` 不是 `visible`），手柄会定位在测量所得的面板边缘、裁切区以外，不随行内容滚动。它处于第七层（`z-index: 70`），高于面板内的定位内容，如第六层的[管理菜单](/zh-hans/sets/admin/admin-menu/)根元素，低于页面浮层。

## 变体

### 手柄位置

要将手柄放在面板的起始侧，设置 `edge="inline-start"`，默认是 `inline-end`。

:::example {id="smart-components/resizer/edge" label="面板起始侧的手柄"}
:::

### 折叠

启用 `collapsible` 后，将手柄拖过最小宽度，继续拖动相当于最小宽度一半的距离，即可把面板折叠到边缘。此时只留下边框、手柄和“显示”按钮。反向拖动或点击“显示”可恢复。手柄获得焦点时按 `Enter` 可折叠，再按一次恢复原宽度。折叠后的面板带有 `data-folded`，内容隐藏。折叠状态与宽度一起保存。如果网站自行保存宽度，折叠时会收到 `width: 0`，恢复时应传入 `value="0"` 以还原折叠状态。

:::example {id="smart-components/resizer/collapsible" label="可折叠面板"}
:::

## 状态

### 禁用

设置 `disabled` 后手柄仍然可见，但不能改变宽度。

:::example {id="smart-components/resizer/state-disabled" label="已禁用的手柄"}
:::

## 行为

### 语言

手柄的名称和提示使用离控件最近的 `[lang]`，其次使用文档语言，最后回退到英语。组件自带以下两种语言：

| 语言 | 名称 | 帮助 | 值 | 已折叠 | 按钮 |
|:---|:---|:---|:---|:---|:---|
| `ru` | Изменить ширину | Тяните или нажимайте стрелки; двойной щелчок возвращает ширину. | 27 % | Свёрнуто | Показать |
| `en` | Resize | Drag, or use the arrow keys; a double click restores the width. | 27% | Collapsed | Show |

对应的词条键为 `label`、`hint`、`value`（`{n}` 代表百分比）、`folded`、`show`。

调用 `SF.language.use('en')` 可立即切换已显示手柄的语言，无需重新加载。要添加其他语言，可在通用词条注册表中注册：

```js
SF.language.register('sf-resizer', 'zh-Hans', {
  label: '调整宽度',
  hint: '拖动手柄或按方向键调整宽度。',
});
```

通过 `label` 属性指定的名称由网站控制，切换语言时保持原样。页面语言的选择规则见[界面语言](/zh-hans/guide/size-and-type/language/)。

### 宽度保存在哪里

组件本身不会向服务器发送任何数据。可选择以下三种保存方式：

1. 不设置 `storage-key` 和 `value` 时，宽度仅保留到页面重新加载。
2. 设置 `storage-key` 时，宽度作为[视图偏好](/zh-hans/guide/smart-components/view-preferences/)保存在 `sf-resizer/<storage-key>` 下。默认保存在浏览器；接入 `SF.Preferences.useHost` 后也会保存在服务端的用户设置中。双击可清除该偏好。
3. 使用自己的用户设置而未接入 `SF.Preferences.useHost` 时，监听 `sf-resizer-resize`，在 `phase` 为 `'end'` 或 `'reset'` 时保存宽度，下次打开时通过 `value` 传入。`value` 优先于浏览器中的数据，因此用户在不同设备上也能使用同一宽度。

只选一种保存方式。已接入 `SF.Preferences.useHost` 的网站只需给手柄设置 `storage-key`，并在 `data-sf-preferences` 中提供 `sf-resizer/<storage-key>` 的值。用户尚无偏好时传入 `null`。参见[连接宿主存储](/zh-hans/guide/smart-components/view-preferences/#连接宿主存储)。

`sf-resizer-resize` 携带 `{width, phase}`。拖动中为 `move`，拖动结束或按键后为 `end`，重置后为 `reset`。如果窗口变窄，组件会将宽度限制在新的可用范围内。

加载器注册元素后的第一帧才会应用已保存的宽度。在此之前使用 CSS 默认宽度，慢速网络下可能看到边缘移动。如果服务端知道用户的宽度，可直接写入面板标记，使首屏即采用该宽度：

```html
<nav class="app-menu" style="--menu-width: 352px">…</nav>
```

如果没有服务端数据，可以在 `core.js` 加载后立即设置该变量。此时 `SF.Preferences` 已可用，保存的数据位于 `sf-resizer/<storage-key>`，格式为 `{v: 1, width}`，宽度以像素表示：

```html
<script>
  const kept = SF.Preferences.read('sf-resizer/menu');
  if (kept?.width) document.querySelector('.app-menu')?.style.setProperty('--menu-width', `${kept.width}px`);
</script>
```

把此脚本放在面板标记之后。

### 何时隐藏手柄

面板旁的内容至少保留 `min` 的宽度。空间变小时限制面板宽度；空间恢复后还原。面板及其相邻内容所在区域不足 40rem 时（与 `.sf-workspace` 一致），或者工作区已采用窄屏布局时，不显示手柄。

可用空间取决于包围面板且宽度不依赖面板的最近块元素。若包裹元素只是顺应各列宽度，例如 `display: contents`、行内块、`float`、`max-content` 或 `fit-content`，或在 flex 行中不拉伸且宽度由内容决定，则跳过它并使用其外层块。设置 `container-type` 的块本身就作为可用区域。因此在宽屏布局中，页面内容旁的两个管理菜单栏都能保留手柄；区域变窄或在手机上则隐藏手柄，只显示一个面板。用户的宽度和折叠偏好会保留到下次宽屏显示。

### 在手机上改为上下排列的面板

窄屏下侧边菜单通常会移到内容上方并占满宽度，无需调整。只在项目 CSS 的 `md` 及以上宽度应用变量值，在较小屏幕上用项目 CSS 隐藏手柄。直接给 `<sf-resizer>` 添加 `hidden` 工具类无法覆盖其组件层的 `display`，因为组件层优先于工具类层。参见[工具类与组件](/zh-hans/guide/utilities/utilities-and-components/)。

```css
@layer project {
  @media (width >= 44rem) {
    .app-menu { inline-size: var(--menu-width, 16rem); }
  }
  @media (width < 44rem) {
    .app-menu sf-resizer { display: none; }
  }
}
```

### 在其他边缘复用手势：`SF.Resizer.attach`

如果手柄无法作为子元素放入面板，仍可通过 `SF.Resizer.attach(root, {handles, session})` 绑定同一套交互。表格列边缘就是这样实现的。`handles` 是 `root` 内匹配手柄的选择器，允许重新渲染手柄；`session(handle)` 返回需要调整的对象：

```js
SF.Resizer.attach(table, {
  handles: '.column-edge',
  session: (edge) => ({
    measure: () => edge.closest('th').getBoundingClientRect().width,
    limits: () => ({min: 64, max: 480}),
    apply: (width) => width,
    commit: (width) => saveColumnWidth(edge, width),
    reset: () => resetColumnWidth(edge),
    direction: () => 1,
    step: 16,
  }),
});
```

所有边缘的拖动、按键、双击行为、光标和无障碍值保持一致。

## 无障碍

- 手柄具有 `role="separator"`，可通过 `Tab` 聚焦，并通过 `aria-controls` 关联面板。如果面板没有 `id`，手柄会分配一个。
- 手柄值表示当前宽度在 `min` 到 `max` 之间的相对位置，范围为 0 到 100。屏幕阅读器会读出“菜单宽度，27%”，折叠时读出“已折叠”。
- 使用 `label` 指定无障碍名称。未提供时，使用当前页面语言中的“调整宽度”，参见[语言](#语言)。
- 左右方向键始终将边缘向对应的实际方向移动，即使书写方向为从右到左也是如此。`Home` 和 `End` 分别设置为两个边界值。
- 对于可折叠面板，按 `Enter` 折叠或恢复；对其他面板，按 `Enter` 恢复页面 CSS 定义的宽度。双击总是恢复 CSS 宽度，空格键不执行操作。

## API 参考

### 属性

| 属性 | 类型 | 默认值 | 可选值 | 说明 |
|:---|:---|:---|:---|:---|
| `min` | 字符串 | `12rem` | — | 面板最小宽度，例如 `12rem` 或 `50%`。 |
| `max` | 字符串 | `40rem` | — | 面板最大宽度，可使用 CSS 长度。 |
| `property` | 字符串 | 空 | — | 保存宽度的面板 CSS 自定义属性。省略时直接写入 inline-size。 |
| `target` | 字符串 | 空 | — | 指向面板的最近祖先选择器。省略时使用父元素。 |
| `edge` | 字符串 | `inline-end` | `inline-end`, `inline-start` | — |
| `step` | 数值 | `16` | 不小于 1 | 按方向键时移动的像素数。按住 Shift 可移动四步。 |
| `storage-key` | 字符串 | 空 | — | 通过 `SF.Preferences` 将宽度和折叠状态保存在当前浏览器的视图偏好 `sf-resizer/<key>` 中。双击可清除。 |
| `label` | 字符串 | — | — | 无障碍名称。默认为当前页面语言中的“调整宽度”。 |
| `disabled` | 布尔值 | 否 | — | — |
| `collapsible` | 布尔值 | 否 | — | 启用后，拖过 min 并继续拖动 min 的一半即可折叠到边缘。按 Enter 折叠或恢复先前宽度，点击边缘的“显示”按钮也可恢复。默认关闭。 |
| `value` | 数值 | — | — | 由宿主保存的用户宽度，以像素为单位，优先于浏览器记忆值。启用 `collapsible` 时，`0` 表示折叠。 |
| `aria-label` | 字符串 | 空 | — | — |

#### 各组件共有的属性

| 属性 | 类型 | 默认值 | 可选值 | 说明 |
|:---|:---|:---|:---|:---|
| `template` | 字符串 | `default` | — | 渲染模板的名称，`default` 为内置模板。 |
| `root-class` | 字符串 | 空 | — | 为渲染的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染的元素添加自定义样式，例如 `max-width: 20rem`。 |

HTML 属性对应同名的驼峰式 JavaScript 属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的属性名为 `templateName`。

### 方法

没有公开方法。

### 事件

事件在元素本身触发并向上冒泡，命名中的动词来自[通用词汇表](/zh-hans/guide/smart-components/names/)。基类的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
|:---|:---|:---|
| `sf-resizer-resize` | `{ width: number, phase: "move" \| "end" \| "reset" }` | — |

### 视图偏好

键为 `sf-resizer/<storage-key>`，数据版本为 `v: 1`。“首屏渲染”列中的“是”表示服务端可将该字段写入页面的 `data-sf-preferences` 区块。

| 字段 | 类型 | 写入方 | 首屏渲染 | 含义 |
|:---|:---|:---|:---|:---|
| `width` | `integer` | `sf-resizer` | 是 | 用户拖动后保存的 CSS 像素宽度。应用时限制在 `min` 和 `max` 之间。 |
| `folded` | `boolean` | `sf-resizer` | 否 | 面板已折叠（`collapsible`），`width` 是恢复时使用的宽度。 |

### 组件信息

| | |
|:---|:---|
| 标签 | `<sf-resizer>`，契约 `smart.resizer`，版本 `1.5.2` |
| 发行版本 | Framework 版本 `ui-22467e65a6a9` |
| [可用程度](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：已用于 Studio，尚未在产品中验证，后续版本可能变更。 |
| 代码加载前 | 没有占位视图。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 作为分隔符朗读，建议提供标签或 `aria-label`。支持 `←`、`→`、`Home`、`End`、`PageUp`、`PageDown` 和 `Enter`。 |
| 来源 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/resizer` |
| CSS 类命名规则 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-resizer` |

## 另请参阅

- [拖拽排序](/zh-hans/smart/editor/sortable/)
- [数据视图](/zh-hans/sets/view/table/)
