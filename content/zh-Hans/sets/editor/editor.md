---
title: "页面编辑器"
description: "在同一份文档中编辑页面布局与文字，通过进入或退出区块层级切换编辑位置。"
---

# 页面编辑器

:badge[sf-editor]{variant=outline scheme=on-surface size=1/2} :badge[1.6.3]{variant=outline scheme=on-surface size=1/2}

`<sf-editor>` 是 SIMAI 的页面区块编辑器，页面布局和文字都在同一份文档中编辑。点击文字即可输入，点击文字旁边则选中区块；按 `Esc` 返回上一层，按 `Enter` 进入下一层。无需另行切换编辑模式。

每次更改后，元素都会通过 `change` 事件返回新文档，保存由宿主应用负责。新页面请使用 `<sf-editor>`：它既可编辑布局和文字，也能以连续文本流打开旧版[内容编辑器](/zh-hans/pro/editor/editor-content/)的文档。该组件由 [`editor` 组件包](/zh-hans/sets/editor/)提供。如何为目录添加项目区块，见[自定义区块](/zh-hans/sets/editor/blocks/)。

## 示例

点击文字开始输入，点击文字旁边选中区块，按 `Esc` 返回上一级。下方日志显示每次修改触发的 `change` 事件。页面负责保存事件中的文档。

:::example {id="smart-components/editor/overview" label="在编辑器中修改“配送与付款”页面" preview=sandbox log="change" log_console=true log_open=false}
:::

## 数据

```js
editor.document = doc;           // 使用 ui-layout 配置的 Composition Document
editor.types = [cardsType];      // 宿主提供的自定义区块类型
editor.renderers = {'site.cards': renderCards};
editor.editorManifests = [cardsEditor];
editor.siteBlocks = savedBlocks; // 用区块构建器保存的站点区块
editor.words = {'zh-hans': chineseWords, en: englishWords};
editor.rights = {layout: true, template: false, builder: true};
editor.theme = {name: 'brand', label: '品牌主题', settings_url: '/admin/theme', defaults: {}};
editor.addEventListener('change', (event) => save(event.detail.document, event.detail.scope));
editor.addEventListener('sf-editor-block-save', (event) => keepBlock(event.detail.manifest, event.detail.words));
editor.connectPort({sources, fields, preview, saveBlock});
```

使用站点模板的页面以 `layout.regions` 表示，包含 `banner`、`main` 和 `contentinfo` 区域。页眉和页脚属于模板，默认以淡色和锁形图标显示。只有点击“编辑模板”（`edit-template`）后才能修改。`change` 事件中的 `scope: 'template'` 表示更改会影响所有页面的页眉或页脚。

## 工具栏与宿主插槽

顶部工具栏只有一行，包含撤销与重做按钮，屏幕切换器位于中央，帮助和输出结果使用图标按钮。宿主传入 `theme` 后才会出现主题按钮；本页示例没有传入主题。宿主自己的页面列表、语言选择器等控件可通过插槽放入同一行：

```html
<sf-editor>
  <sf-button-icon slot="start" icon="menu" aria-label="页面列表"></sf-button-icon>
  <sf-dropdown slot="actions" size="1/2" aria-label="语言"></sf-dropdown>
</sf-editor>
```

- `start`：行首，在撤销和重做之前。
- `actions`：行尾，在帮助、输出结果和主题按钮之前。
- `page`：未选中区块时，在右侧面板显示宿主的[页面设置](#页面设置)。

编辑器与 `sf-header-page` 一样，在第一次连接时读取插槽元素。之后要添加元素，请调用 `setSlot(name, element)`。工具栏中的控件尺寸为 `1/2`。

宿主通过 `heading` 和 `caption` 提供页面名称及其下方的说明，两者显示在行首：

```html
<sf-editor heading="首页" caption="站点页面 · 草稿"></sf-editor>
```

“编辑模板”是旁边的次要文字链接，不带图标。

左侧区块库按 SIMAI Framework 分类，每个分类显示图标和区块数量，顶部可看到收藏和最近使用的区块。收藏为空时显示简短提示。分类在原位置打开，点击“返回”即可回到列表。搜索结果注明所属分类。区块变体以卡片显示，预览图来自该变体的结构树。区块旁的收藏星标是切换按钮：启用时使用浅主色背景和细边框，图标仍保持轮廓样式。

页面在柔和的背景上显示为带阴影的纸张。选中的区块有边框，上方的浮动工具栏提供路径、拖动手柄、上移、下移、复制和“更多”。右侧面板显示区块图标、名称和分类，并提供“参数”“JSON”“HTML”选项卡。字段分为“内容”“布局”和“高级”三组。每个字段都标有值来源指示点、“重置”操作和以小号等宽字体显示的 SIMAI Framework 绑定。“重置”优先恢复插入时所选变体的值，其次取主题和类型的默认值。站点区块实例只显示构建器公开的参数，不提供“附加类名”。

## 页面设置

未选中区块时，如果宿主提供了 `pageSettings` 属性（HTML 属性为 `page-settings`），或在 `page` 插槽中提供了标记，右侧面板就会显示页面设置：

```js
editor.pageSettings = {
  name: '首页', address: '/', status: '草稿 · 更改尚未发布',
  template: {value: 'main', options: [{value: 'main', text: '默认：含页眉和页脚'}, {value: 'none', text: '无页眉和页脚'}]},
  theme: {label: '默认主题', settings_url: '/admin/site'},
  publish: {note: '在此页面发布之前，访客看到的仍是上一版本。'},
  history: {count: 12},
};
editor.addEventListener('sf-editor-page-change', (event) => savePage(event.detail.key, event.detail.value));
editor.addEventListener('sf-editor-page-action', (event) => event.detail.action === 'publish' ? publish() : openHistory());
```

所有键均可选，缺少对应键时面板会省略该项。模板有 `options` 时显示为下拉列表，否则只显示名称。主题项显示名称和设置链接。编辑器不保存数据：修改名称、地址或模板时，会触发 `sf-editor-page-change` 并返回 `{key, value}`，其中 `key` 为 `name`、`address` 或 `template`；点击“发布”或“历史记录”时，触发 `sf-editor-page-action` 并返回 `{action}`，取值为 `publish` 或 `history`。宿主保存更改后重新设置 `pageSettings`。如果没有提供设置，且 `page` 插槽为空，面板只显示简短提示。

```html
<sf-editor>
  <div slot="page">…自定义页面设置…</div>
</sf-editor>
```

## 权限与主题

权限由宿主提供，编辑器没有角色切换器。设置 `layout: false` 时，作者只能在文本区域（`layout.area`）内输入；其他部分会变淡，并显示锁形图标和说明。宿主可通过 `reasons` 自定义锁定原因的提示文字。

主题为只读。主题默认值是参数值的一个来源，主题属性会应用于渲染的页面。`settings_url` 指向可修改主题的设置页。

## 插入、移动与分栏

区块之间的“+”、空行中的“/”和左侧区块库使用同一个目录；在区块库中可以拖放或点击插入。“+”与“/”显示和区块库相同的分类、图标和数量。打开分类后，点击“返回”可回到分类列表；搜索框为空时也可按 `←` 或 `Backspace` 返回。搜索结果标有所属分类。在文本中输入“/”会直接打开“文本”分类。带有 `catalogue.also_in` 的类型（例如按钮）同时出现在其主分类和指定的其他分类中，但在搜索结果中只出现一次。如果某个分类没有适合当前位置的区块，该分类会被隐藏。

拖动手柄时，指示线会显示放置位置。选中区块后可按 Alt+↑/↓ 移动，输入文字时则用 Alt+Shift+↑/↓。将区块拖到相邻区块的侧边即可分栏，也可从手柄菜单或面板中选择“拆分为多列”。

## 参数与数据

右侧面板标明每个值来自类型、主题、变体、区块还是特定屏幕。屏幕切换器可选择桌面、平板或手机：它既决定当前写入哪个屏幕的参数，也会以相应尺寸预览页面。“数据”选项卡通过数据源端口将区块连接到宿主数据源。可选择来源、映射字段、设置数量和空状态文字，选择预览状态（有数据、空、错误或加载中），并与同一分区的区块关联。区块本身不会加载数据。

## 区块构建器

选择“创建自定义区块”或“保存为站点区块”打开构建器。用相同的基础部件组装区块，选择要公开给作者的参数，然后保存为站点区块（`sf-editor-block-save`）。修改站点区块会生成新版本，并通过 `upgradeComposed` 更新页面中的所有实例，同时保留作者填写的文字和值。

## 输出结果

点击“输出结果”可查看文档的 JSON、带工具类的 HTML，以及文本区域的 Markdown。`output` 操作可获取相同内容。

## 快捷键

快捷键沿用[快捷键组件](/zh-hans/components/content/kbd/#文本中的组合)的 `data-sf-shortcut` 写法。`mod` 在 Mac 上指 `⌘`，在其他系统上指 `Ctrl`；`alt` 在 Mac 上指 `⌥`，在其他系统上指 `Alt`。编辑器支持这两种记法。

| 位置 | 按键 | 操作 |
|:---|:---|:---|
| 页面 | `enter` / `escape` | 进入下一层 / 返回上一层 |
| 页面 | `up`、`down` | 选择相邻区块 |
| 页面 | `alt+up`、`alt+down` | 移动区块 |
| 页面 | `backspace` 或 `delete`、`mod+d` | 删除、创建副本 |
| 文本 | `enter`、在开头按 `backspace` | 拆分、合并 |
| 文本 | `/` | 打开目录 |
| 文本 | `alt+shift+up`、`alt+shift+down` | 在输入过程中移动区块 |
| 任意位置 | `mod+z`、`mod+shift+z` | 撤销、重做，文字和结构共用同一份历史记录 |

## API 参考

本节来自 `editor` 组件包发布版本 `editor-bf638d73f3ea` 的组件清单，对应框架版本 `ui-da57c86bfa12`，并随发布版本更新。要修正说明，请修改清单。

HTML 属性对应同名的驼峰式元素属性，例如 `search-placeholder` 对应 `searchPlaceholder`。例外是 `template`，其元素属性名为 `templateName`。

| | |
|:---|:---|
| 标签 | `<sf-editor>` |
| 用途 | 在同一份 Composition Document 中编辑页面布局和文字。点击文字输入，点击旁边选中区块，Esc 退出一层，Enter 进入一层。区块间的“+”、文本中的“/”和区块库共用目录，包含“文本”和“区块”分类、分组、变体预览、搜索、收藏与最近使用。可用拖动手柄和位置指示线或 Alt 加方向键移动区块，拖到相邻区块的侧边即可分栏。参数面板显示值的来源（类型、主题、变体、区块、屏幕），可为各屏幕分别赋值。“数据”选项卡通过数据源端口连接宿主应用。构建器可创建站点区块并统一更新其实例；站点模板需显式进入编辑状态。权限和主题由应用提供，所有修改共用一份撤销历史，结果可输出为 JSON、HTML 和 Markdown。 |
| 契约 | `smart.editor`，版本 `1.6.3` |
| 分发 | `editor` 包（`SF_BOOT_CONFIG.packages.editor`） |
| [生命周期](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 实验阶段；API 可能随版本变化 |
| [就绪条件](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | `host-required` |

### 属性

- `template` — `string`，默认为 `default`。指定渲染模板，`default` 表示内置模板。
- `root-class` — `string`，默认为空。为渲染出的元素添加 CSS 类。
- `root-style` — `string`，默认为空。为渲染出的元素设置样式，例如 `max-width: 20rem`。
- `screen` — `string`，默认为 `desktop`，可选 `desktop`、`tablet`、`phone`。决定页面预览和参数设置所针对的屏幕，分别对应 desktop（lg）、tablet（md）、phone（xs）。
- `readonly` — `boolean`，默认为 `false`。只读模式隐藏区块库、插入、移动、删除、参数、上传和保存操作，保留区块选择、结构、屏幕切换器和输出结果。如果文档端口返回 `rights.save: false`，或当前语言不在 `rights.languages` 中，编辑器也会自动进入只读状态。
- `preferences-key` — `string`，默认为空。通过 `SF.Preferences` 保存收藏和最近使用区块的键（`sf-editor/<key>`）。为空时仅保留本次会话中的记录。
- `heading` — `string`，默认为空。顶部工具栏开头显示的页面名称，由应用提供。
- `caption` — `string`，默认为空。标题下方的简短说明，通常为应用提供的页面位置或状态。
- `label` — `string`。页面的无障碍名称。
- `document` — `object`，默认为 `null`。页面是使用 `ui-layout` 配置的 Composition Document。普通页面使用 `layout.page`；带站点模板的页面使用 `layout.regions`，内含 `banner`、`main`、`contentinfo` 区域。传入新文档会开始一次新的编辑；回传编辑器通过 `change` 发出的文档时，编辑器能识别它并保留当前编辑状态。
- `types` — `array`，默认为 `[]`。在 SIMAI Framework 自带类型之外添加宿主的区块类型，对应的渲染器通过 `renderers` 传入。
- `renderers` — `object`，默认为 `null`。应用区块类型的渲染器，使编辑器中的页面与网站实际渲染的页面一致。
- `editor-manifests` — 由 `object` 组成的 `array`，默认为 `[]`。为自定义区块类型提供参数说明，或替换内置说明；参数面板根据这些说明生成。
- `site-blocks` — `array`，默认为 `[]`。区块构建器创建的站点区块，目录中提供每种区块的最新版本。
- `words` — `object`，默认为 `null`。按语言组织的应用区块文案。
- `rights` — `object`，默认为 `null`。应用提供的编辑权限。`layout: false` 仅允许在文本区域内输入；`template: false` 锁定站点模板；`builder: false` 隐藏区块构建器。编辑器内不提供角色切换器。
- `theme` — `object`，默认为 `null`。站点主题的默认值可作为参数值来源，主题属性应用于所渲染的页面。编辑器不会修改主题，`settings_url` 指向主题设置页。
- `media` — `object`，默认为 `null`。宿主除文档端口外还可提供媒体上传能力。图片字段显示上传按钮，将文件传给 `upload(file)` 并接收返回的媒体引用；画布通过 `url(ref)` 获取对应的显示地址。未提供此对象时隐藏上传入口，并将媒体引用作为不透明字符串保存。
- `page-settings` — `object`，默认为 `null`。未选中区块时显示页面设置，包括可编辑的名称和地址、站点模板（有 `options` 时显示下拉列表）、带设置链接的主题、发布和历史记录。编辑器通过 `page-change` 和 `page-action` 报告修改和操作；应用保存后重新传入设置。没有设置且 `page` 插槽为空时显示简短提示。

### 方法

- `select(args?: object)` — 返回 `object`。选中区块，效果等同于点击。未指定 id 时取消选择。
- `edit(args: object)` — 返回 `object`。将光标移到文本区块末尾。
- `insert(args: object)` — 返回 `object`。在指定区块后或第一个适合的位置插入指定类型及变体的区块；结果值为新区块的 id。
- `undo()` — 返回 `object`。撤销一步（mod+Z：Apple 设备用 ⌘Z，其他设备用 Ctrl+Z）。输入和结构调整共用一份历史。
- `redo()` — 返回 `object`。重做一步（shift+mod+Z：Apple 设备用 ⇧⌘Z，其他设备用 Ctrl+Shift+Z）。
- `setParameter(args: object)` — 返回 `object`。设置区块参数。如果不同屏幕的值不同，则为指定屏幕赋值。
- `editTemplate(args?: object)` — 返回 `object`。开始编辑所有页面共用的站点模板页眉和页脚；传入 false 结束编辑。
- `buildBlock(args?: object)` — 返回 `object`。打开区块构建器，可新建站点区块、从所选区块创建站点区块，或修改现有站点区块并应用于所有实例。
- `output(args: object)` — 返回 `object`。以文本形式返回页面的 JSON、带框架类的 HTML，或页面文本的 Markdown。

### 事件

所有事件均在元素本身触发并冒泡。事件名称中各动词的含义见[命名与通用词汇](/zh-hans/guide/smart-components/names/)。基础元素的通用事件见[组件模型的基础接口](/zh-hans/guide/smart-components/model/#基础接口)。

- `change` — `detail`: `{ document: object, reason: string, scope: "page" | "template" }`。页面已更改，应用负责保存文档。`scope` 为 `template` 表示更改涉及所有页面的页眉或页脚。
- `sf-editor-select` — `detail`: `{ ids: array }`。返回所选区块的 ID 列表，空列表表示未选中任何区块。
- `sf-editor-block-save` — `detail`: `{ manifest: object, words: object, changes: array }`。站点区块已保存，请将清单写入 `site-blocks`。
- `sf-editor-page-change` — `detail`: `{ key: "name" | "address" | "template", value: string }`。页面设置已更改。保存新值，然后重新设置 `page-settings`。
- `sf-editor-page-action` — `detail`: `{ action: "publish" | "history" }`。用户点击了“发布”或“历史记录”，具体操作由应用执行。

### 无障碍

- 角色：组（`group`）。
- 无障碍名称由组件内部提供。
- 按键：`Tab`、`Enter`、`Escape`、`ArrowUp`、`ArrowDown`、`Alt+ArrowUp`、`Alt+ArrowDown`、`Meta+Z`。
- 焦点：整个页面是一个 Tab 停靠点。Enter 进入下一层，Esc 返回上一层，方向键移到相邻区块。用 Tab 可依次访问各面板，状态栏会播报更改。

### 最小标记

```html
<sf-editor id="page"></sf-editor> <script>page.document = doc; page.addEventListener('change', (e) => save(e.detail.document));</script>
```

### 源码

- `simai/ui-editor@bf638d73f3ea21e8d3977c8b48e93547bfd282b9:package/src/smart/editor`
- `simai/ui-editor@bf638d73f3ea21e8d3977c8b48e93547bfd282b9:package/src/smart/editor/rule.js#name=cl-editor`

## 相关内容

- [内容编辑器](/zh-hans/pro/editor/editor-content/)：旧版编辑器及迁移到 `<sf-editor>` 的方法。
- [自定义区块](/zh-hans/sets/editor/blocks/)：为编辑器目录编写自定义区块。
- [布局编辑器](/zh-hans/guide/layouts/editor/overview/)：组成编辑器的各个部分。
