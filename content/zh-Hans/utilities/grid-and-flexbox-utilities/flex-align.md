---
title: "弹性布局双轴对齐"
description: "这些类已弃用，兼容显示至 2027-01-01。新标记应使用独立的轴向类。"
---

# 弹性布局双轴对齐

SIMAI Framework 正在移除 `start-start` … `end-end`（C212 (2)）。这些类在 2027-01-01 前仍按原有效果显示，加载器会将它们在页面上的首次使用记录到 `SF.deprecations`。新标记应改用以下写法。

分别用 `content-main-*` 指定主轴、用 `items-cross-*` 指定交叉轴。例如，以 `content-main-center items-cross-center` 替换 `center-center`。详见[沿主轴对齐内容](/zh-hans/utilities/grid-and-flexbox-utilities/justify-content/)。

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|

旧类名及替代写法见[项目升级指南](/zh-hans/guide/connection/updating/#旧类名)。

支持的[条件](/zh-hans/guide/utilities/conditions/)：视口宽度前缀 `sm:`、`md:`、`lg:`、`xl:`、`xxl:`。无状态变体。例如 `sm:start-start`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。
