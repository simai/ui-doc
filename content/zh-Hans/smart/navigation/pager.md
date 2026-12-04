---
title: "前后翻页"
description: "导向相邻的内容页或步骤，适用于文档下方的导航卡片、记录底部的导航行、向导、课程以及记录计数器。"
---

# 前后翻页

:badge[sf-pager]{variant=outline scheme=on-surface size=1/2} :badge[1.4.7]{variant=outline scheme=on-surface size=1/2}

前后翻页按内容顺序导航，例如前往上一篇或下一篇文档、博客文章、商品，或在后台详情页打开下一条记录。按编号浏览列表（1、2、3……）时使用[分页](/zh-hans/smart/navigation/pagination/)，顺序流程使用[步骤条](/zh-hans/smart/navigation/steps/)，单页内的各节使用[目录](/zh-hans/smart/navigation/contents/)。

## 示例

:::example {id="smart-components/pager/overview" label="页底的两张卡片" preview=sandbox log="sf-pager-navigate sf-pager-change" log_console=true log_open=false}
:::

本页示例中的卡片链接到文档页面。为了让用户留在示例中，示例会取消跳转，并在日志中显示 `sf-pager-navigate` 请求。

## HTML 标记

组件接受以下两种输入形式之一：

- **前后两个目标**：`prev-href`、`prev-title`、`next-href`、`next-title`（`cards` 和 `row` 视图）。服务器将它们输出为普通链接，脚本未运行时也可使用。
- **列表和当前位置**：`items` 提供 `{id, title, href?}` 列表，`current` 提供从 0 开始的位置（用于 `counter` 视图；未设置前后目标属性时，`cards` 和 `row` 也从列表取值）。

```html
<sf-pager prev-href="/docs/install/" prev-title="接入"
  next-href="/docs/fields/" next-title="输入字段"></sf-pager>

<sf-pager appearance="counter" current="2" total="240" list-href="/orders/?page=1" keys>
  <script type="application/json" data-sf-settings>
    {"items": [{"id": "1040", "title": "申请 № 1040"}, {"id": "1041", "title": "申请 № 1041"},
               {"id": "1042", "title": "申请 № 1042"}, {"id": "1043", "title": "申请 № 1043"}]}
  </script>
</sf-pager>
```

HTML 属性不能直接承载列表，可使用元素属性或在元素内插入 JSON 数据块来传入 `items`（见第二个标签）。

此组件负责绘制链接、按钮和位置说明，处理键盘操作，并在每次跳转前请求许可。页面负责加载下一页记录和打开目标记录。

## 变体

`appearance` 选择视图。“上一页”、“下一页”和位置说明采用页面的语言。

### 卡片

`appearance` · 默认值 `cards` · [参考](#属性)

`appearance="cards"`（默认）在文档页底部显示“‹ 上一页 / 标题”和“下一页 › / 标题”两张卡片。没有目标的一侧仍占位，因此第一页的“下一页”卡片仍在第二列。

:::example {id="smart-components/pager/first-page" label="卡片"}
:::

### 行

`appearance` · 默认值 `cards` · [参考](#属性)

`appearance="row"` 在博客文章、新闻或商品下方用一行显示前后两个标题，各占一端，最多两行。手机上改为上下排列。方向说明仅供屏幕阅读器朗读。

:::example {id="smart-components/pager/row" label="行"}
:::

### 计数器

`appearance`、`total`、`has-next`、`list-href`、`keys` · [参考](#属性)

`appearance="counter"` 在记录卡片中显示“‹ 3 / 240 ›”。从列表打开一条申请后，即可依次浏览相邻记录，无需返回列表。

- **按整个列表计数。** `total` 是所有记录的数量，`current` 是当前记录在整个列表中的位置。`items` 仅包含已加载的记录。到达已加载范围的末尾后，组件仍会请求前进：`sf-pager-navigate` 携带下一条记录的 `index`，`id` 为空。页面应加载下一页列表并追加到 `items`。
- **总数未知。** 省略 `total` 时，位置显示为“第 3 条，总数未知”。只要 `has-next` 表明还有记录，“下一条”就保持可用。
- **快捷键。** 启用 `keys` 后，页面上的 `←` 和 `→` 可浏览相邻项。焦点不在输入字段时，也可使用 `[` 和 `]`。
- **返回列表。** `list-href` 是打开当前记录的列表地址，包含当时的筛选条件和页码。方向按钮前会显示低强调的“返回列表”图标链接。

本例共有 240 条申请，最初加载第一页的 20 条。浏览到第 1060 号申请时，示例会加载第二页。

:::example {id="smart-components/pager/counter" label="计数器" log="sf-pager-navigate sf-pager-change" log_open=false}
:::

### 尺寸

`size` · 默认值 `1` · [参考](#属性)

`size` 是尺寸档位：`1`（默认）或 `1/2`。该档位同时决定按钮尺寸，以及卡片的字号、图片尺寸和内边距。

:::example {id="smart-components/pager/sizes" label="两个尺寸等级"}
:::

## 行为

### 选择卡片或分页器

相邻页面导航用于打开下一篇文章或相邻记录。若要按页码浏览一个长列表并选择每页数量，请使用[分页器](/zh-hans/smart/navigation/pagination/)；若要显示流程的阶段，请使用[步骤](/zh-hans/smart/navigation/steps/)。图片计数与圆点导航见[图库](/zh-hans/smart/content/gallery/)和[轮播](/zh-hans/smart/content/slider/)。

### 控制是否允许跳转

用户发起跳转时，包括点击链接，组件会先发送可取消的 `sf-pager-navigate` 请求，携带 `{direction, index, id, href}`。`direction` 可为 `prev`、`next` 或 `go-to`；`index` 是目标在列表中的位置，若目标来自 `prev-href` 或 `next-href` 则为 `null`。用 `preventDefault()` 可保留当前记录，例如有未保存的修改时；也可由页面接管跳转。

:::example {id="smart-components/pager/validation" label="跳转许可"}
:::

```js
pager.addEventListener('sf-pager-navigate', (event) => {
  if (form.dataset.dirty === 'true') event.preventDefault();
});
```

在 `counter` 视图中，带 `href` 的项目会在请求获准后打开。

### 跳转后的事件

用户在 `items` 中切换时，`sf-pager-change` 报告 `{previous, current, complete, item}`。通过链接跳转由浏览器处理，不触发 `sf-pager-change`。调用方法或从外部赋值也不会触发此事件。

### 动作

`prev()`、`next()` 和 `goTo({index})` 与点击一样，先发出可取消的请求，但不发送 `sf-pager-change` 事件。每项均返回 `applied` 或 `refused`；遇到首末边界、目标为当前项或请求被取消时会被拒绝。

### 标签

`label` 是导航地标的名称，默认为“相邻页面”。`prev-label` 和 `next-label` 用于替换“上一页”和“下一页”的文字。

### 外观

相邻导航仅使用主题中的语义角色：链接使用 `--sf-primary`，备注使用 `--sf-on-surface-variant`，卡片的表面为 `--sf-surface-card`，边框为 `--sf-outline-variant`（悬停时为 `--sf-primary-outline`）。

| 变量 | 默认值 | 什么改变了 |
| :--- | :--- | :--- |
| `--sf-pager-gap` | `var(--sf-ui-1--text-space-x)` | 各部分间距 |
| `--sf-pager-card-background-color` | `var(--sf-surface-card)` | 卡片背景 |
| `--sf-pager-card-border-color` | `var(--sf-outline-variant)` | 卡片边框 |
| `--sf-pager-card-radius` | `var(--sf-radius--ui)` | 卡片圆角 |
| `--sf-pager-link-color` | `var(--sf-primary)` | 卡片和横向布局中的标题 |
| `--sf-pager-meta-color` | `var(--sf-on-surface-variant)` | 方向文字和位置说明 |

### 首次渲染

卡片和横向布局由字符串配置生成链接，因此快照与服务端输出的标记相同，脚本到达前即可使用并预留空间。计数器根据配置预留空间；位置说明保持单行，溢出时以省略号截断。

## 无障碍

- 元素渲染带 `label` 所指定名称的 `<nav>`。
- 链接带有 `rel="prev"` 和 `rel="next"`，其无障碍名称包含方向和标题。
- 计数器的位置说明是礼貌型实时区域；跳转后屏幕阅读器会读出新位置。
- 计数器的图标按钮分别名为“上一条记录”和“下一条记录”，图标链接名为“返回列表”。
- 如果跳转后按钮因到达边界而被禁用，焦点会移到另一按钮，避免丢失。
- `keys` 不截获输入字段内的方向键，也不处理其他组件已经使用的按键。在从右向左的页面中，左右方向键反转。
- 启用 `prefers-reduced-motion` 时不播放切换动画。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 值 | 作用 |
| :--- | :--- | :--- | :--- | :--- |
| `appearance` | 字符串 | `cards` | `cards`, `row`, `steps`, `course`, `counter` | 相邻内容的显示方式。cards 在文档页底部显示“上一页 / 标题”和“下一页 / 标题”两张卡片。row 显示上一篇和下一篇的标题，每个最多两行，手机上纵向排列。counter 在记录卡片中显示“‹ 3 / 240 ›”，按整个列表（含分页）计算位置，支持 total、has-next、键盘操作和返回列表的路径 list-href。截至 2027-01-01 仍支持旧值：steps 显示向导的“上一步”、“第 2 步，共 5 步”和“下一步”（向导见 sf-wizard），course 显示课程各节的圆点和下一节。图片的计数与圆点由 sf-gallery 和 sf-slider 提供。 |
| `size` | 字符串 | `1` | `1/2`, `1` | 尺寸档位，决定卡片中的按钮、文字、图片大小和内边距。 |
| `prev-href` | 字符串 | 空 | — | 上一页的地址（`cards`、`row`）。同时提供标题后，服务器可将该侧输出为普通链接，无需脚本即可使用。 |
| `prev-title` | 字符串 | 空 | — | 上一页的标题（`cards`、`row`）。未指定 `prev-href` 和 `prev-title` 时，尝试从 `items` 获取这一侧；若无对应项则保留空位。 |
| `next-href` | 字符串 | 空 | — | 下一页的地址（`cards`、`row`）。 |
| `next-title` | 字符串 | 空 | — | 下一页的标题（`cards`、`row`）。 |
| `total` | 整数 | `0` | 从 0 | counter 视图中跨所有页的记录总数（如“3 / 240”）。current 是当前记录在整个列表中的索引，从 0 开始。超出 items 已加载范围时仍会请求跳转，navigate 携带目标索引，以便应用加载相应的列表页。设为 0 时，按 items 的长度计算；若启用 has-next，则表示总数未知。 |
| `has-next` | 是/否 | 否 | — | counter 未设置 total 时，由应用说明是否还有下一条记录。位置显示为“第 3 条，总数未知”，有后续记录时启用“下一条”。 |
| `list-href` | 字符串 | 空 | — | counter 视图中打开当前记录的列表地址。筛选条件和页码由应用保存。设置后，方向按钮前显示低强调的“返回列表”图标链接。 |
| `label` | 字符串 | — | — | 导航地标名称，默认取页面语言中的“相邻页面”，英文为“Adjacent pages”。 |
| `prev-label` | 字符串 | — | — | 前一项的方向文字和返回按钮标签。默认使用页面本地化文本，英文为“Back”。 |
| `next-label` | 字符串 | — | — | 后一项的方向文字和前进按钮标签。默认使用页面本地化文本，英文为“Next”。 |
| `done-label` | 字符串 | — | — | 最后一步和最后一课的按钮标签，默认使用本地化的“完成”，英文为“Done”。 |
| `keys` | 是/否 | 否 | — | 在记录计数视图中，ArrowLeft 和 ArrowRight 用于浏览上一项和下一项，从右向左排版时方向反转。还支持 [ 和 ]。焦点在输入字段中或其他组件已处理按键时均不触发。 |
| `current` | 整数 | `0` | 从 0 | 当前项目在 `items` 中的位置，从 0 开始。 |
| `complete` | 是/否 | 否 | — | 浏览已完成：已完成最后一步或学完课程（`steps`、`course`）。 |
| `items` | 列表 | `[]` | — | 按顺序列出页面、步骤、课程或记录，每项为 `{id, title, href?, meta?}`；`current` 是列表中的位置。通过元素属性或服务器输出的 JSON 数据块提供。`meta` 是课程备注，例如“6 分钟”。 |

#### 所有组件的通用属性

| 属性 | 类型 | 默认值 | 值 | 作用 |
| :--- | :--- | :--- | :--- | :--- |
| `template` | 字符串 | `default` | — | 渲染模板的名称。`default` 为内置模板。 |
| `root-class` | 字符串 | 空 | — | 为渲染后的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染后的元素设置自定义样式，例如 `max-width: 20rem`。 |

每个 HTML 属性都有对应的驼峰式元素属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的元素属性名为 `templateName`。

### 方法

| 方法 | 返回值 | 作用 |
| :--- | :--- | :--- |
| `prev()` | 对象 | 移到上一项。先发出 `sf-pager-navigate` 请求，页面取消时返回拒绝。在第一项调用时也会被拒绝。与外部赋值一样，此操作不会发送变更事件。 |
| `next()` | 对象 | 移到下一项；在最后一步或最后一课调用时结束浏览（`direction` `finish`，`complete`为true）。先发出 `sf-pager-navigate` 请求，不发送变更事件。无后续项或页面取消请求时返回拒绝。 |
| `goTo(args: object)` | 对象 | 发出相同请求后跳转到索引 `index` 指定的项目（限制在 `items` 内），不发送变更事件。目标为当前项或页面取消请求时返回拒绝。 |

### 事件

事件在元素本身触发并冒泡，名称中的动词来自[通用词汇表](/zh-hans/guide/smart-components/names/)。基类的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
| :--- | :--- | :--- |
| `sf-pager-navigate` | `{ direction: "prev" \| "next" \| "finish" \| "restart" \| "go-to", index: number\|null, id: string\|null, href: string\|null }` | 用户请求跳转到其他页面、步骤或记录。若当前步骤尚未通过验证，页面可取消请求以留在原处；也可在取消后自行处理跳转。`index` 是目标在 `items` 中的位置（对于 `finish`，则为当前位置）；目标来自 `prev-href`/`next-href` 时为 `null`。如果是链接，请求通过后由浏览器执行跳转。 |
| `sf-pager-change` | `{ previous: number, current: number, complete: boolean, item: object\|null }` | 用户通过 `items` 跳转（点击、按键或选择 `items` 中的一侧）后，报告原位置、新位置、是否已完成浏览及当前项。调用方法和外部赋值均不触发。 |

### 组件信息

| | |
| :--- | :--- |
| 标签 | `<sf-pager>`，契约 `smart.pager`，版本 `1.4.7` |
| 发行版本 | Framework 发行版本 `ui-da57c86bfa12` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：未来版本可能调整。已提供文档并通过专用场景测试，尚未在实际产品中验证。 |
| 脚本加载前 | 在加载代码时，智能组件位置显示为“块”模板（服务器输出 `data-sf-skeleton="block"`）。详情请参见 [代码加载前的盒装结构](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 屏幕阅读器将其读作导航，组件自动提供名称。`Tab` 顺序访问链接和按钮，`Enter` 或 `空格` 激活按钮，`Enter` 打开链接。设置 `keys` 后，按 `←` 或 `→` 可切换到相邻记录。 |
| 源码 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/pager` |
| CSS 类规则 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-pager` |

## 另请参阅

- [分页器](/zh-hans/smart/navigation/pagination/)用于按页码浏览列表。
- [步骤](/zh-hans/smart/navigation/steps/)用于显示流程阶段，不带导航按钮。
- [目录](/zh-hans/smart/navigation/contents/)用于导航同一页面中的各分区。
