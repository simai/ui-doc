---
title: "主题"
description: "使用 SF.Loader 选择浅色、深色或跟随系统的主题，读取当前主题和用户偏好，并监听主题变化。"
---

# 主题

Loader 选择页面主题并记住用户偏好。页面脚本可使用与内置控件相同的函数来设置偏好、切换深浅色、读取当前主题并监听变化。

## 用法

```js
SF.Loader.setTheme('dark');     // 保存用户明确选择的主题
SF.Loader.setTheme('system');   // 恢复跟随系统
SF.Loader.changeTheme();        // 浅色与深色互换

SF.Loader.theme;                // 当前显示的主题：'light' 或 'dark'
SF.Loader.themePreference;      // 用户偏好：'system'、'light' 或 'dark'

window.addEventListener('sf-theme-change', (event) => {
  const {theme, preference} = event.detail;
});
```

| 成员 | 行为 |
|:---|:---|
| `setTheme(preference)` | 将 `'light'` 或 `'dark'` 保存在 `sf-theme` Cookie 中。传入 `'system'` 会清除该 Cookie，恢复跟随设备主题。设置成功时返回 `true`，值无效或主题不由 Loader 管理时返回 `false`。 |
| `changeTheme()` | 将当前可见主题切换为另一种，返回值与 `setTheme` 相同。 |
| `theme` | 页面当前显示的主题。 |
| `themePreference` | 用户设置的偏好。`system` 表示未明确选择浅色或深色。 |

`sf-theme-change` 事件在启动时于 `window` 上触发一次，此后每当主题或偏好发生变化都会再次触发。

## 可用时机

`SF.Loader` 的主题函数在 `sf-loader-init` 事件后可用。Loader 启动时选定初始主题，随后即可读取 `theme` 和 `themePreference`。用 [`await SF.ready`](/zh-hans/guide/functions/loading/ready/) 等待 Loader 就绪。

## 示例

本文档网站自行管理主题。示例中，框架内部的主题由 Loader 管理。按钮分别调用 `setTheme` 和 `changeTheme`，下方显示 `theme` 和 `themePreference`，日志记录 `sf-theme-change` 事件。该框架没有 Cookie，因此刷新后选择会重置。

:::example {id="guide/functions/theme" label="用脚本设置主题" theme_switch=true log_console=true}
:::

以下基于 CSS 类的切换器可用于任何使用 Loader 的页面：

```html
<button type="button" class="sf-theme-button" data-theme="system">跟随系统</button>
<button type="button" class="sf-theme-button" data-theme="light">浅色</button>
<button type="button" class="sf-theme-button" data-theme="dark">深色</button>
```

可以在[主题](/zh-hans/guide/colour/themes/)页面或本文档页首试用切换器。

## 特殊情况

- 设置 `window.SF_BOOT_CONFIG = {theme: false}` 后由项目自行管理 `<html>` 的主题类，此时 Loader 的主题函数返回 `false`。
- 如果不能使用 Cookie（例如沙箱框架），选择仅在本次页面会话中生效。
- 选择 `system` 时，设备偏好一旦变化，页面主题会立即更新。

## 另请参阅

- [主题](/zh-hans/guide/colour/themes/)介绍如何为整个页面或部分区域设置主题。
- [分段控件](/zh-hans/smart/actions/segmented/)提供可用作主题切换器的控件。
