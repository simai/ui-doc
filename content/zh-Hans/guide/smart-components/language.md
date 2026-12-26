---
title: "语言"
description: "在 lang/<语言>.json 中维护智能组件的文案，包括接口标签、组件消息、规则调用的消息和固定选项名称。了解语言优先级、运行时切换、译文回退与复数形式。"
---

# 语言

组件面向用户的文案保存在随组件分发的词典文件 `lang/<语言>.json` 中。清单只保存技术名称。本页介绍词典文件、按键查找的文案、固定选项列表的文案、语言选择的优先级，以及如何处理缺少译文和复数形式的情况。

## 词典文件

```json
{
  "title": "记录列表",
  "settings": {"collection": "栏目"},
  "values": {"selected": "已选择", "total": "记录数"},
  "events": {"open": {"label": "已打开记录", "carries": {"id": "记录标识符"}}},
  "actions": {"refresh": {"label": "刷新"}, "delete": {"label": "删除记录", "with": {"ids": "记录标识符列表"}}},
  "keys": {"chosen": "所选记录"},
  "roles": {
    "search": {"title": "搜索", "settings": {"label": "查找记录"}},
    "confirm": {"title": "确认", "words": {
      "delete": {"other": "删除 {n} 条记录？"}}},
    "toast": {"words": {"delete-failed": "删除失败"}}
  },
  "rules": {"r-open": "打开记录"},
  "runtime": {
    "decrement": "减小数值",
    "inherited": "已继承",
    "close": "关闭",
    "total": {"other": "{n} 条记录"}
  }
}
```

| 分区 | 文案用途 |
|:---|:---|
| `title` | 组件自身的名称。 |
| `settings`、`values`、`events`、`actions` | Studio、文档和日志中使用的接口成员标签。 |
| `keys` | 由 `logic` 负责写入的组合组件数据键的名称。 |
| `roles` | 角色名称及其文案：固定设置使用 `roles.<role>.settings.<setting>`，规则按键查找的消息使用 `roles.<role>.words.<code>`，固定列表使用 `roles.<role>.items.<value>` 和 `roles.<role>.columns.<key>`。 |
| `rules` | 按 `id` 查找的规则名称。 |
| `runtime` | 组件在页面上直接向用户显示的文案。 |

- 可在组件间传递的字段和参数使用共享词汇表中的术语。Studio 会选择术语相同的字段来填充参数，并将其标记为已匹配。
- 缺少标签会产生检查提示。
- 用户在 Studio 中输入的名称写入组合组件的词典。角色名称和固定设置的文案放在 `roles` 中，规则名称放在 `rules` 中。
- 组件自定义动词（`"own-verb": true`）的文案保存在 `events.<name>.label`，清单只记录技术名称。

## 组件专用词条

“减小数值”“已继承”“关闭”等界面文案定义在 `runtime` 分区，组件代码通过键名引用它们。

- 构建过程将这些文案注册到 `SF.language`。
- 设置可以用词条提供默认值，例如 `"default-from": "runtime.decrement"`。
- 设置也可以跟随页面语言，例如 `"from-page": "lang"`。面向用户显示的数字使用页面语言的格式，而表单提交的值保持原格式。

## 在规则中按键名查找文案

规则向部件传递消息键和数量，实际文案存放在组合组件的词典中，详见[规则传递键名而非界面文案](/zh-hans/guide/smart-components/rules/#规则传递键名而非界面文案)。

- 角色的 `words.<code>` 可以是一段文字，也可以是多种复数形式，使用 `{n}` 代表数量。类别由 `Intl.PluralRules` 决定，包括 `zero`、`one`、`two`、`few`、`many`、`other`。`other` 必须存在，除 `zero` 外每个形式都要包含 `{n}`。
- 当部件收到 `code` 和 `count`，它会从所属组合组件的词典读取 `roles.<role>.words.<code>`，并根据元素语言和数量选择形式。
- 消息键是 kebab-case 形式的标识符。遇到未知键时，部件先尝试宿主提供的 `message`，再使用自身的默认文案，并在日志中写入警告。
- 规则中的常量消息键（如 `{"value": "delete-failed"}`）必须在每份随附词典中都有对应文案，由第 12 项检查验证。从宿主读取的消息键由宿主负责提供，例如 `failed` 事件中的 `{"from": "reason"}`，或备选分支中的 `{"outcome": "reason"}`。组合组件为预期会遇到的原因提供译文。

在管理后台界面的测试环境中，规则向确认对话框传递了三个带复数形式的消息键，向页面通知传递了五个，另有一个用于弹出提示。

## 固定选项列表的文案

角色可以向部件提供固定列表，例如选择项、一组固定的选项卡、按钮组选项或表格列。规则比较和宿主保存的值写入清单，用户看到的文案写入词典。

```json
"roles": {
  "status": {"part": "sf-dropdown", "settings": {"options": [{"value": "open"}, {"value": "won"}, {"value": "lost"}]}, "bind": {"values.value": "status"}},
  "table":  {"part": "sf-view-table", "settings": {"columns": [{"key": "title"}, {"key": "amount"}]}, "bind": {"settings.items": "deals"}}
}
```

```json
"roles": {
  "status": {"title": "状态", "items": {"open": "进行中", "won": "已赢单", "lost": "已输单"}},
  "table":  {"title": "交易", "columns": {"title": "交易名称", "amount": "金额"}}
}
```

- 清单中的列表项只包含其值和技术字段。`items` 和 `options` 使用 `value`（若部件记录没有 `value`，则使用 `id`，例如 `sf-tabs`）；列使用 `key`。固定项中出现文案字段（`label`、`text`、`title`、`hint`、`placeholder`、`description`），或直接以界面文案字符串作为列表项，都无法通过第 12 项检查。
- 词典中的名称位于 `roles.<role>.items.<value>` 或 `roles.<role>.columns.<key>`。随附的每份词典都必须为角色固定列表中的每个条目提供文案。
- 部件接收的列表已包含元素语言的文案，文案字段按照记录结构使用 `label` 或 `text`。
- 与数据键绑定的列表属于动态数据。其文案由宿主随数据提供，无需存入词典。

## 语言选择的优先级

根据 2026-10-26 的决定，**页面局部区域声明的语言优先于整页选择的语言**。查找顺序如下：

1. 直接提供给元素的文案，包括属性或设置。
2. `<html>` 下距离元素最近的 `[lang]`。
3. 页面通过 `SF.language.use(<语言>)` 选定的语言。该调用也会设置 `<html lang>`。
4. `<html lang>`。
5. `en`。

地区变体可以归到对应的基础语言，例如 `ru-RU` → `ru`。框架在语言包索引中将 `zh-CN` 映射到 `zh-hans`。

```html
<html lang="zh-Hans">
  <body>
    <sf-input-quantity name="count"></sf-input-quantity>       <!-- 使用简体中文 -->
    <section lang="en">
      <sf-input-quantity name="count-en"></sf-input-quantity>  <!-- 即使调用 SF.language.use('zh-Hans')，
                                                                    此处也使用英语 -->
    </section>
  </body>
</html>
```

## 运行时切换语言

SIMAI Framework 通过一个观察器监听文档中 `lang` 属性的变化，并重新渲染受影响区域内的元素。组件要跟随所在区域的 `[lang]`，无需重新加载页面或调用 `SF.language.use`。

## 缺少译文时的处理

运行时会先查找英文文案，再查找组件源语言的文案，最后才显示键名。后两种情况会在日志中产生警告。键名始终是技术标识符，不能当作面向用户的正式文案。

## 复数形式

接受数量的 `runtime` 词条是一个由复数类别映射到文案的对象。组件使用元素语言的 `Intl.PluralRules` 选择类别。简体中文只需 `other`，上述词典在不同数量下的结果如下：

| 数量 | 类别 | 文案 |
|:---|:---|:---|
| 1 | `other` | 1 条记录 |
| 3 | `other` | 3 条记录 |
| 25 | `other` | 25 条记录 |
| 1.5 | `other` | 1.5 条记录 |

## 随组件分发词典

- 构建产物包含每个组件的 `lang/<语言>.json`。组件集从这些文件注册文案，任何词条都不能只存在于组件集内部。
- 每个随附语言都有相应的静态标记：`static/<模板>/<示例>.<语言>.html`。
- 构建过程会检查每份随附词典是否为完整接口和所有由 `logic` 负责写入的键提供标签，是否包含源语言的全部 `runtime` 词条，以及规则中所有常量消息键和固定列表各项的文案。

## 另请参阅

- [无障碍](/zh-hans/guide/smart-components/accessibility/)介绍屏幕阅读器播报的文案。
- [对话框与面板](/zh-hans/guide/smart-components/layers/)介绍通过 portal 渲染的浮层如何确定语言。
- [名称与共享词汇](/zh-hans/guide/smart-components/names/)介绍数据术语的共享词汇表。
