---
title: "步骤条"
description: "显示顺序流程的各个阶段，区分已完成、当前和出错的步骤。"
---

# 步骤条

:badge[sf-steps]{variant=outline scheme=on-surface size=1/2} :badge[1.5.1]{variant=outline scheme=on-surface size=1/2}

步骤条适用于结账、绑定域名和配置向导等按顺序执行的流程。已完成步骤显示对勾，当前步骤突出显示，其余步骤排在后面。展示服务器任务的完成情况时使用[进度](/zh-hans/smart/feedback/progress-run/)；对于可以任意顺序执行的任务，用普通列表即可。

组件将步骤列表转换成与[基于 CSS 类的步骤组件](/zh-hans/components/navigation/step/)一致的标记。

## 示例

:::example {id="smart-components/steps/overview" label="结果" preview=sandbox log="sf-steps-change" log_console=true log_open=false}
:::

## HTML 标记

用 JSON 列表提供各步骤，用索引指定当前步骤：

```html
<sf-steps aria-label="结账步骤" current="2"
  items='[{"label": "购物车"}, {"label": "配送"}, {"label": "付款"}, {"label": "确认"}]'></sf-steps>
```

每个步骤为 `{label, text?, state?, disabled?}`。`label` 是标签；`text` 是第二行文字，可显示日期、时间、“可选”或错误原因。`current` 是当前步骤从零开始的索引。之前的步骤默认已完成，之后的为待开始。当 `current` 等于步骤数时，表示全部完成。可通过 HTML 属性、元素属性 `items` 或服务器输出的 JSON 数据块传入列表。

各步骤通过线条相连：当前步骤之前使用主色，之后使用细灰线。

## 变体

### 布局

`layout` · 默认值 `auto` · [参考](#属性)

- `row`：横向显示步骤，标签位于标记下方；
- `column`：纵向显示步骤，每项都显示标签和第二行 `text`；
- `count`：在进度条上方显示“第 2 步，共 4 步 · 配送”，适用于窄卡片和手机；
- `auto`（默认）：宽度足够时排成一行，否则改为纵向；窄于 20rem 时显示计数行。

:::example {id="smart-components/steps/layout" label="横向、纵向和计数视图"}
:::

### 标记

`marker` · 默认值 `number` · [参考](#属性)

`marker="number"`（默认）显示步骤编号，已完成时显示对勾，出错时显示“!”。`marker="dot"` 使用圆点，适用于简单状态或紧凑卡片。两种方式均用实心标记表示已完成，带外环的实心标记表示当前步骤，空心标记表示待开始。

:::example {id="smart-components/steps/marker" label="编号和圆点"}
:::

### 尺寸

`size` · 默认值 `1` · [参考](#属性)

`size` 可取 `1`（默认）或用于紧凑卡片、面板的 `1/2`。标记高度等于该档位的文本行高，分别为 24 和 20 像素。

:::example {id="smart-components/steps/sizes" label="两个尺寸等级"}
:::

## 状态

### 步骤的位置

`current` · 默认值 `0` · [参考](#属性)

未显式设置状态时，由步骤位置决定：当前步骤之前为已完成，当前位置为当前，之后为待开始。

:::example {id="smart-components/steps/current" label="第一步和全部完成"}
:::

### 指定步骤状态

`items` · [参考](#属性)

在步骤数据中通过 `state` 指定与位置无关的状态：`done` 表示已完成，`skipped` 已跳过，`running` 进行中，`error` 出错，`ahead` 表示当前步骤之前尚未完成的步骤。请在第二行 `text` 说明错误原因。

:::example {id="smart-components/steps/error" label="出错、已跳过和进行中的步骤"}
:::

### 禁用

`items` · [参考](#属性)

为步骤添加 `disabled: true` 会禁用它，即使当前允许跳转，此步骤也无法点击。

:::example {id="smart-components/steps/disabled" label="禁用的步骤"}
:::

## 行为

### 在步骤之间跳转

`navigation` · 默认为空 · [参考](#属性)

省略 `navigation` 时，步骤只是静态列表，由页面自己的“上一步”和“下一步”按钮控制进度。`navigation="visited"` 将当前步骤之前已完成、已跳过或出错的步骤变为按钮。`navigation="free"` 允许点击所有可用步骤。当前步骤始终保持为普通项目。

用户点击步骤时，该步骤成为当前步骤，并触发冒泡事件 `sf-steps-change`。`detail.previous` 和 `detail.current` 是从零开始的索引，`detail.item` 是所选步骤，`detail.items` 包含全部步骤。从代码调用 `goToStep(index)` 不会触发此事件。若返回 `outcome: "applied"`，请显示当前步骤的面板。

:::example {id="smart-components/steps/navigation" label="返回此前的步骤" log="sf-steps-change" log_open=false}
:::

```js
const steps = document.querySelector('sf-steps');
steps.addEventListener('sf-steps-change', (event) => showPanel(event.detail.current));

document.querySelector('#next').addEventListener('click', () => {
  if (!validateCurrentPanel()) return;
  const result = steps.goToStep(Number(steps.getAttribute('current')) + 1);
  if (result.outcome === 'applied') showPanel(steps.current);
});
```

## 无障碍

- 步骤组需要无障碍名称，可在 `<sf-steps>` 上使用 `aria-label`。默认名称采用页面语言，如“步骤”。
- 当前步骤带有 `aria-current="step"`。屏幕阅读器会在标签后读出状态：“已完成”、“当前”、“待开始”、“出错”、“已跳过”或“进行中”。这些文字取自页面语言，也可用 `completed-label`、`current-label` 等参考属性逐项替换。
- 启用 `navigation` 后，可以返回的步骤会使用原生按钮。按 `Tab` 将焦点移入，通过 `Enter` 或 `Space` 激活。
- 步骤标记和连接线对辅助技术隐藏，屏幕阅读器可通过状态文字获取相同信息。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 值 | 作用 |
| :--- | :--- | :--- | :--- | :--- |
| `size` | 字符串 | `1` | `1`, `1/2` | 尺寸档位可取 1 或用于紧凑卡片和面板的 1/2。标记与相应档位的文本行等高，桌面上 1为24 像素，1/2为20 像素。 |
| `marker` | 字符串 | `number` | `number`, `dot` | 用编号或圆点标记步骤（编号在完成时变为对勾，出错时显示“!”）。圆点适用于紧凑卡片和简单状态。两者均使用实心表示完成、带外环的实心表示当前、空心表示待开始。 |
| `layout` | 字符串 | `auto` | `auto`, `row`, `column`, `count` | auto 优先将所有步骤排成一行，放不下时改为纵向显示标签和第二行文字。列表自身宽度小于 30rem 时总是纵向排列，样式表在脚本测量前即可完成布局；小于 20rem 时，在 sf-progress-bar 上方显示“第 N 步，共 M 步 · 标签”。row、column 和 count 始终采用指定布局；显式指定的横向列表超出容器时可在内部滚动。 |
| `navigation` | 字符串 | 空 | 空、`visited`、`free` | 空值将步骤显示为不可点击的列表。visited 允许跳回当前步骤之前的步骤，或跳到已完成、已跳过或出错的步骤；free 允许跳到任何未禁用的步骤。与 sf-wizard 一样，当前步骤不会显示为按钮。 |
| `error-step` | 整数 | — | 从 0 | 标记出错步骤的旧方式，支持到 2027-01-01，并记录在 SF.deprecations 中。现在应对该项设置 state为"error"。 |
| `completed-label` | 字符串 | — | — | 屏幕阅读器在已完成步骤的标签后朗读的文字。省略时采用页面语言。 |
| `current-label` | 字符串 | — | — | 屏幕阅读器在当前步骤的标签后朗读的文字。省略时采用页面语言。 |
| `ahead-label` | 字符串 | — | — | 屏幕阅读器在待开始步骤的标签后朗读的文字。省略时采用页面语言，英文为“Upcoming”。 |
| `error-label` | 字符串 | — | — | 屏幕阅读器在出错步骤的标签后朗读的文字。省略时采用页面语言。 |
| `skipped-label` | 字符串 | — | — | 屏幕阅读器在已跳过步骤的标签后朗读的文字。省略时采用页面语言。 |
| `running-label` | 字符串 | — | — | 屏幕阅读器在进行中步骤的标签后朗读的文字。省略时采用页面语言。 |
| `count-label` | 字符串 | — | — | 在计数行中以实际值替换 {n} 和 {count}。省略时采用页面语言。 |
| `current` | 整数 | `0` | 从 0 | 当前步骤的索引，从 0 开始。与步骤总数相等时表示全部完成，无当前步骤。 |
| `aria-label` | 字符串 | 空 | — | 省略时采用页面语言，英文为“Steps”。 |
| `items` | 列表 | `[]` | — | 按顺序列出步骤，使用 JSON 格式 {label, text?, state?, disabled?}。text 是纵向布局中的第二行，可显示日期、时间、“可选”或出错原因。state 可显式指定 done、skipped、running 或 error；当前步骤之前尚未完成的步骤也可设为 ahead。省略时按位置确定：当前步骤之前为 done，当前为 current，之后为 ahead。completed 和 default 是 done 和 ahead 的旧名称，支持到 2027-01-01。 |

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
| `goToStep(args: object\|number)` | 对象 | 将当前步骤切换到列表中 index 指定的位置；目标为禁用项或当前步骤时拒绝。此方法独立于 navigation，后者只限制用户可点击的项目。不会触发表示用户点击的 sf-steps-change。 |
| `setState(nextState: object)` | 对象 | 将每个键转换为 kebab-case 的属性；数组（items）写为 JSON。false、null、undefined 或空值移除属性，true 设置空属性。 |
| `onStepChange(handler: function, options?: object\|boolean)` | 对象 | 注册 sf-steps-change 处理器，以 (current, detail, event) 调用。传入值不是函数时将被忽略。 |

### 事件

事件在元素本身触发并冒泡，名称中的动词来自[通用词汇表](/zh-hans/guide/smart-components/names/)。基类的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
| :--- | :--- | :--- |
| `sf-steps-change` | `{ previous: number, current: number, item: object, items: array }` | — |

### 组件信息

| | |
| :--- | :--- |
| 标签 | `<sf-steps>`，契约 `smart.steps`，版本 `1.5.1` |
| 发行版本 | Framework 发行版本 `ui-22467e65a6a9` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：未来版本可能调整。已提供文档并通过专用场景测试，尚未在实际产品中验证。 |
| 脚本加载前 | 在加载代码时，智能组件位置显示为“块”模板（服务器输出 `data-sf-skeleton="block"`）。详情请参见 [代码加载前的盒装结构](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 屏幕阅读器将其读作列表，请提供标签或 `aria-label`。支持 `Tab`、`Enter` 和 `空格`。 |
| 源码 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/steps` |
| CSS 类规则 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-steps` |

## 另请参阅

- [基于 CSS 类的步骤](/zh-hans/components/navigation/step/)用静态标记展示流程阶段。
- [面包屑导航](/zh-hans/smart/navigation/breadcrumbs/)显示页面层级中的路径。
- [选项卡](/zh-hans/smart/navigation/tabs/)在无固定顺序的面板之间切换。
- 相关做法：[结账](/zh-hans/recipes/edit/checkout/)、[订单或申请状态](/zh-hans/recipes/progress/order-status/)
