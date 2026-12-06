---
title: "模态框"
description: "在页面上方提供专注于单一任务的窗口，任务完成后可返回原处。"
profile: reference
---

# 模态框

:badge[sf-modal]{variant=outline scheme=on-surface size=1/2} :badge[1.9.1]{variant=outline scheme=on-surface size=1/2}

模态框将需要专注的任务放在页面上方，例如确认操作或填写简短表单。窗口打开时，不能与背后的页面交互。较长的独立流程适合使用单独页面；仅需报告结果时，可使用[轻提示](/zh-hans/components/feedback/toast/)。

## 示例

:::example {id="components/modal/overview" label="发布确认对话框"}
:::

## 标记结构

组件脚本根据参数生成模态框，页面只需提供打开它的按钮。示例代码位于 JavaScript 选项卡。

- 带 `data-sf-modal-open="<id>"` 属性的按钮打开具有对应 `id` 的窗口，窗口内带 `data-sf-modal-close="<id>"` 的按钮可将其关闭。
- 模态框由带 `dialog` 角色的 `sf-modal` 区块、背景遮罩、面板和面板表面组成。表面内依次是头部 `sf-modal-header`（包含标题 `sf-modal-header-content` 和关闭按钮 `sf-modal-close-button`）和带可滚动区域的主体 `sf-modal-body`。
- 内容可通过 `html`、`text` 参数或 `contentNodes` 节点传入。将操作按钮作为 `footerNodes` 节点放入页脚（采用这种方式时，主体内容使用 `contentNodes`）。主操作排在行首，其旁是低强调度的“取消”按钮，两者间距为 8 像素（紧凑模式为 4 像素）。
- 居中的模态框使用带阴影的浮层表面。标题位于主体上方，框角的叉号使用[关闭按钮](/zh-hans/components/actions/close/)。

## 变体

### 位置

`position` 指定窗口位置，可取 `center`（默认）或 `top`。从屏幕边缘滑出的侧栏和底部面板请使用[侧面板](/zh-hans/smart/overlays/drawer/) `<sf-drawer>`。`left`、`right`、`inline-start`、`inline-end` 和 `bottom` 为其旧名称，可使用至 2027-01-01，首次使用时会在 `SF.deprecations` 中记录。

:::example {id="components/modal/positions" label="居中与顶部对齐"}
:::

### 背景

模态框默认共用单层黑色遮罩，不透明度为 64%。在已打开的窗口上再打开一层窗口时，不会重复叠加遮罩。`overlayPreset: 'focus'` 会在遮罩上添加轻微的背景模糊。`blur: true` 和强度值 `'small'`、`'medium'`、`'large'` 为其旧写法，可使用至 2027-01-01。`overlay: false` 隐藏遮罩，使背后的页面保持原貌，但仍不可交互。

:::example {id="components/modal/backdrop" label="背景遮罩、焦点和无遮罩模式"}
:::

### 尺寸

`size` 提供预设宽度：`question`为28rem，适合提问；`form` 为默认的 36rem，适合大约五到七个字段以内的简短任务；`wide`为48rem，适合阅读、表格或比较；`full` 占满屏幕。手机上（宽度不足 32rem），居中窗口显示为与屏幕等宽的底部面板，按钮并排显示。`wide`、`full` 和超过三个字段的表单占满屏幕。需要其他尺寸时，`width` 与 `height` 可接受任意 CSS 长度。

:::example {id="components/modal/size" label="question、form、wide 和 full 窗口"}
:::

## 无障碍

- 窗口设置 `role="dialog"` 和 `aria-modal="true"`，通过 `aria-labelledby` 将 `title` 标题作为名称。标题应直接说明任务。
- 窗口打开时，焦点移入框内。Tab 和 Shift+Tab 均在其中循环。`aria-modal="true"` 告知屏幕阅读器，背后的页面当前不可用。关闭后，焦点返回打开窗口的元素。
- 可按 Escape、点击遮罩或点击关闭按钮关闭窗口。同时打开多个窗口时，Escape 只关闭顶层窗口。
- 关闭按钮会使用页面语言的“关闭”作为名称，语言由 `<html>` 或最近祖先元素上的 `lang` 决定，无需另行命名。
- `unclose: true` 禁用上述三种关闭方式，只应用于必须做出选择的任务。此时窗口内必须提供可完成流程的按钮。
- 窗口打开期间，页面滚动被锁定，但仍保留滚动条的位置，避免内容移位。

## JavaScript

组件注册类 `Modal`。当 `window` 上触发 `sf-loader-init` 事件时，`SF.Loader` 已经可用，注册后 `SF.Loader.ready('Modal', callback)` 会传入该类。构造函数立即将窗口加入页面，并按 `id` 注册，随后 `data-sf-modal-open` 触发器即可使用。

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Modal', (Modal) => {
  const modal = new Modal({
    id: 'delete-project',
    param: {title: '删除项目?', text: '此操作无法撤销.', position: 'center'},
  });
  document.querySelector('#delete').addEventListener('click', () => modal.open());
}));
```

参数（`param`）：

| 参数 | 作用 |
| :--- | :--- |
| `title`, `text`, `html` | 标题和内容 |
| `contentNodes`, `headerNodes`, `footerNodes` | 主体、头部和底部操作区的 DOM 节点 |
| `size`, `position`, `width`, `height`, `fullscreen` | 尺寸和位置 |
| `overlay`, `overlayPreset` | 窗口后的背景；`blur` 是 `focus` 预设的旧名称 |
| `unclose`, `showClose`, `closeOnEsc`, `closeOnOverlay` | 关闭方式 |
| `container` | 窗口覆盖的区块：选择器（`'#stage'`）或元素，详见下文 |
| `open` | 创建后立即打开窗口 |
| `mode`, `src`, `preload` | `mode: 'ajax'` 或 `'iframe'` 从 `src` 指定的地址加载内容 |
| `display: 'inline'` | `region` 不使用遮罩、焦点限制或滚动锁定；插入 `root` 元素中 |
| `beforeOpen`, `afterOpen`, `beforeClose`, `afterClose` | 回调函数；从 `before…` 返回 `false` 可取消切换 |

**区块内的模态框。** 默认情况下，模态框覆盖整个浏览器视口，并锁定页面滚动。指定 `param.container` 后，窗口会插入该区块并只覆盖该区块。若区块尚无 `data-sf-overlay-container` 属性，组件会补上，并借此应用 `contain: layout`。页面其余部分可以继续滚动。如果未传入 `container`，当焦点位于带 `data-sf-overlay-container` 的区块中时，窗口将覆盖该区块。每次调用 `open()` 时都会重新判断。因此，如需固定在某个区块内，请显式传入 `container`，避免受焦点位置影响。此类区块以外的行为保持不变。[`<sf-modal>` 智能模态框](/zh-hans/smart/overlays/modal/#限制在区块内的对话框)也支持该用法。

```js
const modal = new Modal({
  id: 'preview',
  param: {container: '#editor-pane', title: '预览', text: '仅覆盖编辑器区域的窗口.'},
});
```

实例方法包括 `open({animate})`、`close()`、`toggle()`、用于加载内容的 `setSrc(url)` 和 `reloadContent()`，以及 `setOverlay(value)` 和 `destroy()`。可通过 `id` 在 `Modal.registry` 中查找实例。等待内容返回时，窗口显示 3 级[加载指示器](/zh-hans/components/feedback/spinner/)和页面语言的加载提示，例如中文可写作“正在加载…”，英文为“Loading…”。加载区具有 `role="status"` 角色，并在 `aria-label` 中提供该提示。若预先加载内容（`preload`）期间打开窗口，也会显示此状态。加载失败时，窗口显示实际错误或“无法加载内容”；对于 `iframe` 则提示“无法加载嵌入页面”。文案来自 `sf-modal` 字典（参见[界面语言](/zh-hans/guide/size-and-type/language/)），因此注册语言后可同时翻译基于类的窗口和 `<sf-modal>`。

窗口区块会派发可冒泡的事件，同时在 `window` 上再次派发。`modal:before-open` 和 `modal:before-close` 发生在切换前，可在区块上调用 `preventDefault()` 取消。`modal:after-open` 和 `modal:after-close` 发生在切换后。`modal:before-content-upload` 和 `modal:after-content-upload` 分别位于内容加载前后。`detail` 包含 `modal`、`id` 与 `isOpen`。

示例中，资料窗口在姓名已更改但尚未保存时无法通过叉号、Escape 或遮罩关闭，因为页面会取消 `modal:before-close`。

:::example {id="components/modal/before-close" label="带未保存更改的窗口" preview=sandbox log="modal:before-close modal:after-close" log_open=true}
:::

## 类名

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-modal` |
| 组成部分 | `sf-modal-close-button`, `sf-modal-close-button--inline-end`, `sf-modal-focus-guard`, `sf-modal-footer`, `sf-modal-header`, `sf-modal-header-action`, `sf-modal-header-content`, `sf-modal-hide-button`, `sf-modal-hide-button--inline-end`, `sf-modal-hide-icon`, `sf-modal-loading`, `sf-modal-skeleton`, `sf-modal-skeleton-line`, `sf-modal-spinner`, `sf-modal-surface`, `sf-modal-surface--elevated`, `sf-modal-title` |
| 修饰类 | `sf-modal--inline` |
| 尺寸 | `sf-modal--size-form`, `sf-modal--size-question`, `sf-modal--size-wide` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

### 配置

以下变量用于配置组件。变量名称保持稳定，与属性一样，重命名或删除前会在变更日志中提前公告。Framework 不会为它们赋值，因此可以直接在组件上（`.sf-modal-surface`）或任意祖先元素上设置。它们控制默认外观，悬停、聚焦、按下、禁用和错误等状态会覆盖默认样式，保持清晰可辨。

| 变量 | 作用 | 默认值 |
| :--- | :--- | :--- |
| `--sf-modal-background-color` | 面板的填充色。背景遮罩有独立的颜色。 | `var(--sf-surface-popup)`；取决于外观。 |
| `--sf-modal-border-color` | 面板边框颜色。 | `var(--sf-outline-variant, transparent)` |
| `--sf-modal-border-width` | 面板四周的边框宽度。 | `var(--sf-border-width, var(--sf-px))` |
| `--sf-modal-radius` | 面板的圆角。全屏面板始终为直角矩形。 | `var(--sf-radius--surface)` |
| `--sf-modal-padding-inline` | 面板内正文在行内轴首尾的内边距；窗口的 `surface-padding` 属性优先。 | `calc(var(--sf-space-2) - var(--sf-px))` |
| `--sf-modal-padding-block` | 面板内正文上方与下方的内边距；窗口的 `surface-padding` 属性优先。 | `calc(var(--sf-space-2) - var(--sf-px))` |
| `--sf-modal-gap` | 头部、主体和页脚之间的间距。 | `var(--sf-space-1)` |
| `--sf-modal-footer-gap` | 页脚末端的操作按钮间距。 | `var(--sf-gap--actions)` |

```css
.sf-modal-surface {
  --sf-modal-radius: 0;
}
```

### 组成结构

其余变量供组件内部使用，由修饰类赋值、由组件的各个部分读取。名称和实现可能随版本变化，项目不应直接设置。默认值来自区块的基础规则（`.sf-modal`）；未提供默认值时，仅由修饰类赋值。

| 变量 | 默认值 | 设置项 |
| :--- | :--- | :--- |
| `--sf-modal--body-inset` | 未指定，由修饰类设置，例如 `[data-sf-modal-surface]`：`var(--sf-focus-room)` | `--sf-modal--body-outset`, `padding`, `--sf-modal--padding-end`, `--sf-modal-surface-padding`, `--sf-modal-surface-gap`, `padding-inline`, `gap`, `padding-bottom`, `padding-block-end`, `padding-block`, `margin-bottom`, `margin-block-end` |
| `--sf-modal--body-outset` | 未指定，由修饰类设置，例如 `[data-sf-modal-surface]`：`0` | `margin-left`, `margin-right`, `margin-inline` |
| `--sf-modal--frame` | 未指定，由修饰类设置，例如 `.sf-modal-surface`: `var(--sf-space-2)` | `margin-top`, `margin-block`, `--sf-bar--inset`, `margin-inline`, `margin-block-start`, `--sf-modal--frame-block`, `--sf-modal--frame-inline`, `--sf-modal-surface-padding`, `padding-top`, `padding-block-start`, `padding-inline`, `padding-bottom`, `padding-block-end`, `padding-block`, `padding-inline-end`, `padding-inline-start`, `--sf-modal--body-outset`, `--sf-modal--question-block`, `--sf-modal--question-inline`, `--sf-modal--padding-end`, `padding` |
| `--sf-modal--frame-block` | 未指定，由修饰类设置，例如 `.sf-modal-surface`: `var(--sf-modal-padding-block, calc(var(--sf-modal--frame) - var(--sf-modal-surface-border-width)))` | `margin-top`, `margin-block-start`, `--sf-modal-surface-padding`, `--sf-modal--question-block` |
| `--sf-modal--frame-inline` | 未指定，由修饰类设置，例如 `.sf-modal-surface`: `var(--sf-modal-padding-inline, calc(var(--sf-modal--frame) - var(--sf-modal-surface-border-width)))` | `--sf-bar--inset`, `margin-left`, `margin-right`, `margin-inline`, `--sf-modal-surface-padding`, `--sf-modal--body-outset`, `--sf-modal--question-inline`, `padding` |
| `--sf-modal--padding-end` | 未指定，由修饰类设置，例如 `.sf-modal--size-question [data-sf-modal-surface]`：`max(0px, calc(var(--sf-modal--question-block) - var(--sf-modal--body-inset)))` | `padding-bottom`, `padding-block-end`, `--sf-modal-surface-padding` |
| `--sf-modal--question-block` | 未指定，由修饰类设置，例如 `.sf-modal--size-question [data-sf-modal-surface]`：`var(--sf-modal--frame-block)` | `--sf-modal--padding-end`, `--sf-modal-surface-padding` |
| `--sf-modal--question-inline` | 未指定，由修饰类设置，例如 `.sf-modal--size-question [data-sf-modal-surface]`：`var(--sf-modal--frame-inline)` | `--sf-modal-surface-padding` |
| `--sf-modal-close-right` | 未指定，由修饰类设置，例如 `.sf-modal-close-button`：`var(--sf-space-1/3)` | `inset-inline-end` |
| `--sf-modal-close-top` | 未指定，由修饰类设置，例如 `.sf-modal-close-button`：`var(--sf-space-1/3)` | `top` |
| `--sf-modal-header-gap` | 未指定，由修饰类设置，例如 `.sf-modal-header`：`var(--sf-space-1)` | `gap` |
| `--sf-modal-hide-right` | 未指定，由修饰类设置，例如 `.sf-modal-hide-button`：`var(--sf-space-2)` | `inset-inline-end` |
| `--sf-modal-hide-top` | 未指定，由修饰类设置，例如 `.sf-modal-hide-button`：`var(--sf-space-1/3)` | `top` |
| `--sf-modal-iframe-min-height` | `var(--sf-g2)` | — |
| `--sf-modal-overlay-background` | `var(--sf-scrim-color)` | `background-color` |
| `--sf-modal-overlay-opacity` | `var(--sf-scrim-opacity, 1)` | `opacity` |
| `--sf-modal-skeleton--bar` | 未指定，由修饰类设置，例如 `.sf-modal-skeleton`：`calc(var(--sf-text-size-1) * 0.727)` | `height`, `block-size`, `margin-top`, `margin-block-start` |
| `--sf-modal-surface-bg` | 未指定，由修饰类设置，例如 `.sf-modal-surface`：`var(--sf-modal-background-color, var(--sf-surface-area))` | `background-color`, `--sf-surface-place`, `--sf-surface-place-solid`, `--sf-surface-place-ground` |
| `--sf-modal-surface-border-color` | 未指定，由修饰类设置，例如 `.sf-modal-surface`：`var(--sf-modal-border-color, var(--sf-outline-variant, transparent))` | `border` |
| `--sf-modal-surface-border-style` | 未指定，由修饰类设置，例如 `.sf-modal-surface`：`solid` | `border` |
| `--sf-modal-surface-border-width` | 未指定，由修饰类设置，例如 `.sf-modal-surface`：`var(--sf-modal-border-width, var(--sf-border-width, var(--sf-px)))` | `--sf-modal--frame-block`, `--sf-modal--frame-inline`, `border` |
| `--sf-modal-surface-gap` | 未指定，由修饰类设置，例如 `.sf-modal-surface`：`var(--sf-modal-gap, var(--sf-space-1))` | `margin-bottom`, `margin-block`, `gap` |
| `--sf-modal-surface-padding` | 未指定，由修饰类设置，例如 `.sf-modal-surface`：`var(--sf-modal--frame-block) var(--sf-modal--frame-inline)` | `padding` |
| `--sf-modal-surface-radius` | 未指定，由修饰类设置，例如 `.sf-modal-surface`：`var(--sf-modal-radius, var(--sf-radius--surface))` | `border-radius` |
| `--sf-modal-surface-shadow` | 未指定，由修饰类设置，例如 `.sf-modal-surface`：`var(--sf-shadow-flat)` | `box-shadow` |

## 另请参阅

- [模态框智能组件](/zh-hans/smart/overlays/modal/)
- [轻提示](/zh-hans/components/feedback/toast/)
