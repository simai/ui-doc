---
title: "SVG 品牌填充色"
description: "使用社交平台或服务的品牌色填充 SVG 图标。"
---

# SVG 品牌填充色

这组类使用服务的品牌色设置 `fill`，例如 `fill-telegram`、`fill-vk` 和 `fill-youtube`。适用于社交平台链接的图标。

## 示例

### 颜色

:::example {id="utilities/svg/svg-fill-brand" label="品牌色"}
:::

### 悬停

将指针移到图标上，中性颜色的图标会变为品牌色。

:::example {id="utilities/svg/svg-fill-brand-hover" label="使用 hover:fill-* 显示品牌色"}
:::

## 工具类

| 类 | CSS | 值 |
|:---|:---|:---|
| `fill-fb` | `fill: #2B74E1` | — |
| `fill-youtube` | `fill: #F60D00` | — |
| `fill-whatsapp` | `fill: #30B944` | — |
| `fill-wechat` | `fill: #2CAD19` | — |
| `fill-tiktok` | `fill: #000000` | — |
| `fill-sinaweibo` | `fill: #E32429` | — |
| `fill-qq` | `fill: #000000` | — |
| `fill-telegram` | `fill: #36A7E7` | — |
| `fill-snapchat` | `fill: #FDFC02` | — |
| `fill-kuaishou` | `fill: #F74908` | — |
| `fill-qzone` | `fill: #FACE00` | — |
| `fill-pinterest` | `fill: #CD0900` | — |
| `fill-twitter` | `fill: #349AEF` | — |
| `fill-reddit` | `fill: #F74502` | — |
| `fill-quora` | `fill: #B92C26` | — |
| `fill-msteams` | `fill: #2C3794` | — |
| `fill-linkedin` | `fill: #2466C2` | — |
| `fill-vk` | `fill: #0077FF` | — |
| `fill-viber` | `fill: #7360F2` | — |
| `fill-vimeo` | `fill: #1AB7EA` | — |
| `fill-ok` | `fill: #EE8208` | — |
| `fill-tumblr` | `fill: #001935` | — |
| `fill-behance` | `fill: #0057FF` | — |
| `fill-soundcloud` | `fill: #FF5500` | — |

支持的[条件](/zh-hans/guide/utilities/conditions/)：无视口宽度前缀；状态前缀为 `hover:`。例如 `hover:fill-fb`。

工具类和变量取自当前发行版的 CSS，并随发行版更新。

## 用法

### 悬停时着色的中性图标

一组社交图标可以默认使用中性色，仅在悬停时显示各自的品牌色：

```html
<a href="https://t.me/…" aria-label="Telegram">
  <svg class="svg-3 fill-on-surface-variant hover:fill-telegram transition" viewBox="0 0 24 24" aria-hidden="true">…</svg>
</a>
```

使用[品牌背景色](/zh-hans/utilities/background/background-color-brand/)类设置社交按钮的背景颜色。

## 限制

- 品牌色以固定数值定义，不随主题变化。`fill-tiktok` 和 `fill-qq` 为黑色，`fill-tumblr` 接近黑色，在深色表面上难以辨认。深色主题中请为图标添加衬底，或使用中性角色颜色。
- 不带文字的图标链接需要无障碍名称，请在链接上设置 `aria-label`。
- 这组类不支持视口宽度前缀。

## 相关内容

- [填充颜色](/zh-hans/utilities/svg/svg-fill-color/)
- [品牌背景色](/zh-hans/utilities/background/background-color-brand/)
