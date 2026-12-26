---
title: "文件上传进度"
description: "添加文件时显示每个文件的上传进度和失败原因，支持重试。大批量上传可收起到屏幕角落，让用户继续工作。"
---

# 文件上传进度

用户可能向新闻、文件栏目、聊天消息或邮件添加文档和照片。应显示每个文件及其进度，立即说明哪些文件不符合要求以及原因，并支持重试失败的文件。超过 10 个文件或预计耗时超过 30 秒时，把上传行收起到屏幕角落的一个面板中，让用户继续工作。

## 示例

选择一种状态或添加自己的文件来模拟上传。文件超过 10 个或预计耗时超过 30 秒的批次会移至角落。

:::example {id="recipes/file-upload-progress/overview" label="新闻附件" preview=sandbox log="sf-file-upload-rejected sf-file-upload-retry sf-file-upload-detach sf-progress-run-cancel sf-progress-run-minimize sf-progress-run-retry" log_console=true log_open=false}
:::

## 适用场景

| 场景 | 做法 |
|:---|:---|
| 向记录、邮件或消息添加文件 | 使用本方案 |
| 不超过 10 个文件，上传时间少于 30 秒 | 在字段内逐行显示文件及其进度 |
| 超过 10 个文件或上传时间超过 30 秒 | 将整批任务收起到角落的一个面板中 |
| 给记录添加一张图片 | 使用单图片字段 |
| 导入电子表格或网站归档等需要服务端解析的文件 | 参阅[长时间运行的任务](/zh-hans/recipes/progress/long-job/) |
| 后台自动上传，例如同步 | 使用状态栏或通知中心 |

## 状态

:::example {id="recipes/file-upload-progress/states" label="状态" preview=sandbox}
:::

## 手机布局

手机上保留“选择文件”按钮，无需拖放。角落的面板移到屏幕底部，宽度接近全屏。全屏打开示例并选择手机视口即可查看。

:::example {id="recipes/file-upload-progress/phone" label="手机" preview=sandbox}
:::

## 密度

在后台页面根元素设置 `data-sf-density="compact"`，上传区域、文件行和进度条均缩小一级。

:::example {id="recipes/file-upload-progress/density" label="密度" preview=sandbox}
:::

## 界面文案

| 情况 | 推荐文案 | 避免使用 |
|:---|:---|:---|
| 不支持该类型 | “预算.zip：不支持此文件类型，请选择 PDF、DOCX、XLSX、JPG 或 PNG。” | “文件类型无效” |
| 文件太大 | “视频.mov：340 MB，超过 20 MB 上限。” | “文件太大” |
| 上传中断 | “上传到 62% 时连接中断” · “重试” | “上传错误 (ERR_NETWORK)” |
| 批次结果 | “48 个文件中已上传 46 个，两个文件上传失败。” · “重试” | “完成，但有错误” |

## 组成部分

| 部分 | 组件 | 设置 |
|:---|:---|:---|
| 虚线边框的上传区和格式提示 | [文件上传](/zh-hans/smart/forms/file-upload/) | `formats`、`accept`、`max-size`、`multiple` |
| 显示类型图标、名称、大小和进度的文件行 | [文件上传](/zh-hans/smart/forms/file-upload/) | 在 `items[]` 中设置 `state: 'process'`、`progress` |
| 不支持的文件在字段下方提示；上传失败时，在对应行内显示原因和“重试” | [文件上传](/zh-hans/smart/forms/file-upload/) | `sf-file-upload-rejected` 事件，以及 `state: 'error'`、`errorMessage`、`retryText` |
| 在角落显示已上传数、总数、剩余时间和取消、最小化操作 | [任务进度](/zh-hans/smart/feedback/progress-run/) | `look="notice"`、`total`、`value`、`remaining`、`cancelable`、`minimizable`；面板位置由页面决定 |
| 移到角落的时机 | 页面 | 超过 10 个文件或预计耗时超过 30 秒 |
| 聊天附件的文件名旁显示进度环 | [进度环](/zh-hans/smart/feedback/progress-ring/) | `size="1/3"`、`value`、`label` |
| 批次完成后短暂显示“文件已上传” | [`SF.notify`](/zh-hans/guide/functions/actions/notify/) | `status: 'success'`；部分失败时，在面板中保留结果，直到用户关闭 |

## 无障碍

- 上传区是带名称和格式说明的文件选择按钮，按 Enter 或空格可打开文件选择器。
- 将每行的文件名、大小和进度一起读出，并为进度条提供当前值。
- 在对应行说明错误，在“重试”按钮的无障碍名称中包含文件名。
- 角落面板出现时保持当前焦点。完成后播报结果，例如“48 个文件已上传”。
- 键盘焦点顺序为上传区 → 文件行（移除、重试）→ 角落面板（最小化、取消）。

## 设计要点

- **在文件行内说明失败原因。** 例如“横幅.jpg：上传到 62% 时连接中断”，旁边提供“重试”。
- **让大批量上传不妨碍工作。** 超过 10 个文件或预计耗时超过 30 秒时，收起到一个角落面板，避免表单被几十行记录占满。
- **成功提示自动消失。** “文件已上传”可以短暂显示。部分失败时要保留结果，直到用户主动关闭。

## 供 AI 使用的示例代码

```html
<!-- SIMAI Framework 方案“文件上传进度”，版本 ui-1ed6b6c9a040。
规则：
1. 在 sf-file-upload 上设置 multiple、formats、accept 和 max-size；每行由 items[] 描述：{id, name, fileSize, state: process|done|error, progress, errorMessage, retryText: '重试'}。
2. 页面上传程序或服务器负责上传。用文字说明失败原因，例如“上传到 62% 时连接中断”，监听 sf-file-upload-retry 进行重试。
3. 超过 10 个文件或预计耗时超过 30 秒时暂停显示文件行；用屏幕角落的 sf-progress-run look="notice" 展示批次（total、value、remaining、cancelable、minimizable）。部分失败使用 run-state="partial"、result-text、errors 和 retryable。
4. 全部成功时调用 SF.notify({status: 'success', title: '文件已上传'})。
5. 聊天附件在文件名旁使用 sf-progress-ring size="1/3"。 -->
<sf-file-upload id="files" multiple max-size="20971520" link-text="选择文件" text="或将文件拖到此处"
  formats="支持 PDF、DOCX、XLSX、JPG 或 PNG，单个文件最大 20 MB" accept=".pdf,.docx,.xlsx,.jpg,.jpeg,.png"></sf-file-upload>
<div class="upload-corner" hidden><sf-progress-run look="notice" label="上传照片" unit="个文件" cancelable minimizable></sf-progress-run></div>
<script type="module">
  const files = document.querySelector('#files');
  const toCorner = (list) => list.length > 10 || list.reduce((sum, file) => sum + file.size, 0) / speed() > 30;
  files.uploader = async (file, {signal, onProgress}) => {
    const answer = await upload('/api/files', file, {signal, onProgress});
    return {value: answer.id, href: answer.url};
  };
  files.addEventListener('sf-file-upload-finished', () => SF.notify({status: 'success', title: '文件已上传'}));
</script>
```

## 使用场景

- Larena 的记录和“文件”栏目。
- SIMAI Pro 聊天中的消息附件，文件名旁显示进度环。
- 邮件附件。

## 实现说明

文件字段本身不会将上传行收起到角落。和示例一样，应由页面决定何时切换。

## 另请参阅

- [文件上传](/zh-hans/smart/forms/file-upload/)：组件参考
- [长时间运行的任务](/zh-hans/recipes/progress/long-job/)：导入和其他服务端任务
- [首屏加载](/zh-hans/recipes/progress/first-paint/)
