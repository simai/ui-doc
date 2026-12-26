---
title: "函数"
description: "在页面脚本中使用 SIMAI Framework 的函数加载组件、格式化数值、响应操作、管理视口和保存用户偏好。"
---

# 函数

页面脚本可以等待 Loader 就绪、创建元素、按页面语言格式化日期、复制文本、显示通知或记住用户在信息流中的阅读位置。每个函数都有独立说明，介绍用途、调用方法、可用时机并提供交互示例。`window.SF` 的完整成员按层级列在[JavaScript API](/zh-hans/guide/connection/js-api/)中。

## 加载与就绪

等待 Loader、加载组件、创建元素或编写自己的 Smart 组件。

- [等待 Loader 就绪](/zh-hans/guide/functions/loading/ready/) — `SF.ready`
- [按需加载](/zh-hans/guide/functions/loading/loader/) — `SF.Loader`
- [等待元素定义](/zh-hans/guide/functions/loading/when-defined/) — `SF.whenDefined`
- [创建元素](/zh-hans/guide/functions/loading/create/) — `SF.create`, `SF.createAsync`
- [加载 Smart 组件基础模块](/zh-hans/guide/functions/loading/smart-base/) — `SF.loadSmartBase`, `SF.smartBaseReady`
- [定义 Smart 组件](/zh-hans/guide/functions/loading/smart/) — `SF.smart`
- [组件集 API](/zh-hans/guide/functions/loading/package/) — `SF.package`

## 文本、语言与数值

按页面语言显示数值、查找组件文本、插入外部 HTML 或为输入设置掩码。

- [日期、数字与文件大小](/zh-hans/guide/functions/text/format/) — `SF.format`
- [页面语言](/zh-hans/guide/functions/text/language/) — `SF.language`
- [组件文本](/zh-hans/guide/functions/text/page-text/) — `SF.pageLanguage`, `SF.pageText`
- [外部 HTML](/zh-hans/guide/functions/text/sanitize-html/) — `SF.sanitizeHtml`, `SF.safeHref`
- [输入掩码](/zh-hans/guide/functions/text/mask/) — `SF.Mask`

## 页面操作

复制文本、报告操作结果或切换主题。

- [复制文本](/zh-hans/guide/functions/actions/copy-text/) — `SF.copyText`
- [复制行内代码](/zh-hans/guide/functions/actions/code-copy/) — `SF.codeCopy`
- [通知](/zh-hans/guide/functions/actions/notify/) — `SF.notify`, `SF.notifications`
- [主题](/zh-hans/guide/functions/actions/theme/) — `SF.Loader.setTheme`, `SF.Loader.changeTheme`

## 视口与滚动

检查视口宽度、保留信息流中的阅读位置，或相对锚点定位面板。

- [断点](/zh-hans/guide/functions/screen/breakpoints/) — `SF.breakpoints`
- [阅读位置](/zh-hans/guide/functions/screen/reading-position/) — `SF.readingPosition`
- [锚点定位](/zh-hans/guide/functions/screen/position/) — `SF.Position`
- [设备布局与指针](/zh-hans/guide/functions/screen/device/) — `SF.device`
- [长按](/zh-hans/guide/functions/screen/long-press/) — `SF.longPress`

## 用户偏好

记住用户偏好的视图或让用户选择图标。

- [视图偏好](/zh-hans/guide/functions/person/preferences/) — `SF.Preferences`
- [选择图标](/zh-hans/guide/functions/person/icons/) — `SF.icons`

## 组件集函数

各组件集（pro、view、chat、mail、editor、effects、chart）通过 [`SF.package('<set>')`](/zh-hans/guide/functions/loading/package/) 提供函数。可用函数和参数见相应组件集的文档。
