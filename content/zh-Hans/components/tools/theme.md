---
title: "主题"
description: "在浅色和深色主题之间切换，或恢复为跟随系统设置。"
profile: reference
---

# 主题

:badge[sf-theme-button]{variant=outline scheme=on-surface size=1/2} :badge[1.3.2]{variant=outline scheme=on-surface size=1/2}

主题决定整个界面采用浅色还是深色外观。如果没有保存选择，Framework 会跟随用户的系统设置。使用主题按钮可以显式选择配色模式。

## 示例

:::example {id="components/theme/overview" label="深色主题按钮" preview=sandbox}
:::

本站的主题由文档设置面板管理，因此预览中的按钮仅用于展示标记。在普通页面上，Core 加载完成后按钮即可切换主题，无需额外代码。

## 标记结构

最简标记见上方示例：使用一个无背景的图标按钮，添加 `sf-theme-button` 类并保留空图标。Framework 会自动填写名称、图标和工具提示。

- 任何普通 Framework 按钮或图标按钮都可以添加 `sf-theme-button` 类。此类本身没有视觉样式。
- 不带 `data-theme` 的按钮在浅色和深色主题之间切换，等同于 `<sf-button-icon theme-cycle>`。图标反映当前主题：深色页面显示月亮，浅色页面显示太阳。名称说明当前主题（如“主题：深色”），提示则说明点击效果（如“主题：深色。点击切换为浅色”）。此按钮没有按下状态。Framework 会在初始化和每次切换主题后更新图标、名称和提示，只替换空图标或上述两个内置图标。自定义图标保持原样。
- 带有 `data-theme="system"`、`"light"` 或 `"dark"` 的按钮会选择对应模式。
- Framework 在 `html` 元素上设置 `theme-light` 或 `theme-dark` 类，组件和工具类的颜色随之改变。

## 变体

### 选择模式

使用配置了 `<sf-segmented theme-switch>` 的[分段选择器](/zh-hans/smart/actions/segmented/)，可在跟随系统、浅色和深色主题间显式选择。在空间充足的位置，也可使用带 `data-theme` 的 `sf-theme-button` 按钮，间距为 8（`gap-1/3`）。按钮值与当前模式相同时显示选中；未显式选择时为 `system`。单个不带 `data-theme` 的按钮适合页眉。若需允许恢复系统主题，可在页眉或设置页中提供完整模式选择。

:::example {id="components/theme/preferences" label="选择模式" preview=sandbox}
:::

## 用法

### 在个人设置中选择主题

空间允许时，三个带图标和标签的 `sf-theme-button` 按钮比单个按钮更清晰，并能提供“跟随系统”选项。示例卡片显示所选主题。由于本站自行管理主题（`SF_BOOT_CONFIG.theme = false`），示例只将新选择应用到卡片上。在普通页面上，SIMAI Framework 会改变整个页面的主题，无需使用示例中的额外代码。

:::example {id="components/theme/settings-card" label="设置中的主题"}
:::

页眉中若只需一个次要的主题操作，使用单个按钮。若还需恢复系统主题，使用配置了 `theme-switch` 的[分段选择器](/zh-hans/smart/actions/segmented/)。设置页则适合带文字的按钮组。

## 无障碍

- 对于带 `data-theme` 的主题选择按钮，Framework 会在加载时和每次主题切换后设置 `role="radio"` 和 `aria-checked`，也会处理稍后加入的按钮。这是一组单选项。应将按钮放入带 `role="radiogroup"` 和 `aria-label`（“选择主题”）的容器中。
- Framework 在设置 `aria-checked` 时也会为选中的按钮添加 `active` 类，使所选模式在视觉上清晰可辨。对于智能按钮，此类添加在内部按钮上。
- 不带 `data-theme` 的按钮会根据页面语言获得“主题：深色”或“主题：浅色”的名称，以及说明点击效果的 `title` 提示。此类按钮不使用 `aria-pressed`。
- 更改主题不会移动焦点。

## JavaScript

`SF.Loader.setTheme(preference)` 接受 `system`、`light` 或 `dark`，其他值将返回 `false`。显式选择保存在 `sf-theme` Cookie 中，有效期 30 天，路径为 `/`，不设置域名。因此该主机的所有页面共享选择，子域名不共享。`setTheme('system')` 删除 Cookie、恢复系统设置，并继续跟踪系统主题变化。`SF.Loader.changeTheme()` 与不带 `data-theme` 的按钮一样，在浅色和深色主题之间切换。

主题改变后，`window` 上会触发 `sf-theme-change` 事件。其 `detail` 包含 `theme`（当前实际主题，可为 `light` 或 `dark`）与 `preference`（所选模式，可为 `system`、`light` 或 `dark`）。

```js
window.addEventListener('sf-theme-change', (event) => {
  chart.setColors(event.detail.theme);
});
```

如果页面以其他方式管理主题，请在启动 Core 前设置 `SF_BOOT_CONFIG.theme = false`，这样 Framework 将保留页面的主题类，并跳过已保存的主题选择。

## 另请参阅

- [浅色与深色主题](/zh-hans/guide/colour/themes/#主题)
- [所有变量](/zh-hans/guide/colour/all-tokens/)
