---
title: "过渡延迟"
description: "这些类已弃用，原有效果保留至 2027-01-01。请勿在新标记中使用。"
---

# 过渡延迟

SIMAI Framework 正在弃用 `delay-*` 类（C187 (6)）。原有效果保留至 2027-01-01。Loader 会在页面首次使用这些类时将其记录到 `SF.deprecations`。请勿在新标记中使用。

由需要延迟的组件自行管理延迟。工具类使用 `ease-enter`、`ease-exit`、`ease-move` 和 `ease-linear` 缓动角色描述运动。
