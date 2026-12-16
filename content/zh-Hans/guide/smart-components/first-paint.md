---
title: "首屏渲染与延迟加载"
description: "每个智能组件都有初始视图。本页介绍如何在构建时生成小巧、可重复的快照，从快照或真实数据行生成骨架屏，在代码执行之前预留空间，以及如何由共享基类接管标记。还介绍关闭状态的浮层、组合组件的首帧、避免布局偏移的三个阶段和第 24 项检查，以及何时在初始化、进入可视区域或打开时启动部件。"
---

# 首屏渲染与延迟加载

用户应当从第一帧就能看到界面的轮廓，而应用只需加载眼下用得上的内容。因此，每个组件都有初始视图，组合组件的首帧由各部件的初始视图构成，每个部件都有自己的启动时机。代码和数据遵循同一条启动规则。

## 每个组件都有初始视图

初始视图：即代码未加载前可见的内容。每个智能组件、按钮以及表格均拥有初始视图：若部件无初始视图，将在组合组件的首个帧中留下空缺。数据仅决定其形态：

| 组件 | 初始视图 |
|:---|:---|
| 视图来自设置：按钮、字段、选项卡、切换器 | 静态标记：该组件将具有的状态，但尚未激活 |
| 数据稍后到达：树形结构、菜单、选择配置文件 | 骨架屏：用条带代替文本，尺寸与内容加载后的视图完全相同。 |
| 封闭层：窗口，侧边面板，弹出面板，菜单 | 层以封闭状态打印：其初始视图是打开它的按钮，或为空 |

所有 SIMAI Framework 智能组件均提供初始视图，新组件也已自带该视图。

## 构建时生成快照

初始视图不由人工编写——它由构建过程生成。它在浏览器中为每个组件的每个示例打开组合组件和真实加载器，并保存组件绘制的内容：

| 文件 | 那是什么？ |
|:---|:---|
| `static/<模板>/<示例>.html` | 带有属性的宿主，JSON岛屿用于列表和对象，带有标注的绘制标记 `data-sf-static` |
| `static/<模板>/<示例>.skeleton.html` | 同一示例的骨架：该组件的数据稍后到达 |
| `static/sheets.json` | 哪些样式表需要用于标记（核心、组件、图标、工具类家族和工具类样式表，由加载器在空闲时请求）？是否需要在 `<html>` 中使用主题类？ |

- 示例取自 `examples.json`；对于无示例的组件，移除默认视图。
- 当连续三次读取结果一致时，视为稳定。
- **关闭则关闭。** 窗口、侧边栏、弹出面板、菜单和下拉列表在关闭状态下被纳入快照：仅包含触发其打开的按钮，或无内容。关闭层的内容不会出现在初始视图中。
- 图片大小不超过 8 KB。若示例声明了 `"first-paint": {"max-bytes": N, "why": "…"}`，允许更大尺寸的图片；否则检查将拒绝该图片。图片 `sf-input-country` 大小从 107 KB 缩减至 1.7 KB。
- **截图保持一致：** 两次记录生成完全相同的字节。为此：
  - 页面以文本字体（Inter）显示并等待其加载；实际页面保留 `font-display: optional`；
  - 页面持续时间固定：2026-10-27T12:00:00+03:00，除非示例在 `"first-paint": {"now": "…"}` 中声明了自身时间；
  - 截图中未包含智能组件测量到的任何内容：尺寸和偏移量（像素），裁剪，位移以及组件设定的像素单位CSS变量；
  - 无加载标记（`loaded` 和 `sf-icon-loaded` 于 `sf-icon`）；
  - 设置列表或对象仅打印一次——作为一个JSON孤岛。
- 快照与源码一同提交。因此，组合组件和CI文档的浏览器无需。
- 截图工具具有检查模式：若保存的截图已不再与组件绘制内容一致，或截图不存在，则该模式将失败。配对候选启动此检查，因此**过时的截图将阻止输出**并不会静默退出。

```sh
# 为构建产物重新生成所有快照
node scripts/snapshot-first-paint.mjs <构建目录>
# 只检查，不写入文件
node scripts/snapshot-first-paint.mjs <构建目录> --check
```

一个 `core.css` 不够：切换器还需要另外十张表和类 `theme-light` 或 `theme-dark` 在 `<html>`。因此，生成快照的页面会连接来自 `sheets.json` 的表格。

## 骨架屏

数据到达较晚的智能组件在清单中声明其数据，并持有骨架，直到数据到来：

```json
"presentation": {"skeleton": {"late": ["items"]}}
```

- **骨架从截图中提取。** 每个文本变为相同字号的条带（一行带省略号或截断），每个值被清除，每张图片变为填充。宿主骨架标记为 `data-sf-first-paint="skeleton"` 和 `aria-busy="true"`。
- **`skeleton.html` 手动编写仅在输出错误时进行**：通常在配置导致行重复时。该模板替换输出内容，并从配置中获取行数：

  ```json
  "presentation": {"skeleton": {"file": "skeleton.html", "repeat": {"rows": "page-size"}}}
  ```

- 骨架仅读取设置，从不读取数据。
- 骨架边框等于完整视图边框在任何数据情况下。因此，其长度随数据变化的文本占据固定行数：一行带省略号或若干行截断且具有相同的最小高度。
- 智能组件无需脚本：这是在任何代码之前可见的部分。
- 没有端口且没有延迟数据的组件无需骨架：其初始视图为静态标记。
- 每组一次脉冲。骨架整体脉动（`.sf-skeleton--animation-pulse` 在容器上），而非每条带状部分单独脉动，且在 `prefers-reduced-motion` 时保持静止。在低速处理器上，这明显加快了行的渲染速度。

**智能组件端口骨架** 由其实际的行或卡片部件（带条纹）构成，并重复指定次数：由限制数据的设置决定——页面大小、行数上限或声明的预期数量——例如 `expected-columns` 在 `sf-view` 和 `sf-admin-menu` 中。因此，相同的样式，连同媒体和容器查询，为骨架和数据提供任意宽度下的统一容器。

- 其中尺寸取决于未知于任何设置（记录布局、菜单项数量）的数据，组件持有**外部边框**：填充其区域或声明的`min-block-size`，内容在其自身滚动区域内扩展。
- **异常：列表页：** 仅有一个滚动区域，列表永远不会成为独立的可滚动区域（业主解决方案 2026-10-15）。骨架根据设置中的数据形态进行渲染。

智能组件发布其边界。如果页面需预先为组件预留空间，它将通过公开的CSS变量发布尺寸，这些尺寸由尺寸令牌计算得出，并遵循文档中的公式。示例：`--sf-table-row-block-size-<尺寸>`，`--sf-table-head-block-size-<尺寸>` 和 `--sf-table-toolbar-block-size-<尺寸>` 在 `sf-view-table` 中。

根据截图提供的智能组件，其数据稍后到达：`sf-tree`、`sf-menu`、`sf-list`、`sf-list-feed` 和 `sf-profile-picker`。仅手动编写了智能组件 `sf-profile-picker`：卷起的按钮，其名称处为一条横线（`{"file": "skeleton.html", "late": ["profiles"]}`）。

## 浏览器接管标记

与打印标记共存的动态元素：

1. 首次渲染时，接管或替换标记了 `data-sf-static` 的子元素，始终只显示一份内容，避免在原有内容旁重复绘制；
2. 在相同设置下提供相同的 DOM；
3. 从宿主属性和 JSON-岛屿 `<script type="application/json" data-sf-settings>` 中取初始值，而非从打印的子部件获取，因此冲突无法逆转状态；
4. 向表单发送与打印标记相同值。

抓取仅编写一次——在智能元素的总体基础中，而非每个组件中。嵌入父组件内部的部件在渲染时获取自身的标记片段，并且永远不会被渲染两次。具有延迟数据的组件在数据到来前持有已打印的骨架，并在单帧内用内容替换它。

核心不会隐藏页面：在确定标签前，它仅隐藏那些既无打印标记又无骨架的元素。

## 代码运行前预留空间

在代码未到达之前，智能组件占据的是页面为其分配的 exactly 位置：

- **带有打印的初始视图**（`data-sf-static`）它显示该视图，且该标记为其边框；
- **没有它**，它仅维持页面（`block-size`、`min-block-size` 或 `--sf-skeleton-block-size`）声明的高度，除此之外无任何内容；
- 其形态核心不负责：自行确定行数（`--sf-skeleton-rows`），不分配位置，且在 `rows`、`record` 和 `menu` 的遮罩内不绘制条带。遮罩 `block` 和 `line` 用单条带填充已声明的边框。

框架不知道页面或打印的初始视图，而是页面本身知道。如果页面既不打印页面也不打印初始视图，且未声明尺寸，则同意元素在绘制时将自动扩展。

智能组件仅在样式设置后才会被绘制，因此未进行装饰的文本帧不存在——参见 [加载和通用环境](/zh-hans/guide/smart-components/runtime/#加载顺序)。

堵头由属性 `data-sf-skeleton` 指定，该属性由服务器生成标记，而每个组件生成的发布清单（`smart.manifest.json`）在 `presentation.skeleton.shape` 中将其命名为该属性：

| 值 | 什么作用在代码之前 |
|:---|:---|
| `rows`, `record`, `menu` | 保持声明的高度并保持为空，直到组件绘制出其骨架为止 |
| `block` | 填充已声明的边框一条条带；无高度——控件尺寸高度为1 |
| `line` | 一行文本：行内条带 |
| `none` | 无遮罩：文本行中元素的声明以及覆盖页面的内容——若存在遮罩，则会移位该元素所在行 |

```html
<sf-view data-sf-skeleton="rows" style="--sf-skeleton-block-size: 640px"></sf-view>
<sf-view-properties data-sf-skeleton="record"></sf-view-properties>
```

堵盖可见，仅当元素未定义（`:not(:defined)`）且其中没有打印初始视图时，且会闪烁；在系统设置中减少运动时，它保持静止。加载器占位符（`SF_BOOT_CONFIG.preloader`）仅在页面中既无打印的初始视图，也无堵盖时显示。每个组件命名的堵盖——见下表及组件手册（“代码到达前的初始状态”行）。

### 组件的外形

该组合组件由发布 `ui-87018fb0417e` 的清单和包组成，并与之同步更新。该公式声明 `presentation.skeleton.shape`，其骨架在加载数据时为 `while_loading: template`。

| 形状 | 组件 |
|:---|:---|
| `rows` | `<sf-chat-threads>` (智能组件), `<sf-view>` (智能组件), `<sf-view-table>` (智能组件) |
| `record` | `<sf-view-properties>` (智能组件骨架) |
| `menu` | `<sf-admin-menu>`, `<sf-tree>` |
| `block` | `<sf-accordion>`, `<sf-alert>`, `<sf-alert-bar>`, `<sf-contents>`, `<sf-editor-inline>`, `<sf-empty-state>`, `<sf-file-preview>`, `<sf-file-upload>`, `<sf-gallery>`, `<sf-header-page>`, `<sf-header-site>`, `<sf-include>` (自定义骨架), `<sf-input>`, `<sf-input-code>`, `<sf-input-color>`, `<sf-input-country>`, `<sf-input-date>`, `<sf-input-image>`, `<sf-input-lookup>`, `<sf-input-quantity>`, `<sf-input-rich>`, `<sf-input-textarea>`, `<sf-language>`, `<sf-list>` (自定义骨架), `<sf-menu>`, `<sf-pager>`, `<sf-pagination>`, `<sf-profile-picker>`, `<sf-settings>`, `<sf-slider>`, `<sf-slider-range>`, `<sf-steps>`, `<sf-tabs>`, `<sf-theme-generator>`, `<sf-tile-metric>`, `<sf-view-board>`, `<sf-view-calendar>`, `<sf-view-cards>` (自定义骨架), `<sf-wizard>`, `<sf-wizard-step>` |
| `line` | `<sf-breadcrumbs>`, `<sf-list-item>`, `<sf-tree-item>` |
| `none` | `<sf-admin-activity>`, `<sf-admin-notifications>`, `<sf-admin-shell>`, `<sf-avatar>`, `<sf-avatar-group>`, `<sf-badge>`, `<sf-bulk-actions>`, `<sf-button>`, `<sf-button-close>`, `<sf-button-copy>`, `<sf-button-icon>`, `<sf-change>`, `<sf-checkbox>`, `<sf-confirm>`, `<sf-confirm-change>`, `<sf-display-settings>`, `<sf-drawer>`, `<sf-dropdown>`, `<sf-editor-overlay>`, `<sf-file-download>`, `<sf-form>`, `<sf-help-mark>`, `<sf-icon>`, `<sf-input-choice>`, `<sf-list-attention>`, `<sf-list-description>`, `<sf-list-feed>`, `<sf-list-timeline>`, `<sf-menu-context>`, `<sf-modal>`, `<sf-popover>`, `<sf-progress-bar>`, `<sf-progress-ring>`, `<sf-progress-run>`, `<sf-progress-scale>`, `<sf-radio>`, `<sf-reference-link>`, `<sf-resizer>`, `<sf-search>`, `<sf-segmented>`, `<sf-skeleton>`, `<sf-sortable>`, `<sf-spinner>`, `<sf-switch>`, `<sf-tag>`, `<sf-tag-group>`, `<sf-time>`, `<sf-toast>`, `<sf-tooltip>`, `<sf-view-flow>` |

表单不声明：`<sf-chat-composer>`, `<sf-chat-interlocutor>`, `<sf-chat-message>`, `<sf-chat-window>`, `<sf-editor>`, `<sf-mail-canvas>`, `<sf-mail-inspector>`, `<sf-mail-letters>`, `<sf-mail-library>`, `<sf-mail-structure>`.

## 组合组件的首屏渲染

组合组件的第一个画面不手动绘制——由 SIMAI Framework 构建。对于每种布局和每个示例：

- 每个角色的位置获取其部件的宿主部件，若部件数据在构建时已知，则使用其静态标记，否则使用其骨架部件，行数来自角色的设置；
- 结果以 `static/<布局>/<示例>.html` 提供，而 `static/sheets.json` 列出所有已启动和未启动部件的样式：部件视图用于骨架，其代码则无；
- 页面标题中打印 `<link rel="modulepreload">` 用于核心组件和立即启动的部件。在慢网络环境下，将有用屏幕的加载时间从 2.5 秒缩短至 1.5 秒。

`SF.Assembly` 在布置部件的同一步骤中，实时获取部件宿主的布局，并且每个部件捕获其标记。

## 三个阶段避免布局偏移

| 阶段 | 人能看到什么 |
|:---|:---|
| 发 HTML 和样式 | 整个组合组件的初始视图：第一帧；已向声明的端口发送请求 |
| 收到了代码 | 每个部件在其相同范围内捕获其标记 |
| 发数据 | 骨架在单帧内转换为内容 |

:::diagram {engine=mermaid title="加载分为三个阶段：显示初始视图、代码接管标记、显示数据"}
flowchart LR
    html["HTML 与样式：呈现整个组合组件的初始视图"] --> code["代码就绪：部件接管标记"]
    code --> data["数据就绪：内容替换骨架屏"]
:::

相位之间没有偏移。这保持了检查 24:

- 每个截图都会打印出自己的表格，核心部分在 `<head>`，组件代码被延迟；
- 组件的框架，而组合组件则为每个部件，在 1280×390 px 的宽度上分三个阶段测量：当表格到达时、当代码捕获到标记时以及当晚到数据到达时；封闭容器的测量视为开放容器。
- 测量从接收到第一帧的表格时开始；第一阶段——到编码前的最后一个帧，此时已加载页面所有字体；
- 公差 ±0.5 px；已知异常会记录其原因及偏移量。

已知例外——图标字体的子集，为字符串增加 1 px，并将页面传递的文本作为注解置于打印标记旁。

## 部件何时启动

组合组件中的角色可指定启动时刻：

```json
"roles": {
  "head":    {"part": "sf-record-head", "start": "now"},
  "history": {"part": "sf-record-history", "start": "visible"},
  "access":  {"part": "sf-field-group", "start": "opened"}
}
```

| `start` | 部件启动 |
|:---|:---|
| `now`（默认） | 与组合组件一起 |
| `visible` | 当它的边框首次出现在屏幕上时 |
| `opened` | 当打开其选项卡、面板、折叠区、窗口或面板时 |

## 代码和数据使用同一规则

:::diagram {engine=mermaid title="延迟启动的部件：启动前只显示骨架屏，启动时各加载一次代码和数据"}
stateDiagram-v2
    state "尚未启动：仅显示骨架屏，未加载代码和数据" as waiting
    state "启动中：正在加载代码和数据" as starting
    state "已启动" as started
    [*] --> waiting
    waiting --> starting: 已打开或进入可视区域
    starting --> started: 数据已到达
    started --> started: 关闭后重新打开
:::

在部件未启动时：

- 其代码未加载；
- 它不向宿主请求任何内容，仅未启动的部件读取的数据也不会被请求；
- 其角色规则不生效，其事件不累积；
- 它显示其第一个帧 `aria-busy="true"`。

同样，其角色被隐藏的部件 `if`：在条件为假时，部件未启动且其代码不加载；启动发生在首次为真时 `if`。加载器不会在容器关闭时加载智能组件内部代码：`[hidden]`，`[inert]`，关闭的 `<details>` 或 `<dialog>`：直至其被打开。

启动后：

- 已启动的部件保持启动状态：关闭并重新打开标签页——在该期间未发生变更的内容不会被重新加载；
- **被激活的部件在再次关闭的容器中延迟执行其关联的读取操作**，直到容器被打开。在容器关闭期间，它保持原有内容 `aria-busy="true"`，而打开时仅读取一次，使用当前值，无论发生多少变更。规则要求执行的操作读取不会被延迟。因此，切换到另一条记录的记录面板不会重新读取已关闭选项卡中的部分；
- 多个角色的通用代码由第一个角色提供，其余角色等待自身启动；
- 启动时刻确定的是组合组件，而不是部件；
- 打开延迟部件的元素永远不会被延迟：标签、分区标题和窗口按钮可立即通过键盘和屏幕阅读器访问。位于延迟面板上方的标签通过 Enter 或空格键打开，箭头键仅用于焦点转移。

任何元素都有基础值 `shown`（部件在打开的容器中可见）和 `started`（组合组件启动了它）；在元素上它们分别显示为 `data-sf-started` 和 `data-sf-start`。

保存部件帧的容器（面板通过`block-size: 0`折叠），通过`aria-expanded`或`hidden`报告其状态，运行时读取这些状态，而不是帧。

## 打开选项卡时加载部件

为了使部件 `opened` 在选项卡、区域或窗口中启动，组合组件会将其角色设置到容器面板内：选项卡面板 `sf-tabs`、区域面板 `sf-accordion`、内容面板 `sf-modal` 或面板 `<details>`。

```html
<sf-tabs>
  <div role="tabpanel"><x-role name="orders"></x-role></div>
  <div role="tabpanel" hidden><x-role name="clients"></x-role></div>
</sf-tabs>
```

- 容器显示面板，移除`hidden`，并关闭，设置`hidden`。部件-容器必须如此操作。
- 运行时启动角色 `opened`，当该角色与组合组件宿主之间不存在具有 `hidden` 的部件，也不存在关闭的 `<details>` 或关闭的 `<dialog>`。
- 没有编写规则、键和关联。容器直接启动，其选项卡是用于打开部件详情的。
- 从记录列表中取出的标签，为容器面板内的每条记录分配角色，参见 [容器面板内](/zh-hans/guide/smart-components/assemblies/#在容器面板中放置部件)。

## 记录中的一个分区

记录卡片显示一个分区。如果宿主支持 `group.load {record_id, group, reason}`（能力 `group-load`），第一个响应包含记录的标题、其版本、分区设备和一个分区的字段，每个后续分区在打开时请求其自身字段。不支持该能力的宿主同样可工作：适配器一次性请求整个记录（按版本），并从该响应中分发各分区。

`group.load` 在端口 `simai.property-view-port` 中，`sf-view-properties` 从集合 `view` 中通过它读取分节，而宿主无 `group-load` 时则通过 `record.load`。打开记录请求首分节的标题和下一个打开的分节；关闭的标签在未打开前不请求任何内容，返回已打开的标签也不请求任何内容。

每条记录只有一个版本，适用于所有部分：`group.load` 对应整个记录的版本，`group.save` 将其返回，宿主将其与之对比。详情参见 [变更与冲突](/zh-hans/guide/smart-components/data/#变更与冲突)。

## 其他可延迟加载的内容

- 部件伪装为 `if`，在封闭容器中或带有 `start` `opened` 或 `visible` 时不会加载代码。
- 字段编辑器 `sf-view-properties` 实现懒加载：直到记录打开时，其代码才会加载。
- 集合 `view` 中的组件也提供其初始视图。骨架 `sf-view-properties`：分区标签和字段组卡片。

## 适用场景

- 记录卡片：分区和选项卡；
- 可折叠面板和内容较重的标签页；
- 窗口和侧板：打开时的内容；
- 长页面和包含多个小部件的管理面板；
- 下表为首个屏幕的内容；
- 文档页面包含数十个示例。

## 另请参阅

- [标记和模板](/zh-hans/guide/smart-components/markup/)：静态标记及其捕获。
- [加载与通用环境](/zh-hans/guide/smart-components/runtime/)：加载顺序，样式之后的渲染，浏览器。
- [组合组件](/zh-hans/guide/smart-components/assemblies/)介绍角色与布局。
- [服务器数据](/zh-hans/guide/smart-components/data/)：端口和源。
- [检查](/zh-hans/guide/smart-components/quality/)：检查 24 和 33。
- [作者规则](/zh-hans/guide/smart-components/authors/)：何时重新拍摄截图，何时提升版本。
