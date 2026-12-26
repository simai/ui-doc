:::hero {layout=stage effect=registry-graph effect_theme=dark effect_settings='{"source": "registry-graph", "hrefPattern": "{path}"}' effect_data="data/registry-graph.json"}
# 探索界面开发的无限可能

从设计令牌到智能组件，SIMAI Framework 提供开箱即用的界面构件。通过 CDN 即可引入，无需 npm 或构建步骤。

[5 分钟上手](/zh-hans/guide/introduction/quick-start/)

[浏览组件](/zh-hans/components/)
:::

## 可以构建什么

试用下面的管理后台、聊天界面和编辑器。你可以直接点击和输入，打开标签页时才会加载对应的演示。

:::internal_preview {size=tall title="管理后台、聊天界面和编辑器"}
[打开演示](/demos/home/showcase/)
:::

[在独立页面中打开管理后台](/demos/home/admin/)。管理后台、聊天界面和编辑器使用下方列出的 Pro 许可组件集。SIMAI Framework 本身采用 Apache-2.0 开源许可证。

## 三步上手

1. 从 CDN 引入样式表和脚本。
2. 添加工具类或组件标签。
3. 打开页面，加载器会自动加载页面用到的组件。

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/css/core.min.css">
<script>window.sfPath = 'https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/';</script>
<script src="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/js/core.min.js"></script>

<sf-button text="保存"></sf-button>
```

[快速入门：查看完整页面示例并验证引入是否成功](/zh-hans/guide/introduction/quick-start/)

## 按任务查找文档

:::features
- **[引入框架](/zh-hans/guide/connection/project-setup/)** 通过 CDN 或本地文件引入框架。
- **[组件](/zh-hans/components/)** 用 CSS 类创建按钮、输入框和卡片。
- **[智能组件](/zh-hans/smart/)** 用自带交互行为的标签创建表格、菜单和表单。
- **[布局](/zh-hans/guide/layouts/)** 用区段和内容块搭建页面。
:::

:::features
- **[主题](/zh-hans/guide/colour/themes/)** 使用浅色或深色主题，也可以用一个颜色生成自己的主题。
- **[更新](/zh-hans/guide/connection/updating/)** 锁定版本并查阅变更日志。
- **[组件集](/zh-hans/sets/)** 了解组件集的用途、引入方式、版本和许可。
- **[配合 AI 使用](/zh-hans/guide/standards/ai/)** 获取 `ai.json` 索引和各页面的纯文本版本。
:::

## 组件集

组件集基于 SIMAI Framework，将完成同一类任务所需的智能组件组合在一起。所有组件集、发布版本和包含的组件都可以在[组件集目录](/zh-hans/sets/)中找到。

:::features
- **[管理后台（admin）](/zh-hans/sets/admin/)** 管理菜单、页面框架和通知。Pro 许可 · 网站：[admin.simai.io](https://admin.simai.io/)。
- **[数据视图（view）](/zh-hans/sets/view/)** 表格、记录详情卡、看板、卡片和日历。Pro 许可。
- **[聊天（chat）](/zh-hans/sets/chat/)** 聊天窗口、消息、输入框和会话列表。Pro 许可。
:::

:::features
- **[编辑器（editor）](/zh-hans/sets/editor/)** 在同一编辑器中编辑页面上的各类内容块。Pro 许可。
- **[邮件（mail）](/zh-hans/sets/mail/)** 邮件列表、内容块、结构视图、画布和属性面板。Pro 许可。
- **[图表（chart）](/zh-hans/sets/chart/)** 用图表展示数据。Pro 许可。
- **[特效（effects）](/zh-hans/sets/effects/)** 动态背景。免费 · 网站：[effects.simai.io](https://effects.simai.io/)。
:::

已锁定旧版 `pro` 包的项目可继续使用该包至 2027-03-01，详见 [Pro](/zh-hans/pro/)。

---

**SIMAI Framework** · 版本 `ui-87018fb0417e` ·
[GitHub](https://github.com/simai/ui-source) ·
[报告问题](https://github.com/simai/ui-source/issues) ·
[版本](/zh-hans/guide/connection/versions/) ·
[Apache-2.0](https://github.com/simai/ui-source/blob/main/LICENSE)
