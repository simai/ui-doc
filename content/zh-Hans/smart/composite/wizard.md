---
title: "向导"
description: "引导用户完成一次性多步骤流程，包含步骤导航、带表单或操作的步骤，以及一行操作按钮。"
---

# 向导

:badge[sf-wizard]{variant=outline scheme=on-surface size=1/2} :badge[1.5.5]{variant=outline scheme=on-surface size=1/2} :badge[sf-wizard-step]{variant=outline scheme=on-surface size=1/2} :badge[1.0.8]{variant=outline scheme=on-surface size=1/2}

向导将一次性流程拆成多个步骤，产品在用户完成各步后执行相应操作。常见用途包括首次配置服务器、安装程序、导入 CSV、安装软件包和创建网站。`sf-wizard` 提供步骤导航、步骤标题和说明、步骤正文，以及一行按钮。每个步骤是一个 `sf-wizard-step` 子元素，其中可以放置由 Framework 字段组成的表单、图片、状态或变更计划。

应用通过步骤属性读取状态，通过 `value` 读取答案，通过事件处理导航和按钮操作，并自行保存业务数据。无需人工参与的后台任务可用[执行进度](/zh-hans/smart/feedback/progress-run/)；只需展示阶段、不含正文时可用[步骤](/zh-hans/smart/navigation/steps/)。

## 示例

:::example {id="smart-components/wizard/overview" label="创建网站：表单、模板、确认和结果" preview=sandbox log="sf-wizard-change sf-wizard-submit sf-wizard-completed" log_console=true log_open=false}
:::

## 标记结构

```html
<sf-wizard heading="新建网站">
  <sf-wizard-step name="name" label="名称" type="form"
    description="此名称将显示在管理面板和页面标题中。">
    <form>
      <sf-input name="title" label="网站名称" required></sf-input>
    </form>
  </sf-wizard-step>
  <sf-wizard-step name="template" label="模板" type="info">
    <p>“商店”模板已配置商品目录、购物车和支付功能。</p>
  </sf-wizard-step>
  <sf-wizard-step name="done" label="完成" type="result">
    <p>网站已创建。</p>
  </sf-wizard-step>
</sf-wizard>
```

步骤属性如下。

| `sf-wizard-step` 属性 | 作用 |
|:---|:---|
| `name` | 步骤键。`current` 和各事件通过它标识步骤，`value` 也以它为键保存答案。留空时依次使用 `step-1`、`step-2` 等。 |
| `label` | 步骤导航中的短名称。 |
| `heading` | 步骤正文上方的标题。留空时使用 `label`。 |
| `description` | 标题下用一两句话说明此步骤的用途。 |
| `type` | `info`、`form`、`action`、`review`、`result`，详见下文。 |
| `optional` | 可选步骤会显示“跳过”。 |
| `href` | 在 `pages` 模式中指定该步骤的地址。 |
| `action-text` | 替换此步骤主按钮的默认文字。 |
| `message` | 用一句话说明步骤操作的结果。 |
| `state` | `done`、`skipped`、`running`、`error`；留空表示尚未开始。 |

向导根据属性渲染标题、说明、进度指示、结果和按钮，无需在步骤正文中重复添加。用户在向导内填写数据、执行操作。如果需要访问其他分区，可在向导上方打开窗口，或提供可返回的链接。

步骤类型和主按钮如下。

| `type` | 说明 | 主按钮 |
|:---|:---|:---|
| `info` | 显示文字或图片 | “下一步” |
| `form` | 显示 Framework 字段，执行验证并在字段旁显示错误；“下一步”保存当前步骤 | “下一步” |
| `action` | 启动耗时操作 | “运行”，运行期间等待，成功后显示“下一步”，失败后显示“重试” |
| `review` | 汇总已填信息，每项提供“修改” | “应用” |
| `result` | 显示结果及下一步去向；不提供“上一步”按钮 | “完成” |

任何类型的最后一步均使用“完成”作为主按钮。`action-text` 可覆盖步骤类型的默认文字，例如“签发证书”或“导入”；执行操作后仍使用“重试”或“下一步”。

汇总步骤的正文使用 `ul.sf-wizard-plan` 列表。每项变更占一行，左侧显示变更内容和值，右侧提供“修改”（带 `data-wizard-step` 的 `sf-button`），行间以细线分隔。上例的“确认”步骤即如此。

## 变体

### 步骤导航

`progress="auto"`（默认）在不超过七个步骤且空间足够时，在顶部横向显示步骤。超过七个步骤或一行放不下时，改为显示“第 4 步，共 12 步”、进度条及可展开完整列表的“所有步骤”。向导宽度变化时会重新测量，空间充足时恢复横排。`progress="row"` 和 `progress="count"` 可显式选择形式，指定横排后放不下时允许水平滚动。`progress="column"` 在向导宽度至少为 40rem 时将步骤列置于左侧；窄于 40rem 时显示紧凑标题栏，包括当前步骤和进度条。

:::example {id="smart-components/wizard/count" label="十二个步骤：第 5 步、进度条及列表" preview=sandbox}
:::

`navigation` 决定点击步骤导航可打开哪些步骤。`linear`（默认）允许进入首个既未完成也未跳过的步骤及之前的步骤；`free` 允许任意跳转；`visited` 允许已访问的步骤和当前步骤。“下一步”和“上一步”始终按顺序移动。步骤内带 `data-wizard-step="<name>"` 的元素也按相同规则跳转。

### 显示位置

`place` · 默认 `inline` · [属性参考](#属性)

- `inline`：嵌入页面。“下一步”验证字段并触发 `sf-wizard-submit`。若未取消事件，向导会将步骤标记为完成并显示下一步。
- `modal`：在表单宽度的窗口中显示（36rem；带步骤列时 48rem；手机上全屏）。通过 `for` 指定的页面元素或 `open()` 打开。多数向导适合此方式。完成最后一步后窗口关闭，并触发 `sf-wizard-completed`。
- `drawer`：位于行末边缘的 30rem 侧栏，适合在一条记录内完成两至四步的短向导。打开方式相同。
- `pages`：每个步骤由服务器提供单独页面，浏览器不保存数据。见[每步一个页面](#每步一个页面)。

:::example {id="smart-components/wizard/modal" label="在窗口中导入 CSV" preview=sandbox log="sf-wizard-open sf-wizard-close sf-wizard-completed" log_console=true log_open=false}
:::

## 状态

### 步骤操作

步骤状态包括未开始、当前、已完成（`done`）、已跳过（`skipped`）、执行中（`running`）和错误（`error`）。当前步骤由 `current` 指定，与其完成状态无关。在 `inline` 和 `modal` 中，用户继续时向导会自动标记 `done` 或 `skipped`。对于操作步骤，应用设置 `state` 和 `message`。

步骤执行期间显示进度指示和 `message` 或 `running-text`，正文标记为 `aria-busy`，主按钮也显示进度指示，并阻止重复提交。完成后显示成功或错误通知。以下示例第一次运行失败，重试后成功。

:::example {id="smart-components/wizard/action" label="导入：失败、重试和结果" preview=sandbox log_console=true log_open=false}
:::

```js
wizard.addEventListener('sf-wizard-submit', async (event) => {
  if (event.detail.action !== 'run' && event.detail.action !== 'retry') return;
  event.preventDefault();               // 由应用执行操作
  const step = wizard.querySelector('sf-wizard-step[name="run"]');
  step.setAttribute('state', 'running');
  try {
    await importContacts(event.detail.value);
    step.setAttribute('message', '已添加 124 位联系人。');
    step.setAttribute('state', 'done');  // 显示结果和“下一步”
  } catch (error) {
    step.setAttribute('message', error.message);
    step.setAttribute('state', 'error'); // 显示错误和“重试”
  }
});
```

## 行为

### 字段验证

“下一步”使用浏览器内置验证检查 `required`、`type`、`pattern`、`min`、`max` 及字段自定义的验证规则。每个无效的 Framework 字段会标记 `invalid`，并显示页面语言的消息：必填字段为空时提示“请填写此字段”，其他错误提示“请检查输入值”。首个无效字段获得焦点，触发 `sf-wizard-invalid`，向导停留在当前步骤。修改字段时，向导仅清除自己添加的错误，保留服务器提供的错误。字段内按 `Enter` 与点击主按钮的效果相同。

### 按钮

底部按钮的顺序固定：“上一步”位于行首（第一步和结果步骤中隐藏）；可选步骤提供“跳过”；唯一的主按钮位于行末。所有按钮均为 `sf-button`。在触摸屏等粗指针设备上，顶部与底部按钮、横排步骤和列表行均至少高 44 px。

在窗口或侧栏中，向导自身窄于 30rem 时（如全屏手机或桌面上的窄窗口），底部按钮行固定在窗口底部，步骤内容可滚动。“上一步”与主按钮分别从行首和行末占据该行。判断依据是向导自身宽度，在窄屏上宽度达到 30rem 的向导仍保持原布局。

### 稍后继续与关闭

`later` 或 `later-href` 显示“稍后继续”。点击后触发 `sf-wizard-close`，携带 `reason: later`、当前步骤、全部步骤状态和答案，随后关闭窗口或跳转到 `later-href`。点击关闭按钮、按 `Escape` 或点击遮罩也会先保存草稿再退出，无需再次确认。

在 `inline`、`modal` 和 `drawer` 中，向导在每次跳转后及每次修改后的短时间内保存草稿（当前步骤、各步状态和答案）。参见[个人视图偏好](/zh-hans/guide/smart-components/view-preferences/)。存储键为 `sf-wizard/<key>`，键名通过 `remember` 设置，否则使用元素 `id`。没有 `id` 时仅在页面打开期间保留。下次打开会恢复进度，按钮下方的次要文字显示“草稿已于……保存”。完成后会移除草稿。

### 统一的值

`value` 按步骤名称和字段名称组织所有答案：

```json
{"address": {"host": "panel.example.com"}, "backups": {"keep": "7", "daily": "1"}}
```

向导从有名称的字段收集答案；同名字段组成列表。`value` 是只读属性，随 `change`、`submit`、`close` 和 `completed` 一起返回。在 `modal` 模式下，打开后步骤会移入窗口，应按 `id` 查找步骤，而非使用 `wizard.querySelector`。

## 用法

### 每步一个页面

使用 `place="pages"` 时，每个步骤均有独立的服务器页面。服务器输出完整步骤列表（`name`、`label`、`href`、`state`），仅为当前步骤输出正文，并通过 `current` 指明当前步骤：

```html
<sf-wizard place="pages" heading="服务器配置" current="protection" later-href="/" focus-title>
  <sf-wizard-step name="address" label="面板地址" href="/setup/address" state="done"></sf-wizard-step>
  <sf-wizard-step name="notify" label="通知" href="/setup/notify" optional state="skipped"></sf-wizard-step>
  <sf-wizard-step name="protection" label="安全" type="action" href="/setup/protection"
    action-text="签发证书" state="error"
    message="Let’s Encrypt 未响应：域名尚未指向此服务器。">
    <form method="post" action="/setup/protection">…</form>
  </sf-wizard-step>
  <sf-wizard-step name="backups" label="备份" href="/setup/backups"></sf-wizard-step>
</sf-wizard>
```

- 主按钮会提交步骤表单：`sf-button` 使用 `native-type="submit"`、指向步骤表单的 `form`、`name="wizard-action"` 以及 `next`、`run`、`retry`、`apply` 或 `done` 的 `value`。浏览器将所按按钮的值随表单一起发送，向导不会添加隐藏字段。`action-name` 可替换参数名。若表单没有 `id`，向导会自动分配。
- “跳过”以 `skip` 提交表单，绕过字段验证。
- “上一步”和步骤导航均链接到相应步骤的 `href`。
- 没有表单的步骤跳转到下一步的 `href`，最后一步转到 `done-href`。
- 服务器返回向导页面：可以是标记字段错误（`invalid`、`error-message`）或结果（`state`、`message`）的同一步，也可以是下一步。`focus-title` 可让步骤标题获得焦点。

为避免闪烁，服务器以静态标记（`data-sf-static`）输出框架、步骤导航和按钮，步骤本身只输出一次，位于框架内的 `data-sf-live` 容器中。向导在渲染自身时于同一帧接管这些节点，因此页面只有一份步骤表单，其字段值和服务器错误都会保留。见[代码加载前的占位](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。

## 无障碍

- 向导是一个区域（`role="region"`），名称优先取 `heading`，其次为 `label`，默认是“分步设置”。
- 横排和列表中的当前步骤标记 `aria-current="step"`，步骤的名称包含其状态。
- 跳转后步骤标题获得焦点，隐藏的状态行播报“第 3 步，共 6 步：通知”。
- 步骤执行期间正文标记为 `aria-busy`。
- 所有按钮均使用 `sf-button` 提供的原生按钮和链接。

## 参考

### `<sf-wizard>`

#### 属性

| 属性 | 类型 | 默认值 | 值 | 说明 |
|:---|:---|:---|:---|:---|
| `place` | 字符串 | `inline` | `inline`, `modal`, `drawer`, `pages` | 向导位置：inline 嵌入页面；modal 是多数向导使用的窗口，由触发元素（for）或 open 打开，宽度为 36rem，带步骤列时为 48rem，手机上全屏；drawer 是行末边缘的 30rem 侧栏（sf-drawer size 2），适合记录内两至四步的短向导，打开方式相同；pages 适用于较长的安装流程，每步一个页面。服务器仅输出当前步骤正文，表单提交后返回同一步的错误或下一步，浏览器不保存状态。 |
| `navigation` | 字符串 | `linear` | `linear`, `free`, `visited` | 点击步骤导航时允许进入的范围。linear 为首个未完成且未跳过的步骤及此前各步；free 为任意步骤；visited 为已完成、已跳过、发生错误的步骤及当前步骤。“下一步”始终按顺序移动。 |
| `progress` | 字符串 | `auto` | `auto`, `row`, `count`, `column` | 步骤导航样式：row 在顶部横排显示步骤（sf-steps）；count 显示“第 4 步，共 12 步”、进度条及可展开的完整列表；column 在向导宽度至少为 40rem 时显示左侧步骤列，否则使用 count。auto 在最多七步且能排成一行时使用横排，否则使用 count。向导会随自身宽度变化重新测量单行所需空间。宽度小于 40rem 时使用当前步骤与进度条组成的紧凑标题栏。 |
| `size` | 字符串 | `1` | `1/2`, `1` | 尺寸规格，控制步骤导航、按钮、文字和间距。 |
| `heading` | 字符串 | 空 | — | 说明向导的任务（例如“服务器配置”），位于步骤导航上方；留空时隐藏。 |
| `label` | 字符串 | — | — | 区域名称。使用 heading 或默认的“分步设置”（英文为 Step-by-step setup）。 |
| `level` | 整数 | `2` | 1 至 6 | 步骤标题的层级（role heading、aria-level）。 |
| `for` | 字符串 | 空 | — | 用于 modal 和 drawer：点击后打开向导的页面元素 id，多个 id 以空格分隔。 |
| `later` | 布尔值 | 否 | — | 显示“稍后继续”。点击后先保存草稿（remember），触发 close {reason: later} 并提供进度和答案，然后关闭窗口或前往 later-href。在窗口中点击 × 效果相同。 |
| `later-href` | 字符串 | 空 | — | “稍后继续”的目标地址；设置后也会显示该按钮。 |
| `remember` | 字符串 | 空 | — | 用于 inline、modal 和 drawer：保存草稿的键名。每次跳转后及每次编辑后的短时间内，当前步骤、步骤状态和答案会写入 SF.Preferences（本机浏览器中的 localStorage sf-pref:sf-wizard/&lt;key&gt;；保存用户偏好的产品也可取得这些数据）。下次从原处继续，按钮下方显示上次保存时间。完成后删除记录。留空时使用元素 id，没有 id 时只保留到页面关闭。pages 模式由服务器保存进度。 |
| `done-href` | 字符串 | 空 | — | 最后一步没有表单时，“完成”跳转的目标地址。 |
| `action-name` | 字符串 | `wizard-action` | — | 用于 pages：底部提交按钮发送动作值（next、run、retry、apply、done、skip）时使用的字段名，服务器据此识别所按按钮。 |
| `running-text` | 字符串 | — | — | 步骤运行中且未设置 message 时，显示在进度指示器旁的文字，默认是“正在执行…”（英文为 Working…）。 |
| `focus-title` | 布尔值 | 否 | — | 用于 pages：渲染后将焦点移至步骤标题，与同一页面内切换步骤时一致。服务器应在响应步骤表单时输出该属性。 |
| `current` | 字符串 | 空 | — | 当前显示的步骤名称。留空时选择第一个既未完成也未跳过的步骤；若所有步骤已完成或跳过，则选择第一步。用户跳转时更新此值并触发 change。 |
| `open` | 布尔值 | 否 | — | 用于 modal：窗口处于打开状态。 |
| `value` | 对象 | `{}` | — | 按步骤名和字段名组织全部答案，例如 {address: {host: "panel.example.com"}, notify: {email: "…"}}。此值只读，向导随字段变化收集答案，并在 change、submit、close 和 completed 中提供。 |

##### 各组件共有的属性

| 属性 | 类型 | 默认值 | 值 | 说明 |
|:---|:---|:---|:---|:---|
| `template` | 字符串 | `default` | — | 渲染模板名称，内置模板为 `default`。 |
| `root-class` | 字符串 | 空 | — | 为渲染出的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染出的元素添加自定义样式，例如 `max-width: 20rem`。 |

HTML 属性对应同名的驼峰式 JavaScript 属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的属性名为 `templateName`。

#### 方法

| 方法 | 返回值 | 说明 |
|:---|:---|:---|
| `open()` | 对象 | 用于 modal：打开窗口并显示当前步骤。若页面取消 sf-wizard-open 或模式不是 modal，则拒绝操作。 |
| `close()` | 对象 | 用于 modal：关闭窗口（reason 为 api）。若已关闭或页面取消 sf-wizard-close，则拒绝操作。 |
| `goToStep(args: object\|string)` | 对象 | 显示指定名称的步骤，不受 navigation 规则限制。名称不存在时返回 refused {reason: missing}，已是当前步骤时返回 {reason: current}。这是应用发起的跳转，不触发 change。 |
| `next()` | 对象 | 模拟点击主按钮，执行验证、submit 和跳转。步骤正在执行时返回 refused {reason: busy}，字段无效时为 {reason: invalid}，submit 被取消时为 {reason: prevented}。 |

#### 事件

事件在元素本身触发并向上冒泡，命名中的动词来自[通用词汇表](/zh-hans/guide/smart-components/names/)。基类的通用事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

| 事件 | `detail` | 触发时机 |
|:---|:---|:---|
| `sf-wizard-change` | `{ previous: string, current: string, value: object }` | 用户通过“下一步”“上一步”“跳过”、步骤导航或汇总页的“修改”切换了步骤；current 为现在显示的步骤。调用 goToStep 或直接写入 current 时不会触发。 |
| `sf-wizard-submit` | `{ step: string, action: "next" \| "run" \| "retry" \| "apply" \| "done" \| "skip", values: object, value: object }` | 用户点击主按钮或“跳过”且字段验证通过。values 是本步答案，value 是全部答案。取消请求后由应用处理，例如将操作步骤设为 running，完成后设为 done 或 error 并写入 message。未取消时，pages 提交步骤表单，inline 和 modal 标记完成或跳过并显示下一步；最后一步触发 completed。 |
| `sf-wizard-invalid` | `{ step: string, fields: array }` | 点击主按钮时发现无效字段。各字段显示自己的消息，第一个无效字段获得焦点，fields 包含这些字段的名称。不会提交。 |
| `sf-wizard-navigate` | `{ id: string, href: string }` | 用于 pages：用户通过“上一步”、步骤导航或没有表单时的“下一步”“完成”访问步骤地址，id 为步骤名称。若取消请求则由页面处理导航，否则浏览器跳转。 |
| `sf-wizard-open` | 空对象 | 用于 modal：触发按钮或 open 操作即将打开窗口。取消后窗口保持关闭。 |
| `sf-wizard-close` | `{ reason: "later" \| "close" \| "escape" \| "outside" \| "api", current: string, steps: array, value: object }` | 用户通过“稍后继续”（later）、×、Escape、遮罩或 close 离开向导。先保存草稿（remember），无需确认。steps 包含每步的 {name, state}，value 包含答案，产品可与其他草稿一起保存。 |
| `sf-wizard-completed` | `{ steps: array, value: object }` | 用于 inline 和 modal：最后一步已提交，若显示在窗口中，随后关闭窗口。 |

#### 组件信息

| | |
|:---|:---|
| 标签 | `<sf-wizard>`，契约 `smart.wizard`，版本 `1.5.5` |
| 分发 | Framework 版本 `ui-da57c86bfa12` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：已编写文档并通过专门的场景检查，尚未在产品中验证，后续版本可能变更。 |
| 代码加载前 | 代码加载期间，服务器通过 `data-sf-skeleton="block"` 显示区块占位。见[代码加载前的占位](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 读屏软件将向导读作页面区域，由组件命名。Tab 依次移至“稍后继续”、可访问的步骤、字段、“上一步”“跳过”和主按钮。在字段内按 Enter 可提交当前步骤。Escape 与 × 都可离开窗口（`modal`、`drawer`），保存草稿以便稍后继续，无需确认，触发 `close`，携带 `{reason: escape}`。 |
| 源码 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/wizard` |
| 类名规则 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-wizard` |

### `<sf-wizard-step>`

#### 属性

| 属性 | 类型 | 默认值 | 值 | 说明 |
|:---|:---|:---|:---|:---|
| `name` | 字符串 | 空 | — | 步骤标识符。current 和事件用它标识步骤，向导 value 以它为键存放本步答案。留空时以位置命名（step-1、step-2 等）。 |
| `label` | 字符串 | 空 | — | 步骤导航中的短名称，例如“面板地址”。 |
| `heading` | 字符串 | 空 | — | 步骤正文上方的标题。留空时使用 label。 |
| `description` | 字符串 | 空 | — | 标题下方用一两句话说明本步骤的目的。 |
| `type` | 字符串 | `info` | `info`, `form`, `action`, `review`, `result` | 步骤类型决定其行为和主按钮：info 展示信息（“下一步”）；form 接收并验证字段（“下一步”保存）；action 运行耗时操作（先“运行”，成功后“下一步”，失败后“重试”）；review 展示待执行的变更并可返回各步修改（“应用”）；result 说明结果（“完成”）。 |
| `optional` | 布尔值 | 否 | — | 允许跳过本步。向导显示“跳过”，并将跳过的步骤播报为已跳过。 |
| `href` | 字符串 | 空 | — | 用于 pages：当前步骤的地址。“上一步”和步骤导航会使用相应步骤的地址。 |
| `action-text` | 字符串 | 空 | — | 覆盖本步主按钮的文字，例如“签发证书”或“导入”。留空时使用步骤类型的默认文字。重试和操作完成后的跳转仍使用各自的标签。 |
| `message` | 字符串 | 空 | — | 用一句话说明操作结果。在步骤中由 sf-alert 显示，done 为成功通知，error 为错误通知。运行期间显示为进度指示器旁的文字。 |
| `state` | 字符串 | 空 | 空、`done`、`skipped`、`running`、`error` | 步骤状态。空值表示未开始，done 表示完成，skipped 表示跳过，running 表示操作进行中，error 表示失败。通常由应用写入；在 inline 和 modal 中，用户继续时向导自动写入 done 或 skipped。 |

##### 各组件共有的属性

| 属性 | 类型 | 默认值 | 值 | 说明 |
|:---|:---|:---|:---|:---|
| `template` | 字符串 | `default` | — | 渲染模板名称，内置模板为 `default`。 |
| `root-class` | 字符串 | 空 | — | 为渲染出的元素添加自定义 CSS 类。 |
| `root-style` | 字符串 | 空 | — | 为渲染出的元素添加自定义样式，例如 `max-width: 20rem`。 |

HTML 属性对应同名的驼峰式 JavaScript 属性，例如 `icon-start` 对应 `iconStart`。`template` 对应的属性名为 `templateName`。

#### 方法

没有公开方法。

#### 事件

无组件专属事件。基类事件见[组件模型](/zh-hans/guide/smart-components/model/#基础接口)。

#### 组件信息

| | |
|:---|:---|
| 标签 | `<sf-wizard-step>`，契约 `smart.wizard-step`，版本 `1.0.8` |
| 分发 | Framework 版本 `ui-da57c86bfa12` |
| [就绪状态](/zh-hans/guide/smart-components/quality/#组件是否可投入使用) | 试用阶段：已编写文档并通过专门的场景检查，尚未在产品中验证，后续版本可能变更。 |
| 代码加载前 | 代码加载期间，服务器通过 `data-sf-skeleton="block"` 显示区块占位。见[代码加载前的占位](/zh-hans/guide/smart-components/first-paint/#代码运行前预留空间)。 |
| 无障碍 | 无专属读屏角色，由组件命名。支持 `Tab` 键。 |
| 源码 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/wizard-step` |
| 类名规则 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-wizard-step` |

## 相关内容

- [步骤](/zh-hans/smart/navigation/steps/)
- [执行进度](/zh-hans/smart/feedback/progress-run/)
- [模态对话框](/zh-hans/smart/overlays/modal/)
