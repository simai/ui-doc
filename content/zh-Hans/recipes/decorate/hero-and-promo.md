---
title: "网站首屏与推广条"
description: "用首屏介绍网站并引导访客采取主要行动，在页面内展示一条推广信息，并为图片搭配易读的说明。"
---

# 网站首屏与推广条

首屏要让访客了解这是一个什么网站，并引导他们采取主要行动。用一个大标题传达一个要点，配上两个按钮和低调的背景图案。页面内可以用一条推广条介绍一项服务。这种首屏装饰适用于网站，后台和表单应使用简洁的样式。

## 示例

下面是 simai.io 的首页首屏和下方的推广条。打开“简洁样式”后，点阵图案和文字渐变消失，标题和按钮仍然可见。点击关闭按钮可隐藏推广条。

:::example {id="recipes/hero-and-promo/overview" label="simai.io 首页" preview=sandbox log_console=true log_open=false}
:::

## 适用场景

| 场景 | 做法 |
|:---|:---|
| 网站首页、产品落地页 | 使用首屏，标题字号为 `.title-9` |
| 登录页、注册页、网站内页 | 降低首屏高度，标题字号为 `.title-7` |
| 页面或后台中只有一项推广信息 | 使用推广条，包含浅色背景、图标、文字、操作按钮和关闭按钮 |
| 照片说明 | 优先把说明放在图片下方。如果必须叠在照片上，使用底部柔和的渐变遮罩或带底色的文字块 |
| 后台、表格、表单 | 避免装饰性首屏。需要传达信息时，使用 `status="info"` 的[提示消息](/zh-hans/smart/feedback/alert/)代替推广内容 |

## 变体

### 登录页和网站内页

登录页和内页使用较矮的首屏。标题比首页小两级，使用 `.title-7`。

:::example {id="recipes/hero-and-promo/variants" label="登录 Larena" preview=sandbox}
:::

### 在图片上叠加文字

默认将说明放在图片下方。在照片上叠加简短文字时，从底部添加柔和的渐变遮罩。照片色彩复杂且说明较长时，为文字加上底色。

:::example {id="recipes/hero-and-promo/variants-2" label="图片下方和照片上的说明" preview=sandbox}
:::

## 状态

:::example {id="recipes/hero-and-promo/states" label="状态" preview=sandbox}
:::

## 手机端

将第一个示例切换到手机宽度。`.title-9` 自动采用手机端字号，两个按钮纵向排列并占满可用宽度。推广条的操作按钮移到文字下方，关闭按钮仍在角落。

## 信息密度

网站首屏使用标准密度。推广条也可用在紧凑的 Larena 后台中。此时，操作按钮和关闭按钮都缩小一级，文字也更小。

:::example {id="recipes/hero-and-promo/density" label="标准密度与紧凑密度" preview=sandbox}
:::

## 文案

- 眉题写产品或栏目名称，例如“SIMAI Framework 5”或“Larena”。
- 标题说明访客能得到什么，一次只讲一个要点，例如“用同一套基础构建网站和后台”。仅用渐变强调一至三个词。
- 用一句话补充标题，避免罗列所有功能。
- 按钮文字说明操作或目的地，例如“开始使用”和“文档”。
- 推广条介绍一项服务，提供一个操作按钮，例如“绑定自己的域名”和“绑定域名”。关闭按钮的无障碍名称是“隐藏推广信息”。

## 组成

| 部分 | 实现方式 | 设置 |
|:---|:---|:---|
| 浅色点阵 | 页面装饰 | 间距取 `--sf-space-1`，使用主色和透明度级别 24（深色主题为 32）。点阵向中心和文字下方逐渐淡出 |
| 眉题 | 文本 | 小字号、主色、中等字重 |
| 标题 | `h1` 搭配[字号工具类](/zh-hans/utilities/) | 首页和落地页用 `.title-9`，登录页和内页用 `.title-7`。手机端自动缩小字号。使用 `text-wrap: balance` 平衡换行 |
| 文字渐变 | 页面装饰 | 从主色过渡到紫色，使用色调 50，深色主题使用 80。仅在 `data-sf-style="expressive"` 时生效 |
| 首屏样式 | 在区块上设置 `data-sf-style` | `expressive` 显示点阵和渐变；`strict` 使用后台风格，不显示装饰 |
| 操作按钮 | [按钮](/zh-hans/smart/actions/buttons/) | 主按钮使用填充样式，次按钮使用 `appearance="outline"`，间距为 8 |
| 推广条 | `primary-container` 背景、[按钮](/zh-hans/smart/actions/buttons/)和[关闭按钮](/zh-hans/smart/actions/close/) | 一项推广信息，一个操作按钮。关闭按钮隐藏推广条 |
| 照片上的文字 | [渐变遮罩工具类](/zh-hans/utilities/background/gradient/) | 底部渐变用 `gradient-scrim`；带底色的文字块用 `gradient-scrim gradient-scrim-plate`。文字自动显示为白色 |

## 无障碍

键盘导航顺序如下。

1. 首屏标题是页面的 `h1`，屏幕阅读器用户可以用标题导航键直接跳转到这里。装饰图案带有 `aria-hidden`。
2. 依次按 Tab，焦点经过“开始使用”“文档”“绑定域名”和推广条的关闭按钮。
3. 关闭推广条后，焦点返回首屏标题。

| 元素 | 屏幕阅读器播报 | 来源 |
|:---|:---|:---|
| 标题 | “用同一套基础构建网站和后台，一级标题” | `h1`；渐变不改变文字内容 |
| 推广条 | “推广信息”区域 | `aside` 的 `aria-label` |
| 关闭按钮 | “隐藏推广信息” | `aria-label` |
| 照片 | “山丘旁的云杉林” | `role="img"` 和 `aria-label` |

## 使用建议

:::example {id="recipes/hero-and-promo/do-dont" label="推荐与不推荐的做法" preview=sandbox}
:::

- **每页只放一条推广信息。** 连放三条很像广告，读者容易全部略过。
- **优先将说明放在图片下方。** 只有确有必要时才在照片上叠加文字，并始终为文字加上遮罩。
- **后台保持简洁。** 网站可以用图案和渐变，后台应使用简洁的组件。

## 供 AI 复制的示例

```html
<!-- SIMAI Framework 方案“网站首屏与推广条”，版本 ui-1ed6b6c9a040。
使用规则：
1. 首屏标题使用 h1。首页和落地页使用 class="title-9"，登录页、注册页和内页使用 class="title-7"。用 text-wrap: balance 平衡换行。
2. 标题上方放眉题（产品名称），下方放一句说明。使用一个填充样式的 sf-button 和一个 appearance="outline" 的次按钮，间距为 gap-1/3。在手机端，按钮纵向排列并占满可用宽度。
3. 在区块上设置 data-sf-style="expressive" 或 "strict"。仅在 expressive 模式下使用点阵背景，并为一至三个词加上渐变。采用系统取值（--sf-space-1、透明度级别、调色板色调），点阵使用 aria-hidden。后台不使用这些装饰。
4. 每页只放一条推广条：使用 aside aria-label="推广信息"，背景为 primary-container，文字为 on-primary-container。放入图标、文字、一个 sf-button size="1/2" 和一个 sf-button-close aria-label="隐藏推广信息"。关闭后将焦点移到标题。
5. 照片说明默认放在图片下方。叠在照片上时，使用 class="gradient-scrim"（底部渐变遮罩）或 "gradient-scrim gradient-scrim-plate"（带底色的文字块），文字为白色。
6. 示例中的图片为扁平插画。加载时使用 surface-container 背景，按 16:9 预留空间。 -->
<section class="hero">
  <div class="hero-in">
    <p class="hero-eyebrow">SIMAI Framework 5</p>
    <h1 class="title-9">用同一套基础<span class="hero-accent">构建网站和后台</span></h1>
    <p class="hero-lead">适用于 Larena 网站、门户和文档的组件、主题与方案。</p>
    <div class="flex flex-wrap content-main-center gap-1/3">
      <sf-button text="开始使用" icon-end="arrow_forward" href="/start/"></sf-button>
      <sf-button text="文档" appearance="outline" href="/docs/"></sf-button>
    </div>
  </div>
</section>
<aside class="promo bg-primary-container color-on-primary-container" aria-label="推广信息">
  <span class="sf-icon" aria-hidden="true">rocket_launch</span>
  <div><p class="m-0 weight-medium">绑定自己的域名</p><p class="m-0 text-1/2">商业版可免费绑定。</p></div>
  <sf-button size="1/2" text="绑定域名" href="/domain/"></sf-button>
  <sf-button-close size="1/2" aria-label="隐藏推广信息"></sf-button-close>
</aside>
```

## 应用场景

| 产品 | 页面 |
|:---|:---|
| simai.io | 首页、产品页 |
| Larena 网站 | 首页、落地页、登录页 |
| Larena 后台 | “绑定自己的域名”推广条 |

## 注意事项

示例中的浅色点阵属于页面样式，其间距、透明度和颜色均取自设计系统。

## 另请参阅

- [按钮](/zh-hans/smart/actions/buttons/)：主按钮和次按钮
- [提示消息](/zh-hans/smart/feedback/alert/)：后台中代替推广条的信息提示
- [卡片](/zh-hans/components/content/card/)：展示栏目中的其他服务
