---
title: "描述列表"
description: "用“标签—值”对展示站点摘要、服务器信息、记录头部信息或任务参数。"
---

# 描述列表

:badge[sf-list-description]{variant=outline scheme=on-surface size=1/2} :badge[1.4.1]{variant=outline scheme=on-surface size=1/2}

以“标签—值”对显示信息，例如站点概览、服务器详情、记录页头、任务参数和许可证数据。值可以是链接、带复制按钮的等宽路径，也可以带有状态图标和说明行。列表只显示页面已有的数据，不负责加载或保存。

就地编辑字段值，参见[记录属性](/zh-hans/sets/view/properties/)。

## 示例

:::example {id="smart-components/list-description/overview" label="站点信息" preview=sandbox log_console=true log_open=false}
:::

## 标记

行内容通过打印服务器的 JSON-块，或属性 `items`：

```html
<sf-list-description label="站点信息">
  <script type="application/json" data-sf-settings>
    {"items": [
      {"label": "地址", "value": "posuda.ru", "href": "https://posuda.ru/"},
      {"label": "网站根目录", "value": "/var/www/posuda/public", "mono": true, "copy": true},
      {"label": "证书", "value": "生效至 12 十二月", "status": "success",
       "hint": "Let's Encrypt, 持续自身"}
    ]}
  </script>
</sf-list-description>
```

行字段：

| 字段 |  | 值 |
| :--- | :--- | :--- |
| `label` | 必须 | 标签；没有它的行不会显示。 |
| `value` |  | 值始终为文本，而非标记：数字按原样书写，列表用逗号分隔。 |
| `id` |  | 字符串名称；在链接事件中出现。 |
| `mono` |  | 等宽字体：路径，哈希，键。 |
| `copy` |  | 值之后的复制按钮。 |
| `href` |  | 值变为链接。 |
| `status` |  | `success`、`warning`、`error` 或 `info` 在值前显示状态图标。`neutral` 或空值表示无图标。 |
| `hint` |  | 值的说明行。 |

所有标签共用一列，列宽取最长标签的宽度，但不超过 `--sf-list-description-label-width`（40%）。值显示在相邻列并左对齐。如果列表上方没有标题，请使用元素的 `label` 为屏幕阅读器提供列表名称。没有行时不显示列表。

## 变体

### 布局

`layout` · 默认值：`auto` · [参考](#属性)

`columns` 固定为两列，`stacked` 将标签放在值上方。`auto` 默认使用两列，可用宽度不足 24rem 时（如手机或窄侧栏）将标签移至值上方。

:::example {id="smart-components/list-description/layout" label="布局" preview=sandbox}
:::

### 尺寸

`size` · 默认值：`1` · [参考](#属性)

`1/2` 用于侧栏，`1` 为常规，`2` 为大号。标签、值、说明和行高随尺寸变化。单行项目与同尺寸字段等高。

:::example {id="smart-components/list-description/sizes" label="1/2、1 和 2 三种尺寸" preview=sandbox}
:::

### 行间分隔线

`dividers` · 默认值：关闭 · [参考](#属性)

行间的细微分隔线——用于长列表或设置表单中的表格列表。

:::example {id="smart-components/list-description/dividers" label="有无分隔线的对比" preview=sandbox}
:::

### 长值

`overflow` · 默认值：`wrap` · [参考](#属性)

`wrap` 允许长值换行，路径和哈希也可以换行，不会撑宽页面。`truncate` 将值限制为一行并显示省略号。完整值可在悬浮提示中查看，点击或按 `Tab` 聚焦时也会原地展开，直至失去焦点。

:::example {id="smart-components/list-description/overflow" label="换行与省略号" preview=sandbox}
:::

## 状态

### 空值

`empty-text` · 默认值：«—» · [参考](#属性)

空值显示为 `empty-text`；它没有链接，也没有复制按钮。

:::example {id="smart-components/list-description/empty" label="空值示例" preview=sandbox}
:::

## 行为

### 链接与复制

点击链接值时先发出 `sf-list-description-navigate` 事件，详情为 `{id, href}`。使用路由器的页面可取消事件并自行导航；未取消时，浏览器按 `href` 导航。按住修饰键或点击鼠标中键时直接在其他位置打开链接，不发出请求事件。页首示例会取消事件并将其记录在日志中。

使用的[复制按钮](/zh-hans/smart/actions/copy-button/)比列表小一级，在值的第一行垂直居中，不增加行高。

```js
const facts = document.querySelector('sf-list-description');
facts.addEventListener('sf-list-description-navigate', (event) => {
  event.preventDefault();
  router.go(event.detail.href);
});
```

## 无障碍

- 内部采用描述列表 `dl`，标签是 `dt`，值是 `dd`。屏幕阅读器会读出值对数量，并关联标签和值。
- 一个 `label` 列表 —— 一组具有此名称的组件。
- 状态以词语形式表达，而图标仅以图像形式呈现。
- 复制按钮称为「复制：签名」。
- 列表本身不接收焦点。按 `Tab` 在链接、复制按钮和截断的值之间移动，按 `Enter` 打开链接或复制。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 值 | 行为 |
| :--- | :--- | :--- | :--- | :--- |
| `label` | 字符串 | 空 | — | 列表的屏幕阅读器名称，如果其上方没有标题来命名该列表。 |
| `size` | 字符串 | `1` | `1/2`, `1`, `2` | 列表尺寸决定标签、值、说明和行高。`1/2` 适用于侧栏。 |
| `layout` | 字符串 | `auto` | `auto`, `columns`, `stacked`, `grid` | `columns` 将标签排在同一列，列宽取最长标签的宽度，上限为 `--sf-list-description-label-width`，值显示在旁边。`stacked` 将每个标签放在对应值上方。`auto` 默认分列，在宽度不超过 20rem 的栏（如 20rem 的侧栏）以及手机（窄于 `md`）上改为上下排列；侧栏宽度从 24rem 起并排（C180 (3)）。`grid` 在记录标题下显示摘要：标签位于值上方，每列 11rem，按可用空间排布，最多 `columns` 列。值限制为一行，溢出时显示省略号，完整文本位于 `title`。 |
| `columns` | 字符串 | `4` | `1`, `2`, `3`, `4` | 在 `layout="grid"` — 最多的列数（每列 11rem 的宽度）。 |
| `dividers` | 是/否 | 否 | — | 行间的微妙界限。 |
| `overflow` | 字符串 | `wrap` | `wrap`, `truncate` | 值超过列宽时，`wrap` 允许在任意位置换行，包括路径和哈希。`truncate` 限制为一行并在末尾显示省略号。悬停时通过提示显示完整值，聚焦期间也可查看全部内容。 |
| `empty-text` | 字符串 | — | — | 条目缺少值且未设置自己的 `empty` 文本时显示的内容。默认显示“未设置”（Not set）。 |
| `heading-level` | 整数 | `3` | 2 至 6 | 页面结构中各部分的标题级别。 |
| `items` | 列表 | `[]` | — | 按显示顺序排列各项详情（每项为 `{label, value, id?, hint?, mono?, numeric?, copy?, href?, status?, badge?, help?, empty?, action?, slot?}`），也可用 `{type: "section", label, id?, action?}` 开始一个新区段。通过属性传入，或由服务器输出 JSON 数据块。`value` 可以是文本（数字原样显示，使用等宽数字），也可以通过属性传入 DOM 节点或 lit 渲染函数（字段模板的“显示”部分）。节点或渲染结果显示在值单元格中，复制时取其文本。`slot` 指定元素上的具名插槽，用应用提供的内容显示值；`value` 仍用于复制以及值被截断时的提示。自定义内容不使用 `href` 链接，插槽为空时回退为文本。值既无文本也无图标时，显示该项的 `empty` 或 `empty-text`，此时没有链接、复制按钮或状态。`mono` 用等宽字体显示路径、哈希或密钥等值；`numeric` 使用等宽数字显示金额等数值；`copy` 添加始终可见的复制按钮；`href` 将值变为链接；`status` 在值之前添加状态图标（`success`、`warning`、`error`、`info`；`neutral` 和 `none` 不显示图标；`none` 带图标时，图标是唯一的标记）。`badge` 在值所在行显示 `sf-badge`（`{text, status \| scheme, icon?}`）；`hint` 显示在值下方；`help` 在标签之后添加帮助标记（`sf-help-mark`）；`action` 在值之后添加一个链接按钮，值为空时也可显示“设置”（`{label, event?, href?}`；点击时请求 `apply`，提供 `href` 时则请求 `navigate`）。区段名称用作 `heading-level` 级标题，操作位于标题行末尾。分区记录的所有标签共用一列。缺少标签的项会被跳过。 |

#### 所有组件的通用属性

| 属性 | 类型 | 默认值 | 值 | 行为 |
| :--- | :--- | :--- | :--- | :--- |
| `template` | 字符串 | `default` | — | 渲染模板名称，内置模板为 `default`。 |
| `root-class` | 字符串 | 空 | — | 为渲染出的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染出的元素添加自定义样式，例如 `max-width: 20rem`。 |

每个属性都对应同名的 camelCase 元素属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的元素属性名为 `templateName`。

### 方法

没有公开方法。

### 事件

事件由元素自身发出并冒泡，事件名中的动词来自[通用词汇表](/zh-hans/guide/smart-components/names/)。基类的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
| :--- | :--- | :--- |
| `sf-list-description-navigate` | `{ id: string, href: string }` | 用户点击链接值或带 `href` 的操作链接时，发送含 `{id, href}` 的请求事件。页面可取消事件并通过路由器自行导航；否则浏览器按 `href` 导航。按住修饰键或点击中键时直接在其他位置打开链接。 |
| `sf-list-description-apply` | `{ action: string, scope: string, ids: array, id: string, kind: string }` | 用户点击不带 `href` 的条目或区段操作按钮时发送。`action` 是操作事件名称（未命名时为 `edit`），`ids` 和 `id` 标识条目或区段，`kind` 为 `item` 或 `section`。页面执行操作（如打开表单或对话框），然后重新设置列表数据。 |

### 组件信息

|  |  |
| :--- | :--- |
| 标签 | `<sf-list-description>`，契约 `smart.list-description`，版本 `1.4.1` |
| 发行版本 | Framework 版本 `ui-da57c86bfa12` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：已编写文档并通过专门的场景检查，尚未在产品中验证，后续版本可能变更。 |
| 代码加载前 | 没有占位元素。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 屏幕阅读器将其识别为组，建议提供标签或 `aria-label`。按 Tab 按阅读顺序依次聚焦各区段操作、帮助标记、值链接、复制按钮和条目操作。设置 `overflow="truncate"` 后，截断的值也能获得焦点。按 Enter 打开链接、复制或执行操作。 |
| 源文件 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/list-description` |
| 类名规则 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-list-description` |

## 另请参阅

- [列表](/zh-hans/smart/content/list/) — 与之交互的条目：选择、操作、重命名。
- [需要关注](/zh-hans/smart/feedback/list-attention/) — 需要人工处理的问题。
- 实用示例：[记录卡片](/zh-hans/recipes/edit/record-card/)、[结算](/zh-hans/recipes/edit/checkout/)
