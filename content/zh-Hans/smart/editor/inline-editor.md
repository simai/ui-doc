---
title: "行内编辑器"
description: "直接在页面上编辑标题和段落，并以 content 模型返回编辑结果。"
---

# 行内编辑器

:badge[sf-editor-inline]{variant=outline scheme=on-surface size=1/2} :badge[1.13.1]{variant=outline scheme=on-surface size=1/2}

行内编辑器可以直接修改页面上的标题和段落（`content.heading` 和 `content.paragraph`）。支持 content 模型中的粗体、斜体、代码、链接以及内嵌组件（`badge`、`kbd`、`icon`、`button`）。模型没有列表类型，因此编辑器也不提供列表功能。编辑结果以 content 模型返回，无需解析 HTML。

## 示例

:::example {id="smart-components/inline-editor/overview" label="编辑配送条款"}
:::

## 标记

组件元素本身没有可见界面。在页面中放置 `<sf-editor-inline>` 即可让 SIMAI Framework 加载器按需加载编辑器代码。

```html
<sf-editor-inline></sf-editor-inline>
<p data-sf-composition-id="note">同城配送<strong>免运费</strong>。</p>
```

没有必填属性，需要编辑的对象由代码指定。调用 `SF.Composition.startInlineEdit(element, options)` 或元素的 `edit({element, options})` 方法可开始编辑。请先等待 `customElements.whenDefined('sf-editor-inline')`，否则调用会报 `inline_editor_not_loaded`。对正在编辑的元素再次启动编辑会报 `inline_edit_active`。

## 行为

### 编辑选项

- `content` 是当前内容模型。若省略，编辑器会从元素中读取文本。
- `nodeId` 是 Document 节点的 `id`，会随事件返回。
- `label` 是编辑框的无障碍名称，例如“段落”。
- `marks` 指定允许的格式，可从 `strong`、`em`、`code`、`strike` 中选择。
- 将 `links` 设为 `false` 可禁用链接。
- `messages` 用于自定义格式工具栏的文案。
- `toolbar` 控制格式工具栏的显示时机。默认值 `'selection'` 仅在选中文本时于选区上方显示，`'session'` 则在整个编辑期间于元素上方显示。在窄于 `md` 的手机上，无论此选项取何值，图标工具栏都会在编辑期间保持于屏幕键盘上方。
- `enter` 控制按下 `Enter` 的行为。默认值 `'save'` 保存编辑。`'new-block'` 适用于按 Enter 新建区块的编辑器：保存光标前的文本，将其后的文本放入 `sf-editor-inline-change` 事件的 `next` 字段，由应用创建下一个区块。两种模式下，`Shift+Enter` 均插入换行，失焦时均保存。

工具栏采用尺寸为 `1/2` 的图标按钮，间距为 4。格式操作和链接操作分别成组，中间有分隔线；放不下的按钮收入“⋯ 更多”菜单。

调用返回 `{element, commit, cancel, value}`。用 `commit()` 或 `cancel()` 从代码结束编辑，用 `value()` 读取当前模型。

示例中的标题仅允许斜体（`marks: ['em']`），并禁用链接（`links: false`）。按 `Ctrl+B` 或插入链接都不会生效。可在日志中查看编辑事件。

:::example {id="smart-components/inline-editor/options" label="仅支持斜体的标题" preview=sandbox log="sf-editor-inline-input sf-editor-inline-change sf-editor-inline-cancel" log_console=true log_open=false}
:::

### 事件

事件在被编辑的元素上触发，并冒泡到 `document`。

- 每次修改都触发 `sf-editor-inline-input`，携带 `{id, content}`。
- 按 `Enter` 或失焦时触发 `sf-editor-inline-change`，携带 `{id, content}`。在 `enter: 'new-block'` 模式下按 `Enter`，返回 `{id, content, next}`。
- 按 `Escape` 触发 `sf-editor-inline-cancel`，携带 `{id}`。元素恢复为编辑前的 HTML。

按照应用自己的版本管理约定保存 `commit` 结果，验证 Document 后重新渲染页面。

```js
await customElements.whenDefined('sf-editor-inline');
SF.Composition.startInlineEdit(element, {
  content: node.data.content,
  nodeId: node.id,
  label: '段落',
});
canvas.addEventListener('sf-editor-inline-change', (event) => {
  save(event.detail.id, event.detail.content);
});
```

上方示例的日志会显示这些事件。

### 内嵌组件

文本中的每个内嵌组件只占一个光标位置。无法在组件内部编辑、应用文本格式或将它包含在链接中。按一次方向键即可跨过整个组件，按 `Backspace` 或 `Delete` 会整体删除，选区也可以包含它。在行内编辑器中复制粘贴会保留同一组件；粘贴带有已声明属性的 `<kbd>`、`<sf-badge>`、`<sf-icon>` 和 `<sf-button>` 时，也会转换为组件。编辑器不认识的记录会原样保留，编辑期间显示占位符。允许的组件和选项见[内嵌组件](/zh-hans/guide/layouts/content-and-data/structured-text/)。

试着按一次 `Backspace` 删除 `Ctrl+S` 键帽，或将徽标复制到段落末尾；粘贴后它仍然是同一类组件。

:::example {id="smart-components/inline-editor/components" label="段落中的键帽和徽标" preview=sandbox log="sf-editor-inline-change" log_console=true log_open=false}
:::

### 安全性

- 链接仅允许相对地址、页内锚点以及 `http`、`https`、`mailto` 和 `tel` 协议。编辑器会拒绝其他地址。
- 从 Word 或网页粘贴时，仅保留 content 模型和 `marks` 允许的格式。
- 事件传递的是内容模型，未经模型校验的 HTML 不会进入 Document。

## 无障碍

- 编辑期间，元素具有 `role="textbox"`、可见边框和由 `label` 指定的无障碍名称。请使用页面语言填写 `label`。
- `Ctrl+B`、`Ctrl+I` 和 `Ctrl+E` 分别切换粗体、斜体和代码格式。`Ctrl+K` 打开链接地址输入框。在 Mac 上以 `Cmd` 代替 `Ctrl`。
- `Ctrl+Z` 撤销一步编辑，`Ctrl+Shift+Z` 和 `Ctrl+Y` 可重做。
- 格式工具栏按钮提供 `aria-pressed` 状态和带快捷键的提示。
- 格式工具栏是一个 `Tab` 停靠点。按 `Tab` 再次进入时，焦点回到此前使用的按钮。`←` 和 `→` 按行方向在按钮间循环，`Home` 和 `End` 移至首尾。在工具栏内按 `Escape` 可返回文本。链接弹窗中的输入框和按钮遵循常规键盘操作。
- `Enter` 保存。在 `enter: 'new-block'` 模式下还会通过 `next` 返回剩余文本。`Escape` 取消，失焦保存。输入法（IME）的组字过程不会被中断。
- 内置工具栏文案支持俄语和英语。中文页面可通过 `messages` 提供中文文案。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `template` | 字符串 | `default` | — | 渲染模板名称，`default` 为内置模板。 |
| `root-class` | 字符串 | 空 | — | 为渲染出的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染出的元素添加自定义样式，例如 `max-width: 20rem`。 |

每个属性都对应一个同名的 camelCase 元素属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的元素属性为 `templateName`。

### 方法

| 方法 | 返回值 | 说明 |
| :--- | :--- | :--- |
| `edit(args: object)` | 对象 | 开始编辑画布元素（`SF.Composition.startInlineEdit`）。支持 `content`、`nodeId`、`label`、`marks`、`links`、`messages`、`toolbar` 和 `enter`。`toolbar` 的默认值 `selection` 仅在文本选中时显示于选区上方，`session` 则在整个编辑期间显示于元素上方。`enter` 的默认值 `save` 用 Enter 保存；选择 `new-block` 时，Enter 保存光标前的文本，将其后的文本作为 `next` 交给宿主创建下一个区块。手机上的工具栏在整个编辑期间位于屏幕键盘上方。 |

### 事件

事件在元素上触发并向上冒泡。事件名中的动词遵循[通用词汇表](/zh-hans/guide/smart-components/names/)。基础元素的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
| :--- | :--- | :--- |
| `sf-editor-inline-input` | `{ id: string\|null, content: array }` | 编辑过程中内容发生变化时，在被编辑的元素上触发。 |
| `sf-editor-inline-change` | `{ id: string\|null, content: array }` | 按 Enter 或失焦保存后，在被编辑的元素上触发，携带应保存的内容。在 `enter: 'new-block'` 模式下按 Enter 时，保存光标前文本，`detail.next` 则提供光标后文本供宿主创建下一区块。 |
| `sf-editor-inline-cancel` | `{ id: string\|null }` | 按 Escape 取消编辑时在被编辑的元素上触发，元素恢复为原来的 HTML。 |

### 组件信息

|  |  |
| :--- | :--- |
| 标签 | `<sf-editor-inline>`，契约 `smart.editor-inline`，版本 `1.13.1` |
| 发行版本 | Framework 发行版 `ui-da57c86bfa12` |
| [可用性](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：后续发行版可能调整。已在 Studio 中使用，尚未在产品中验证。 |
| 代码加载前 | 代码加载时，服务器通过 `data-sf-skeleton="block"` 为组件预留块状骨架。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 组件没有单独的读屏角色，会自行设置名称。键盘支持 `Ctrl/Cmd+B`、`Ctrl/Cmd+I`、`Ctrl/Cmd+E`、`Ctrl/Cmd+K`、`Ctrl/Cmd+Z`、`Ctrl/Cmd+Shift+Z`、`Ctrl/Cmd+Y`、`Enter`、`Shift+Enter` 和 `Esc`。 |
| 源文件 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/editor-inline` |
| 类名规则 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-editor-inline` |

## 另请参阅

- [编辑器覆盖层](/zh-hans/smart/editor/composition-overlay/)：选择要编辑文本的节点。
- [就地编辑文本](/zh-hans/guide/layouts/editor/inline-text/)：页面编辑器如何启动编辑并保存结果。
