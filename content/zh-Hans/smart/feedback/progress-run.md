---
title: "任务进度"
description: "展示耗时任务的各个步骤、状态、用时、输出及结果，提供“取消”“重试”和“隐藏”按钮。"
---

# 任务进度

:badge[sf-progress-run]{variant=outline scheme=on-surface size=1/2} :badge[1.6.1]{variant=outline scheme=on-surface size=1/2}

用于展示耗时任务，例如创建网站、更新、备份与恢复、导入、发布或安装软件包。用户可以查看各步骤的状态和用时、展开输出、查看最终结果，并使用“取消”“重试”和“隐藏”操作。

无须展示步骤时，请用[进度条](/zh-hans/smart/feedback/progress-bar/)；如果步骤需要由用户逐一完成，请用[步骤组件](/zh-hans/smart/navigation/steps/)。

## 示例

示例任务会自动运行。试着点击“取消”，然后点击“重试”，完成后再点击“隐藏”。示例下方的日志会列出触发的事件。

:::example {id="smart-components/progress-run/overview" label="创建网站" preview=sandbox log_console=true log_open=false}
:::

## 标记

使用服务器输出的 JSON 数据块或元素的 `steps` 属性传入步骤。

```html
<sf-progress-run label="正在创建“家居餐具”网站" cancelable retryable hideable>
  <script type="application/json" data-sf-settings>
    {"steps": [
      {"id": "dns", "title": "地址", "state": "done", "duration": 1200},
      {"id": "files", "title": "网站文件", "state": "running", "started": "2026-11-07T09:00:00Z"},
      {"id": "ssl", "title": "证书", "state": "waiting"}
    ]}
  </script>
</sf-progress-run>
```

步骤字段如下。

| 字段 |  | 值 |
| :--- | :--- | :--- |
| `id` | 必填 | 步骤标识符，供宿主应用更新该步骤。 |
| `title` | 必填 | 步骤名称。 |
| `state` |  | 可取 `waiting`、`running`、`done`、`failed` 或 `skipped`；其他值按 `waiting` 处理。 |
| `text` |  | 名称下方的说明。 |
| `started`, `finished` |  | 步骤开始和结束时间，采用 ISO 8601 格式。 |
| `duration` |  | 步骤用时，以毫秒为单位。省略时取 `finished` 与 `started` 的差值。 |

用时显示为“分:秒”，超过一小时时显示为“时:分:秒”。正在执行且已设置 `started` 的步骤每秒更新一次。

`label` 既是任务标题，也是区域的无障碍名称。省略时俄语页面使用内置的任务进度标签，其他语言默认为“Progress”。

组件不轮询任务，也不执行任务操作。宿主应用负责提供步骤、追加输出，以及响应取消、重试和隐藏请求。外围抽屉或确认界面由页面构建。

```js
const run = document.querySelector('sf-progress-run');
job.on('output', (text) => run.chunk({text}));
job.on('step', ({id, state, duration}) => run.step({id, state, duration}));
run.addEventListener('sf-progress-run-cancel', () => job.cancel());
run.addEventListener('sf-progress-run-retry', () => job.start());
```

## 变体

### 尺寸

`size` • 默认值 `1` • [参考](#属性)

页面中使用 `1`，窄抽屉中使用 `1/2`。尺寸会同时调整步骤标题、正文、时间、输出和按钮。

:::example {id="smart-components/progress-run/sizes" label="尺寸 1 和 1/2" preview=sandbox}
:::

## 状态

### 完成、失败和取消

`run-state`, `result-text` • 默认值 `auto` • [参考](#属性)

当 `run-state="auto"` 时，只要有一步失败，任务就标记为失败；有步骤正在执行时显示为运行中；所有步骤均已完成或跳过时显示为完成；其余情况显示为等待。只有在实际停止任务之后，宿主才应将状态设为 `cancelled`。宿主可从 `data-state` 读取当前显示的状态。

任务结束后，`result-text` 可用文字说明结果，例如“网站已创建”或失败原因。省略时显示对应的默认标签：“完成”“失败”或“已取消”。

:::example {id="smart-components/progress-run/states" label="完成、失败和取消的结果" preview=sandbox}
:::

### 按钮

`cancelable`, `retryable`, `hideable` • [参考](#属性)

`cancelable` 在任务运行时显示“取消”，`retryable` 在失败或取消后显示“重试”，`hideable` 在任务结束后显示“隐藏”。页首示例包含所有三项操作。

:::example {id="smart-components/progress-run/buttons" label="取消、重试和隐藏" preview=sandbox}
:::

## 行为

### 输出

`output`, `output-open`, `output-label`, `file-name` • [参考](#属性)

`output` 保存纯文本输出；`chunk({text})` 追加文本，`clear()` 清空文本。点击“输出”可展开或收起面板，页面也可通过 `output-open` 主动展开，例如在任务失败时。读者位于输出末尾时，新行自动滚动到可见位置；向上滚动后，查看位置保持不变。最多保留最近的 500,000 个字符，超出部分从开头按整行移除。

用户可以复制或下载输出。点击下载会触发携带 `{fileName}` 的 `sf-progress-run-download`。如果未取消事件，浏览器会以 `file-name` 为文件名保存纯文本输出；若页面持有完整日志，可取消事件并提供自己的文件。展开或收起面板会触发携带 `{open}` 的 `sf-progress-run-toggle`。

:::example {id="smart-components/progress-run/output" label="输出" preview=sandbox log_console=true log_open=false}
:::

### 从代码更新步骤

`step({id, state, text, started, finished, duration})` 会更新单个步骤。所传字段会覆盖该步骤原有的值，直到宿主重新设置步骤列表。如果 `id` 不存在，方法返回 `{reason: 'missing'}`。页首示例使用该方法推进各步骤。

### 事件

| 事件 | `detail` | 触发时机 |
| :--- | :--- | :--- |
| `sf-progress-run-cancel` | `{}` | 点击了“取消”。宿主应停止任务并设置 `run-state="cancelled"`。 |
| `sf-progress-run-retry` | `{}` | 点击了“重试”。宿主应重新启动任务并重新设置步骤。 |
| `sf-progress-run-close` | `{reason: 'close'}` | 点击了“隐藏”。若事件未取消，宿主应移除任务或关闭容纳它的面板。 |
| `sf-progress-run-download` | `{fileName}` | 用户点击了下载输出的按钮。 |
| `sf-progress-run-toggle` | `{open}` | 输出面板已展开或收起。 |

## 无障碍

- 任务是页面中的一个区域，名称取自 `label`。
- 步骤采用有序列表。每步的状态以文字紧随名称读出，正在执行的步骤标记为当前步骤。
- 任务结束时播报结果行；切换步骤不会逐次播报。
- “输出”按钮会暴露展开状态。输出区域是日志，可用键盘滚动。
- 按 `Tab` 依次移至“输出”按钮、日志、复制、下载和操作按钮。按 `Enter` 或空格可激活按钮。组件本身不会抢占焦点。

## 参考

### 属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `look` | 字符串 | `full` | `full`, `row`, `notice` | 显示形式。full 为卡片：带状态徽标的标题、带“已完成数／总数 · 百分比”和剩余时间的总进度条、计数、前几条错误、可逐步查看的日志和操作，完成后再显示结果。row 用于表格行：运行时显示细进度条和“62% · 3 分钟”，停止后显示状态徽标，并提供图标按钮。任务名称由单独的表格单元格显示，表格外应选用包含名称的 notice。notice 在角落面板中显示为一行：图标位放置进度环，其后是名称、数字和“展开”。三种形式使用相同数据，由应用负责展开和折叠。属性名为 look，因为 view 已被元素基类占用。旧值 compact 在 2027-01-01 之前按 row 渲染，并记入 SF.deprecations；compact 只应表示密度。 |
| `label` | 字符串 | 空 | — | 使用用户能理解的任务名称，例如“从‘11 月价目表.xlsx’导入商品”。它既是 `heading-level` 指定级别的标题，也是区域名称。省略时区域采用内置任务进度名称（英语为“Progress”），完整视图不显示标题行。 |
| `heading-level` | 字符串 | `3` | `1`, `2`, `3`, `4`, `5`, `6` | 页面结构中的标题级别（h1–h6），默认为 3。它只影响语义。各级标题均使用当前尺寸档位的粗体行，随密度和手机端字号调整。 |
| `caption` | 字符串 | 空 | — | 标题下方的纯文本，交代位置和时间，例如“电子产品目录 · 14:02 启动”。 |
| `value` | 数值 | — | 最小值为 0 | 已完成数量，与 `total` 使用相同单位，例如 `4812`。提供 `total` 时，总进度条按比例填充，并显示“4,812 / 12,000 件商品 · 40%”。未提供时使用不定进度动画，并显示目前已完成的数量。 |
| `total` | 数值 | — | 最小值为 0 | 总量，例如 12000。省略或为 0 表示总量未知。在运行或暂停时，无论有无步骤，进度条都显示不带数值的不定进度动画。一旦设置总量，同一进度条即按实际比例填充。 |
| `unit` | 字符串 | 空 | — | 数量的单位。多种复数形式用 `\|` 分隔，顺序遵循页面语言的复数类别；例如英语为“item\|items”，俄语有三种形式。若只指定一种形式，如“件商品”，它适用于所有数量。 |
| `remaining` | 数值 | — | 最小值为 0 | 应用已知的剩余时间，以毫秒计。若未提供，组件会按 `value` 的增长速度估算；至少观察到 5 秒变化才显示估算，并始终向上取整，例如“约剩 6 分钟”或“不足 1 分钟”。 |
| `started-at` | 字符串 | 空 | — | 任务开始时间（ISO 8601）。总量未知时用于显示已用时间，完成后用于显示“用时 8:08”等结果。省略时，从组件第一次观察到任务运行的时刻开始计算。 |
| `finished-at` | 字符串 | 空 | — | 任务结束时间（ISO 8601），用于服务器输出的最终结果。用时等于 `finished-at` 减去 `started-at`。 |
| `run-state` | 字符串 | `auto` | `auto`, `running`, `paused`, `done`, `partial`, `failed`, `cancelled` | 任务状态，state 名称已由元素基类占用。auto 从步骤推导状态：任何一步失败为 failed，有步骤执行中为 running，所有步骤完成或跳过为 done，其余为 waiting（排队中）。没有步骤但有 total 时，value 小于 total 表示运行中，达到 total 即完成。完成时若 errors-total 或错误计数大于 0，所有视图均显示 partial（部分失败）。paused 表示应用已暂停、稍后可继续，徽标和进度条均采用警告样式；partial 表示任务有错误，同样采用警告样式；cancelled 表示任务永久停止，使用中性样式。 |
| `result-text` | 字符串 | 空 | — | 任务结束后的文字说明。成功时可显示“网站已创建”，失败时给出原因（如“磁盘空间不足”），部分完成时说明下一步。默认结果为“完成”“已完成但有错误”“失败”或“已取消”。 |
| `errors-total` | 数值 | — | 最小值为 0 | 错误总数，例如 40。若大于已显示数量，“另有 35 个错误”会发出 report 请求。自动推导状态的任务结束时（所有步骤完成，或无步骤时 value 达到 total），错误总数大于 0 即视为部分完成。 |
| `output` | 字符串 | 空 | — | 当前纯文本输出，可由服务器生成，后续通过 chunk 操作追加。输出使用等宽字体，绝不按标记解析。没有输出时隐藏“输出”按钮，收到首段后才显示。 |
| `output-label` | 字符串 | — | — | 输出面板按钮的标签。省略时俄语页面使用内置的“输出”标签，其他语言默认使用“Output”。 |
| `file-name` | 字符串 | `output.txt` | — | 通过下载按钮保存输出时使用的文件名。 |
| `cancelable` | 布尔值 | 否 | — | 任务运行时显示“取消”，点击会发出 `sf-progress-run-cancel`。 |
| `pausable` | 布尔值 | 否 | — | 运行时显示“暂停”，暂停时显示“继续”，分别发出 `pause` 和 `resume` 请求。仅在应用确实支持暂停时启用。 |
| `retryable` | 布尔值 | 否 | — | 任务失败、已取消或部分完成后显示重试按钮，点击发出 `retry {scope, from?}`。部分完成时，“重试失败项”使用 `scope: failed`；任务失败时，“重试”使用 `scope: all`，从失败步骤开始。 |
| `hideable` | 布尔值 | 否 | — | 任务结束后显示“隐藏”。点击会发送 `sf-progress-run-close`。 |
| `minimizable` | 布尔值 | 否 | — | 在完整视图中显示“折叠”。点击会发送 `minimize`，由应用在角落面板中显示通知视图；角落面板本身由页面构建。 |
| `size` | 字符串 | `1` | `1/2`, `1` | 控制步骤标题、文字、时间、输出和步骤高度。窄抽屉适合使用 `1/2`。 |
| `output-open` | 布尔值 | 否 | — | 输出面板是否展开。用户可以通过按钮切换，页面也可以主动展开，例如在任务失败时。只有读者位于输出末尾时，面板才会自动跟随新行滚动。 |
| `steps` | 列表 | `[]` | — | 按顺序提供步骤，每项为 `{id, title, state waiting\|running\|done\|failed\|skipped, text?, value?, total?, unit?, log?, started?, finished?, duration?}`。通过属性或服务器输出的 JSON 数据块设置；应用可替换整个列表，也可通过 `step` 更新单步。用时优先取 `duration`（毫秒数，例如 800、4000），否则取 ISO 8601 时间 `finished` 减去 `started`。正在执行且有 `started` 的步骤每秒计时，按秒取整；非零时长最少显示为 0:01。未知状态按 `waiting` 处理。`value` 和 `total` 会在描述前显示本步的进度，如“18,240 / 42,600 个文件”。`log` 为服务器提供的该步纯文本日志，`chunk({text, step})` 可追加内容。 |
| `counters` | 列表 | `[]` | — | 汇总计数以单行等宽数字显示，例如“新增 9,227 · 更新 2,755 · 18 个错误”。每项为 `{id, label, value, status?, zero?}`。标签之后显示数值，也可在标签中用 `{n}` 指定数值位置；多种复数形式用 `\|` 分隔。零值一般省略；任务结束时，值为 0 的错误计数可以用 `zero` 文案（如“没有错误”）以弱化颜色显示。只有非零的错误数会突出显示，并成为触发 `report` 的链接。 |
| `errors` | 列表 | `[]` | — | 任务的首批错误，每项为 `{where?, key?, text}`，分别指出位置（例如第 218 行）、对象（例如货号 TV-55-QL）和原因。结果区显示前 5 条，错误总数来自 `errors-total`。 |

#### 通用属性

| 属性 | 类型 | 默认值 | 取值 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `template` | 字符串 | `default` | — | 渲染模板的名称，`default` 为内置模板。 |
| `root-class` | 字符串 | 空 | — | 为渲染的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染的元素添加自定义样式，例如 `max-width: 20rem`。 |

每个 HTML 属性都有对应的驼峰式元素属性，例如 `icon-start` 对应 `iconStart`。例外是 `template`，其元素属性名为 `templateName`。

### 方法

| 方法 | 返回值 | 说明 |
| :--- | :--- | :--- |
| `chunk(args: object\|string)` | 对象 | 用 `chunk({text, step?})` 追加输出，传入单个字符串时可简写为 `chunk(text)`。提供 `step` 时追加到该步骤的日志（点击步骤行可展开，失败步骤默认展开）；否则追加到总输出。换行符结束当前行，只有读者位于末尾时才自动滚动。缺少文本时返回 `{reason: invalid}`，步骤不存在时返回 `{reason: missing}`。 |
| `clear()` | 对象 | 清空输出，例如在重新启动任务时使用。 |
| `step(args: object)` | 对象 | 更新单个步骤。所传字段覆盖步骤原有的 `state`、`text`、`value`、`total`、`started`、`finished` 或 `duration`。若步骤不存在，返回 `{reason: missing}`。 |

### 事件

事件在元素本身触发并冒泡，事件名中的动词来自[统一词汇表](/zh-hans/guide/smart-components/names/)。基类提供的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
| :--- | :--- | :--- |
| `sf-progress-run-cancel` | 空对象 | 用户在运行期间点击“取消”。这是向宿主发出的请求。宿主应停止任务并将状态设为 `cancelled`（或将相应步骤标为失败）；组件本身不会改变状态。 |
| `sf-progress-run-retry` | `{ scope: "all" \| "failed", from?: string }` | 用户点击“重试”。部分完成时，`{scope: failed}` 请求仅重试失败项；失败或取消后使用 `{scope: all, from?}`，其中 `from` 表示失败步骤。应用负责重新启动任务并设置步骤。 |
| `sf-progress-run-close` | `{ reason: any }` | 用户在任务结束后点击“隐藏”。若事件未取消，宿主应移除任务或关闭其所在面板。组件不会自行隐藏。 |
| `sf-progress-run-download` | `{ fileName: string }` | 用户请求下载输出。若事件未取消，浏览器会以 `file-name` 为文件名保存纯文本输出。页面持有完整日志时，可取消事件并提供自己的文件。 |
| `sf-progress-run-toggle` | `{ open: boolean }` | 用户点击按钮展开或收起输出面板。`open` 表示变更后的状态。 |
| `sf-progress-run-pause` | 空对象 | 用户在支持 `pausable` 的任务运行期间点击“暂停”。应用应暂停任务并设置 `run-state="paused"`；组件本身不会改变状态。 |
| `sf-progress-run-resume` | 空对象 | 用户在启用 `pausable` 的任务暂停期间点击“继续”。应用应恢复任务并设置 `run-state="running"`。 |
| `sf-progress-run-minimize` | 空对象 | 用户在完整视图中点击“折叠”（已启用 `minimizable`）。应用应在自己的角落面板中显示通知视图。 |
| `sf-progress-run-expand` | 空对象 | 用户在通知视图中点击“展开”。应用应在原处或抽屉中显示完整视图。 |
| `sf-progress-run-report` | 空对象 | 用户点击错误数量链接或“另有 N 个错误”。若事件未取消，链接会跳至结果区中的错误列表。完整报告（文件或页面）由应用提供。 |

### 组件信息

|  |  |
| :--- | :--- |
| 标签 | `<sf-progress-run>`，契约 `smart.progress-run`，版本 `1.6.1` |
| 发行版本 | Framework 版本 `ui-da57c86bfa12` |
| [可用程度](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段，后续版本可能调整。已按组件自身的使用场景编写文档并完成测试，尚未在产品中验证。 |
| 代码加载前 | 没有占位视图。详见[代码运行前预留空间](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 屏幕阅读器将任务识别为页面区域，名称由组件设置。Tab 依次移至错误链接、步骤日志、输出开关、输出内容、复制、下载和各操作按钮。按 Enter 或空格激活按钮；在错误链接上按 Enter 可打开链接。 |
| 源文件 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/progress-run` |
| 类名规则 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-progress-run` |

## 另请参阅

- [进度条](/zh-hans/smart/feedback/progress-bar/)：仅用一条进度条显示进展。
- [步骤](/zh-hans/smart/navigation/steps/)：展示需要用户逐步完成的流程。
- [复制按钮](/zh-hans/smart/actions/copy-button/)：单独使用复制功能。
- 界面配方：[耗时操作](/zh-hans/recipes/progress/long-job/)、[带进度显示的文件上传](/zh-hans/recipes/progress/file-upload-progress/)。
