---
title: "长时间运行的任务"
description: "展示导入、备份、创建网站或构建等任务的进度、预计剩余时间、暂停和取消操作，以及错误和最终报告。"
---

# 长时间运行的任务

导入商品、备份或创建网站、生成文档、群发邮件等服务端任务可能持续一分钟到数小时。用户需要知道任务是否仍在推进、还要多久，也要能离开后回来查看。在服务器支持时提供暂停。若只有部分内容处理成功，应明确说明，列出前几项错误，并提供完整报告。

## 示例

选择一个场景。卡片上的按钮会触发模拟服务端响应：“暂停”会暂停任务，“最小化”会把进度移到角落的面板，“取消”会停止任务。

:::example {id="recipes/long-job/overview" label="导入商品" preview=sandbox log="sf-progress-run-pause sf-progress-run-resume sf-progress-run-cancel sf-progress-run-minimize sf-progress-run-expand sf-progress-run-retry sf-progress-run-close sf-progress-run-report" log_console=true log_open=false}
:::

## 适用场景

| 场景 | 做法 |
|:---|:---|
| 服务端任务耗时数秒到数小时，有多个步骤或可统计已完成数和总数 | 在任务页使用本方案中的[任务进度](/zh-hans/smart/feedback/progress-run/) |
| 离开任务页后任务仍会继续 | 最小化为角落面板（`look="notice"`）；结束时用带任务名称的轻提示通知用户 |
| 表格中列出多项任务，例如备份或群发邮件 | 单元格使用 `look="row"`，显示细进度条和“62% · 约 3 分钟” |
| 维护或升级等任务影响整个产品 | 同时在[页头上方的通知栏](/zh-hans/smart/feedback/alert-bar/)提供“查看详情” |
| 任务总量未知 | 省略 `total` 让进度条持续滚动；总量确定后，同一进度条改为显示百分比 |

以下情况适用其他方案：

- 上传文件且知道每个文件的进度时，参阅[文件上传进度](/zh-hans/recipes/progress/file-upload-progress/)。
- 用户亲自依次完成步骤时，参阅[步骤导航](/zh-hans/smart/navigation/steps/)。
- 用户按任意顺序完成任务时，参阅[入门任务清单](/zh-hans/recipes/progress/onboarding-checklist/)。
- 只有结果、没有可见步骤，且要等几分钟时，使用[空状态与首次操作](/zh-hans/recipes/progress/empty-state/)中的处理中状态。
- 按钮操作耗时一至三秒时，设置按钮自身的 `loading` 状态。

避免使用阻塞式对话框、只给百分比却没有已完成数与总数，或在卡片旁增加重复的状态图标。进度组件已说明任务状态。

## 状态

各状态共用同一组件。服务器直接输出带步骤和按钮的卡片，预留最终高度，无需另做加载占位。

:::example {id="recipes/long-job/states" label="状态" preview=sandbox}
:::

离线时禁用“暂停”和“取消”，因为命令无法送达服务器。保留最后一次进度，在上方说明如何检查连接。

## 手机布局

手机上卡片占满一列，按钮在进度信息下方换行，角落面板改为靠近底部、宽度接近全屏。文件名按词换行。全屏打开示例并选择手机视口即可查看。

:::example {id="recipes/long-job/phone" label="手机" preview=sandbox}
:::

## 密度

后台页面根元素使用 `data-sf-density="compact"`，文本、步骤行和间距同时缩小一级。示例左侧为默认密度，右侧为紧凑密度。

:::example {id="recipes/long-job/density" label="密度" preview=sandbox}
:::

## 界面文案

| 位置 | 推荐文案 | 避免使用 |
|:---|:---|:---|
| 标题 | 写出任务和对象，如“从 11月价目表.xlsx 导入商品”或“备份 shop.test” | “操作”“任务 #4812”或“请稍候” |
| 进度 | “已导入 4,812/12,000 件商品 · 40%”，“预计还需 6 分钟” | 只有“40%”，或过于精确的“还剩 5 分 47 秒” |
| 部分失败 | “18 行导入失败。请更正后重试失败的行。” | 有失败项目却显示“已成功完成” |
| 失败 | 说明原因和下一步，如“磁盘空间不足，请释放 2 GB 后重试。” | “错误 500”或“出了点问题” |
| 完成提示 | 写出任务名，如“商品导入完成，部分行失败” | “完成” |

## 组成部分

| 部分 | 组件 | 设置 |
|:---|:---|:---|
| 标题与说明 | [任务进度](/zh-hans/smart/feedback/progress-run/) | `label` 用用户熟悉的词说明任务，`caption` 给出位置和时间，`heading-level` 决定页面大纲层级 |
| 进度条、已完成数/总数、百分比和预计剩余时间 | [任务进度](/zh-hans/smart/feedback/progress-run/) | `value`、`total`、`unit`（词形可用 `\|` 分隔）；`remaining` 用毫秒表示，或根据处理速度估算 |
| 单行计数器 | [任务进度](/zh-hans/smart/feedback/progress-run/) | `counters` 属性：`{id, label, value, status, zero}` |
| 步骤与步骤日志 | [任务进度](/zh-hans/smart/feedback/progress-run/) | `steps` 属性和 `step({id, state, value})` 方法；用 `chunk({text, step})` 追加输出 |
| 暂停、取消和最小化 | [任务进度](/zh-hans/smart/feedback/progress-run/) | 仅在服务器可暂停任务时启用 `pausable`；按需设置 `cancelable` 和 `minimizable` |
| 结果、前几条错误与报告 | [任务进度](/zh-hans/smart/feedback/progress-run/) | `run-state`、`result-text`、`errors`、`errors-total`、`retryable`、`hideable` 和 `sf-progress-run-report` 事件 |
| 角落面板 | 页面逻辑 | 将 `look="notice"` 放在视口边缘的容器中；最小化和展开操作切换显示方式 |
| 完成提示 | [`SF.notify`](/zh-hans/guide/functions/actions/notify/) | `status` 对应实际结果。成功提示自动消失；部分失败和失败结果保留至用户关闭 |

角落面板由页面组装，位置、阴影和多个任务的堆叠方式由产品决定。

## 无障碍

- 卡片是由 `label` 命名的区域，以 `heading-level` 确定标题在页面大纲中的位置。
- 用任务名称标记进度条，暂停时播报“已暂停”。总量未知时不要设置当前进度值。
- 像示例一样，在页面自带的礼貌播报区域（`role="status"`）播报暂停、完成、部分失败和失败等状态变化，不必播报每一次百分比更新。
- 按需提供步骤日志，不要逐条自动播报。
- 键盘顺序为标题 → 暂停 → 取消 → 最小化 → 输出。最小化后由页面将焦点移到角落面板的“展开”。
- 除了颜色还要用文字区分状态。部分失败使用警告色，全部成功才用绿色。

## 设计要点

:::example {id="recipes/long-job/do-dont" label="设计要点"}
:::

- **如实报告结果。** 部分失败时，显示警告、错误总数、前几条错误和“重试失败项”。
- **有能力暂停时才显示“暂停”。** 该按钮必须能让服务端任务真正暂停。
- **允许用户离开。** 面板最小化或用户切换页面时，任务继续执行，不要用对话框阻塞界面。

## 供 AI 使用的示例代码

复制完整代码块，即可获得任务进度标记和组装规则。

```html
<!-- SIMAI Framework 方案“长时间运行的任务”，版本 ui-1ed6b6c9a040。
规则：
1. 在服务端任务页面使用 sf-progress-run。label 用日常用语命名任务，caption 指明地点和时间。
2. value 和 total 表示实际工作量，unit 用“|”分隔词形；remaining 用毫秒表示，也可根据处理速度计算。未知总量时省略 total；取得总量后，同一进度条切换为确定进度。
3. 步骤使用 steps {id, title, state waiting|running|done|failed|skipped}。调用 step({id, state, value}) 更新单个步骤。
4. 只有服务端确实支持暂停任务时才设置 pausable；按需设置 cancelable、minimizable。sf-progress-run-pause/-resume/-cancel 表示请求，由页面设置 run-state。
5. 最终状态为 done、partial、failed 或 cancelled。部分失败用 partial、errors（前 5 条）、errors-total 和 retryable，不要标记为 done。
6. 最小化（sf-progress-run-minimize）时，页面在自己的角落面板中显示 look="notice"；展开（sf-progress-run-expand）时恢复原状。页面负责组装面板。
7. 用户离开任务页面后，用带任务名称的 SF.notify 通知结果。成功提示自动关闭；部分失败和失败提示等待手动关闭。
8. 页面通过 role="status" 播报状态变化。后台使用 data-sf-density="compact"。 -->
<div data-sf-density="compact">
  <sf-progress-run id="import-run" label="从“11月价目表.xlsx”导入商品" caption="“电子产品”目录 · 14:02 开始"
    value="4812" total="12000" unit="件商品" cancelable pausable minimizable retryable hideable>
    <script type="application/json" data-sf-settings>
      {"steps": [
        {"id": "read", "title": "读取文件", "state": "done", "duration": 8200},
        {"id": "write", "title": "写入商品", "state": "running"},
        {"id": "images", "title": "图片", "state": "waiting"}
      ],
      "counters": [
        {"id": "added", "label": "已新增", "value": 3610},
        {"id": "updated", "label": "已更新", "value": 1202},
        {"id": "errors", "label": "{n} 个错误", "value": 0, "status": "error", "zero": "无错误"}
      ]}
    </script>
  </sf-progress-run>
  <p class="sr-only" role="status" id="import-live"></p>
</div>
<script type="module">
  const run = document.querySelector('#import-run');
  const live = document.querySelector('#import-live');
  run.addEventListener('sf-progress-run-pause', async () => { await api.pause(); run.setAttribute('run-state', 'paused'); live.textContent = '导入已暂停'; });
  run.addEventListener('sf-progress-run-resume', async () => { await api.resume(); run.setAttribute('run-state', 'running'); });
  run.addEventListener('sf-progress-run-cancel', async () => { await api.cancel(); run.setAttribute('run-state', 'cancelled'); });
  run.addEventListener('sf-progress-run-minimize', () => run.setAttribute('look', 'notice')); // 页面把组件移到角落面板
  run.addEventListener('sf-progress-run-expand', () => run.setAttribute('look', 'full'));
  api.onProgress((p) => { run.setAttribute('value', String(p.done)); run.step({id: 'write', state: 'running', value: p.done, total: p.total}); });
</script>
```

## 使用场景

| 产品 | 界面 |
|:---|:---|
| Larena 后台 | 导入商品、备份、更新 |
| Docara | 生成文档 |
| SIMAI Pro 邮件 | 群发邮件 |
| 服务器控制面板 | 创建网站 |

## 实现说明

页面使用现有组件组装角落面板。

## 另请参阅

- [任务进度](/zh-hans/smart/feedback/progress-run/)：组件的全部设置
- [文件上传进度](/zh-hans/recipes/progress/file-upload-progress/)：传输文件
- [入门任务清单](/zh-hans/recipes/progress/onboarding-checklist/)：用户按任意顺序完成的任务
- [页头上方的通知栏](/zh-hans/smart/feedback/alert-bar/)：影响整个产品的任务
