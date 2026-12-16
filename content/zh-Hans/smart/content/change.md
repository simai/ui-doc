---
title: "变更记录"
description: "在句子或字段列表中以“已配齐 → 已交付配送”描述变更；较长的内容可点击展开，分为两块查看。"
---

# 变更记录

:badge[sf-change]{variant=outline scheme=on-surface size=1/2} :badge[1.2.5]{variant=outline scheme=on-surface size=1/2}

变更记录展示字段更新前后的值，例如“已配齐 → 已交付配送”。旧值颜色较浅，新值使用正文色和半粗体。不加徽标或删除线，避免行内出现多余框线，或让读者误以为旧值有误或已删除。空值显示为“空”。可用于时间线事件、日志的“变更”列、通知和版本历史。

## 示例

:::example {id="smart-components/change/overview" label="句中展示与列表展示" preview=sandbox}
:::

## 标记

单个字段的旧值和新值分别放在 `before` 和 `after` 中，字段名称放在 `label` 中：

```html
<p>安娜·科托娃更改了状态
  <sf-change label="状态标记" before="已组装" after="已交付"></sf-change></p>
```

一次更新涉及多个字段时，将 `{label, before, after}` 对象列表传给 `changes`。通过特性传入时使用 JSON，通过脚本传入时设置属性。数字显示为文本，`null` 和空字符串显示为“空”。

```html
<sf-change layout="list"
  changes='[{"label":"重量","before":"4,2 千克","after":"4,6 千克"},
            {"label":"折叠面板","before":"莫斯科-北","after":"莫斯科-南区"}]'></sf-change>
```

没有可显示的变化时，元素不渲染内容，并获得 `data-empty` 特性。

## 变体

### 行内显示

`layout` · 默认值：`inline` · [参考](#属性)

`inline` 把旧值和新值放在句中。箭头与新值的第一个词保持在一起，避免孤立在行末。短值（如“4.6 千克”、电话号码或姓名）整体显示，较长的值像正文一样换行，不会越界。只有设置 `show-label` 才显示字段名称（如“负责人：……”），适用于表格单元格和通知。句中已点明字段时可省略。

:::example {id="smart-components/change/inline" label="句中展示与附字段名展示" preview=sandbox}
:::

### 列表显示

`layout` · 默认值：`inline` · [参考](#属性)

`list` 显示同一次更新中的多个字段。字段名占一列，列宽取最长名称的宽度，旁边并列显示新旧值。可用宽度不足 24rem 时，字段名位于对应值对上方。

:::example {id="smart-components/change/list" label="一次更新中的四个字段" preview=sandbox}
:::

### 长文本

`reveal` · 默认值：`auto` · [参考](#属性)

值超过 80 个字符时，不插入句子中。点击“显示更改”可在原处展开“更改前”和“更改后”两个区块，点击“隐藏更改”将其收起。`reveal="none"` 始终在行内显示值对。

:::example {id="smart-components/change/long" label="展开详情与行内值对" preview=sandbox}
:::

## 使用场景

### 确认变更

[确认更改](/zh-hans/smart/actions/confirm-change/) 也使用此组件显示更改前后的值，因此待确认的更改与时间线中已完成的更改具有一致的外观。

:::example {id="smart-components/change-confirm/overview" label="等待回复的变更" preview=sandbox}
:::

## 无障碍

- 箭头是装饰图形（`aria-hidden`）。两个值之间有一个视觉隐藏的连接词，屏幕阅读器会读出“已打包，变更为已交付配送”。
- 列表采用描述列表（`dl`）：字段名是术语，值对是其描述。
- 展开按钮通过 `aria-expanded` 指示区块是否展开，并通过 `aria-controls` 标识相应区块。两个区块分别标为“更改前”和“更改后”。
- 空值读作“空”。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 值 | 行为 |
| :--- | :--- | :--- | :--- | :--- |
| `before` | 字符串 | 空 | — | 更改前的文本值。空值读作“空”。仅支持 HTML 特性（C279），因为 `element.before` 是浏览器原生的 `ChildNode` 方法。脚本和服务器的 `data-sf-settings` 数据块须传入统一的 `changes` 列表（单个更改也使用单项列表）；数据块会跳过 `before` 并在控制台发出警告。 |
| `after` | 字符串 | 空 | — | 更改后的文本值。空值读作“空”。仅支持 HTML 特性（C279），因为 `element.after` 是浏览器原生的 `ChildNode` 方法。脚本和服务器的 `data-sf-settings` 数据块须传入统一的 `changes` 列表（单个更改也使用单项列表）；数据块会跳过 `after` 并在控制台发出警告。 |
| `label` | 字符串 | 空 | — | 字段名称（例如“状态”）。仅当设置 `show-label` 时才显示在值对前。在 `layout="list"` 中，每项更改的名称都是描述列表的术语。 |
| `show-label` | 是/否 | 否 | — | 在值对前显示“状态：”，适用于表格单元格或通知。如果句子中已经写明字段名，就无需启用。 |
| `layout` | 字符串 | `inline` | `inline`, `list` | `inline` 在句内显示“已打包 → 已交付配送”，箭头与新值保持在同一行。`list` 显示描述列表，左侧为名称，右侧为值对；宽度小于 24rem 时名称显示在值对上方。 |
| `reveal` | 字符串 | `auto` | `auto`, `none` | `auto` 在 `layout="inline"` 下折叠超过 80 个字符的值，点击“显示更改”可就地展开“更改前”和“更改后”两个区块。`none` 始终在行内显示值对。 |
| `changes` | 列表 | `[]` | — | 一次更新中的更改列表，每项格式为 `{label, before, after}`。在 `layout="list"` 中，可通过属性、服务器输出的 JSON 数据块或含 JSON 的 `changes` 特性传入。数字显示为文本；`null` 和空字符串显示为“空”。在 `layout="inline"` 下，如果没有指定 `before` 和 `after`，则使用首项更改的值对。 |

#### 所有组件的通用属性

| 属性 | 类型 | 默认值 | 值 | 行为 |
| :--- | :--- | :--- | :--- | :--- |
| `template` | 字符串 | `default` | — | 渲染模板名称，内置模板为 `default`。 |
| `root-class` | 字符串 | 空 | — | 为渲染出的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染出的元素添加自定义样式，例如 `max-width: 20rem`。 |

各 HTML 特性都有对应的同名驼峰式元素属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的属性名为 `templateName`。`before` 和 `after` 只能通过 HTML 特性传入；在脚本中应设置 `changes` 属性。

### 方法

没有公开方法。

### 事件

没有组件专属事件。基类的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

### 组件信息

|  |  |
| :--- | :--- |
| 标签 | `<sf-change>`，契约 `smart.change`，版本 `1.2.5` |
| 发行版本 | Framework 版本 `ui-22467e65a6a9` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：已编写文档并通过专门的场景检查，尚未在产品中验证，后续版本可能变更。 |
| 代码加载前 | 没有占位元素。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 组件没有专用的屏幕阅读器角色；建议提供标签或 `aria-label`。长值折叠时，按 `Tab` 可聚焦“显示更改”按钮；按 `Enter` 或 `空格` 展开或收起值。 |
| 源文件 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/change` |
| 类名规则 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-change` |

## 另请参阅

- [时间](/zh-hans/smart/content/time/) — 当变更被完成时。
- [时间线](/zh-hans/smart/content/list-timeline/) — 在时间线上显示带有更改的事件。
- [确认更改](/zh-hans/smart/actions/confirm-change/) — 显示仍需确认的更改。
