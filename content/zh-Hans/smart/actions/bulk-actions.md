---
title: "批量操作"
description: "在列表中选中项目后显示操作栏，包含选中数量、批量操作、“选择全部 N 项”、危险操作确认及执行结果。"
---

# 批量操作

:badge[sf-bulk-actions]{variant=outline scheme=on-surface size=1/2} :badge[1.4.1]{variant=outline scheme=on-surface size=1/2}

当列表有选中项时，批量操作栏显示“已选择 N 项”、最多三个操作按钮以及“清除选择”叉号。其余操作收进“⋯”菜单。同一个操作栏可用于表格、卡片、图库、树和普通列表。列表管理选中项并执行操作，操作栏负责显示选择状态、在危险操作前请求确认，并报告结果。

## 示例

勾选几个订单并选择操作。归档后可在通知中撤销；在“⋯”菜单中点击“删除”会先请求确认。代码见 JavaScript 标签页。

:::example {id="smart-components/bulk-actions/overview" label="选择订单并执行操作" preview=sandbox log="sf-bulk-actions-action sf-bulk-actions-undo sf-bulk-actions-clear" log_console=true log_open=false}
:::

## 标记

列表在其后添加一条条带，并在其中填写所选数量：

```html
<sf-bulk-actions count="2" page-count="12" total="240"></sf-bulk-actions>
```

- `count` 表示当前选中数量，为 `0` 时隐藏操作栏。列表在每次选择变化时更新该值。
- `page-count` 表示当前页的记录数，`total` 表示符合筛选条件的总数。选中整页且还有其他符合条件的记录时，操作栏会提供“选择全部 240 项”。
- `count-text` 可自定义计数文案，例如用“已选择 3 项（含子项共 48 项）”替换“已选择 N 项”。
- `actions` 指定可执行的操作。通过脚本设置元素属性，或使用 `<script type="application/json" data-sf-settings>` 配置块：

```js
bar.actions = [
  {id: 'publish', text: '发布', icon: 'public', 'done-text': '已发布'},
  {id: 'archive', text: '归档', icon: 'archive', undo: true},
  {id: 'delete', text: '删除', icon: 'delete', status: 'danger'},
];
```

| 操作区域 | 含义 |
|:---|:---|
| `id`, `text`, `icon` | 操作的事件标识、标签和图标。在手机上，操作以图标显示；没有图标的操作收进“⋯”菜单。 |
| `status: 'danger'` | 危险操作始终以红色显示在“⋯”菜单末尾，并先询问“删除这 2 项？”，提示“删除后无法恢复”。 |
| `confirm` | 操作前的确认问题。`true` 使用操作栏的默认文案。传入对象可自定义 `question`、`accept-text` 和 `consequence`。设置为 `false` 可跳过危险操作的确认步骤。 |
| `undo: true` | 可撤销的操作立即执行，之后在通知中显示“撤销”。 |
| `done-text` | 最终结果：“已删除：5”；没有它则为“完成：5”。 |
| `long` | `true` 表示在后台执行；`false` 表示始终在操作栏中显示进度，与记录数无关。 |
| `min`, `max`, `reason` | 仅当选中数量满足此条件时，操作才可用。工具提示会解释不可用的原因。 |
| `disabled` | 该操作不可用；焦点将被停止。 |
| `priority` | 决定哪些操作直接显示为按钮。数值越小越靠前，`pin` 始终排在最前。危险操作仍会收进“⋯”。 |

## 选项

### 位置

`place` · 默认值 `dock` · [属性参考](#属性)

| 值 | 适用场景 |
|:---|:---|
| `dock` | 位于列表下方并占满列表宽度。滚动时操作栏固定在视口底部。 |
| `top` | 在主容器内，占用列表上方工具栏的位置。 |
| `float` | 浮在窗口下边缘中央，适用于没有独立底栏的图库和卡片布局。 |
| `inline` | 流中的普通字符串。 |

由列表放置组件。`dock` 和 `inline` 放在列表之后，`top` 放在列表之前。

:::example {id="smart-components/bulk-actions/place" label="在列表上方、列表下方以及行内"}
:::

### 尺寸

`size` · 默认值 `1` · [属性参考](#属性)

`size` 指定按钮和计数文字的尺寸档位，可取 `1/2`、`1` 或 `2`。省略时继承最近的已设置尺寸的祖先，通常是列表。操作栏总高度等于该档按钮的高度加上、下各 4 px 内边距。

:::example {id="smart-components/bulk-actions/sizes" label="三档尺寸"}
:::

## 状态

### 全部按筛选过滤

`all-selected` · [属性参考](#属性)

选中整页（`count` 等于 `page-count`）且 `total` 更大时，操作栏会提供“选择全部 240 项”。手机上如果一行放不下，此选项会出现在“⋯”菜单中。点击后显示“已选择全部 240 项”，设置 `all-selected`，下一次操作事件携带 `scope: 'all'`。点击“仅限本页（12）”会恢复为当前页的选择；其他选择变化也会退出全选。涉及超过 100 条记录的操作会在后台运行：操作栏会短暂提示“正在后台运行”，完成后通过通知显示结果。

:::example {id="smart-components/bulk-actions/all" label="选择全部 240 项" log="sf-bulk-actions-select-all sf-bulk-actions-select-page sf-bulk-actions-action" log_console=true log_open=false}
:::

### 进度与结果

`progress()`, `result()` · [方法参考](#方法)

短时间操作的进度直接显示在操作栏中。`progress({done, total})` 会显示“正在执行：4/12”，并暂时禁用操作按钮。`result({id, ok, failed})` 报告结果。如果全部成功，计数位置会显示“已删除 5 项”，持续四秒。如果部分失败，则显示“已完成 10/12，2 项失败”。点击“详情”可查看失败项目和原因，点击“重试这 2 项”会再次发送操作。列表应保留失败项的选中状态。

:::example {id="smart-components/bulk-actions/result" label="发布结果：两个页面未能发布" log="sf-bulk-actions-action" log_console=true log_open=false}
:::

## 行为

### 操作事件

用户选择操作（若有确认问题，则在确认后），组件发送 `sf-bulk-actions-action`，携带 `{id, scope, count, long}`。`scope` 为 `selection` 表示当前选中项，为 `all` 表示符合筛选条件的所有记录；`long` 表示将在后台执行。列表执行操作后调用 `result()`：

```js
bar.addEventListener('sf-bulk-actions-action', async (event) => {
  const {id, scope, count} = event.detail;
  const answer = await orders.run(id, scope);
  bar.result({id, ok: answer.ok, failed: answer.failed});
});
```

调用 `preventDefault()` 取消事件表示拒绝执行操作。此时可撤销操作的通知也不会显示。

### 结果显示位置

- **快速操作** — 在“已选 N”位置的条状区域中显示最终结果。
- **耗时操作**（超过 100 条记录或指定 `long: true`）在后台运行，结果通过弹出通知显示。错误通知保留到用户关闭，并提供“详情”。使用[任务进度](/zh-hans/smart/feedback/progress-run/)显示后台任务进度，超过 100 条记录时 `progress()` 会拒绝请求。
- **可撤销操作**只播报一次成功消息，通过通知提供“撤销”。点击会发送 `sf-bulk-actions-undo` 事件，列表应恢复相应记录。
- 任何操作**失败**时，组件都会通过 `SF.notify` 发送 `sf-notification` 事件，并设置 `source: 'sf-bulk-actions'`。产品的通知中心据此记录失败。

### 取消选择

点击叉号或按 `Escape` 会发送 `sf-bulk-actions-clear`，其中 `reason` 为 `button`、`escape` 或 `api`。列表应清除选择并设置 `count="0"`。焦点位于列表或操作栏中，且不在菜单、对话框或输入字段内时，`Escape` 才会清除选择。代码中可调用 `clear()` 执行相同操作。

### 外观设置

公开的变量有 `--sf-bulk-actions-background`、`--sf-bulk-actions-border-color`、`--sf-bulk-actions-color`、`--sf-bulk-actions-gap` 和 `--sf-bulk-actions-radius`。

## 无障碍

- 操作栏是一个名为“对选中项执行操作”的区域（`role="region"`），可通过 `label` 自定义名称。
- 按钮按正常 `Tab` 顺序排列：“选择全部”、各个操作、“⋯”、叉号。按 `Enter` 或空格即可激活按钮。
- 勾选记录不会将焦点移到操作栏。确认对话框关闭后，焦点回到打开它的控件；菜单关闭后，焦点回到“⋯”。
- 选择状态稳定后，读屏软件会以礼貌模式播报“已选择 3 项”“已选择全部 240 项”“已清除选择”，以及操作进度和结果。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 值 | 说明 |
|:---|:---|:---|:---|:---|
| `count` | 整数 | `0` | 从 0 开始 | 已选择的记录数。0 会隐藏操作栏，但保留实时区域并播报“已清除选择”。由应用维护选中状态，并在每次变化时更新此值。 |
| `page-count` | 整数 | `0` | 从 0 开始 | 当前屏幕中的记录数（当前页的行数）。当 `count` 等于此值且 `total` 更大时，显示“选择全部 N 项”。0 表示数量未知，此时不显示该选项。 |
| `total` | 数值 | — | 从 0 开始 | 符合筛选条件的记录总数。省略或设为 0 表示数量未知（例如使用游标分页的列表），不会提供“选择全部 N 项”。 |
| `all-selected` | 是/否 | 否 | — | 已选中符合筛选条件的全部记录。计数显示“已选择全部 240 项”，选项变为“仅限本页（12 项）”，操作的 `scope` 为 `all`。在 `row` 布局中，“清除选择”会取消选中所有记录。选择“选中全部 N 项”时启用此状态，选择“仅限本页”、清除选择或 `count` 不再等于 `page-count` 时解除此状态。 |
| `count-text` | 字符串 | 空 | — | 自定义计数文本，替换“已选择 N 项”。树形列表可显示“已选择 3 项（含子项共 48 项）”。为空时使用默认文案。 |
| `place` | 字符串 | `dock` | `dock`, `top`, `float`, `inline`, `row` | `dock` 横跨列表底部，滚动时固定在底部。`top` 取代主容器中的工具栏。`float` 浮在窗口底部中央。`inline` 是普通文档流中的一行。`row` 在视图行下方另起一行，高度与视图行相同，并使用独立背景。关闭按钮排在最前面，操作紧跟计数，选择选项始终可见。滚动时该行固定在应用页头下方，操作结果通过通知显示。使用 `dock` 或 `inline` 时将元素放在列表之后，使用 `top` 时放在列表之前，使用 `row` 时放在列表页头的视图行下方或紧挨列表之前。 |
| `size` | 字符串 | `1` | `1/2`, `1`, `2` | 按钮和计数的尺寸档位。高度等于该档控件高度加上、下各 `space-1/4`：`1/2` 档为 42 px，`1` 档为 50 px。省略时继承最近的已设置尺寸的祖先（通常是列表），否则使用 `1`。 |
| `label` | 字符串 | — | — | 区域名称。空值表示“对选定项的操作”。 |
| `actions` | 列表 | `[]` | — | 对选中记录执行的操作。视宽度最多显示三个带边框和标签的按钮（手机上显示一个图标按钮），其余放入“⋯”（页面公共菜单，`SF.menu.open`）。危险操作始终排在菜单末尾。 |

#### 所有组件共用的属性

| 属性 | 类型 | 默认值 | 值 | 说明 |
|:---|:---|:---|:---|:---|
| `template` | 字符串 | `default` | — | 渲染模板名称，内置模板为 `default`。 |
| `root-class` | 字符串 | 空 | — | 为渲染出的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染出的元素添加自定义样式，例如 `max-width: 20rem`。 |

每个属性都对应同名的 camelCase 元素属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的元素属性名为 `templateName`。

### 方法

| 方法 | 返回值 | 说明 |
|:---|:---|:---|
| `progress(args: object)` | 对象 | 在操作栏中显示短时间任务的进度：进度条上方显示“正在执行：4/12”或“〈自定义文本〉：4/12”。在 `done` 达到 `total` 或调用 `result()` 前禁用操作按钮。超过 100 条记录时返回 `{reason: long}`，由后台执行，通过通知报告结果，应用可用 `sf-progress-run` 显示进度。缺少 `total` 时返回 `{reason: invalid}`。 |
| `result(args: object)` | 对象 | 报告执行结果，失败项格式为 `[{id, text, reason}]`。短时间操作全部成功时，计数位置会显示“已删除 5 项”四秒（使用操作的 `done-text`，默认显示“已完成 5 项”），然后恢复计数，即使此时已清空选择。部分失败时显示“已完成 10/12，2 项失败”，提供“详情”（在对话框中列出失败项）和“重试这 2 项”。应用应保留失败项的选中状态，选择变化时清除结果。耗时操作（操作事件中的 `long`）通过通知报告成功或错误，错误通知保留直到关闭并提供“详情”。任何失败都会通过 `SF.notify` 写入“通知”，事件为 `sf-notification`，`source` 为 `sf-bulk-actions`。短时间操作失败已在操作栏显示，不会再次弹出。可撤销操作成功后也不会重复播报，因为带有“撤销”的通知已说明结果。 |
| `clear()` | 对象 | 发送 `clear` 与 `{reason: api}`，如同一个叉号。 |

### 事件

事件在元素自身触发并冒泡。事件名中的动词遵循[公共词汇表](/zh-hans/guide/smart-components/names/)。基础元素的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
|:---|:---|:---|
| `sf-bulk-actions-action` | `{ id: any, scope: "selection" \| "all", count: number, long: boolean }` | 用户选定操作（若有提问，须先确认）。应用对选中项或全部筛选结果执行操作，并通过 `result()` 报告结果。取消事件表示拒绝操作，此时不会显示可撤销操作的通知。 |
| `sf-bulk-actions-undo` | `{ id: any, scope: "selection" \| "all", count: number }` | 用户点击可撤销操作通知中的“撤销”。应用应恢复记录。 |
| `sf-bulk-actions-select-all` | `{ total: number, count: number }` | 用户已点击“选择全部 N 项”，所有符合筛选条件的记录均已选中，并设置了 `all-selected`。 |
| `sf-bulk-actions-select-page` | `{ count: number }` | 用户已点击“仅限本页”。选择范围恢复为当前页，并移除 `all-selected`。 |
| `sf-bulk-actions-clear` | `{ count: number, scope: "selection" \| "all", reason: "button" \| "escape" \| "api" }` | 用户点击 ×、按 Escape 或页面调用 `clear()`。应用应清除选择并将 `count` 设为 0。 |

### 组件信息

| | |
|:---|:---|
| 标签 | `<sf-bulk-actions>`，契约 `smart.bulk-actions`，版本 `1.4.1` |
| 发行版本 | Framework 发行版 `ui-22467e65a6a9` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：已编写文档并通过专门的场景检查，尚未在产品中验证，后续版本可能变更。 |
| 代码加载前 | 没有占位元素。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 读屏软件将其识别为页面区域，需要标签或 `aria-label`。按 Tab 可依次聚焦全选选项、每个操作、“⋯”和叉号；按 Enter 或空格触发按钮。焦点在列表或操作栏中、且不在菜单、对话框或输入字段内时，按 Escape 会清除选择。 |
| 源文件 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/bulk-actions` |
| 类名规则 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-bulk-actions` |

## 另请参阅

- [列表](/zh-hans/smart/content/list/)：供用户勾选的记录行。
- [分页](/zh-hans/smart/navigation/pagination/)：将记录分成多页，支持选择当前页。
- [确认操作](/zh-hans/smart/actions/confirm/)：在操作位置请求确认。
- [任务进度](/zh-hans/smart/feedback/progress-run/)：显示后台耗时操作的进度。
