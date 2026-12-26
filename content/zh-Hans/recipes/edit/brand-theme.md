---
title: "外观设置：品牌色与主题"
description: "网站所有者选择品牌色和主题后可以立即预览，点击“保存”后才会更新网站。"
---

# 外观设置：品牌色与主题

网站所有者选择品牌色，以及浅色、深色或跟随系统的主题，便可立即看到网站预览。只有点击“保存”后更改才会应用到网站；试色期间，访客仍然看到原来的配色。

## 示例

这是 Larena 后台中的“外观”页面。选择“标志色”，右侧预览立即更新，浅色背景自动使用深色文字。按钮下方会提醒你网站尚未更新。点击“保存”应用更改；打开“模拟服务器错误”可以查看保存失败时的状态。

:::example {id="recipes/brand-theme/overview" label="网站外观" preview=sandbox log="sf-input-color-change change" log_console=true log_open=false}
:::

## 适用场景

| 场景 | 做法 |
|:---|:---|
| 网站所有者设置品牌色和主题 | 使用本方案，在“外观”页面提供颜色字段、主题选项和预览 |
| 直接在页头快捷选择颜色 | 使用 `variant="theme"` 的圆形色块选择器，仅显示颜色，不显示标签和主题选项 |
| 访客选择自己的主题与配色 | 在[设置菜单](/zh-hans/smart/navigation/settings/)中提供“主题”和“颜色” |
| 为标签或图表数据系列选色 | 使用普通[颜色字段](/zh-hans/smart/forms/color/) |

## 状态

:::example {id="recipes/brand-theme/states" label="外观设置状态" preview=sandbox}
:::

## 手机端

将第一个示例切换到手机宽度。颜色字段、主题和按钮纵向排列，预览位于下方。颜色选择器以底部面板的形式打开。

## 信息密度

Larena 后台使用紧凑密度；门户的品牌设置页面也可以使用标准密度。

:::example {id="recipes/brand-theme/density" label="标准密度与紧凑密度" preview=sandbox}
:::

## 文案

- 设置标签为“品牌色”和“网站主题”；主题选项为“浅色”“深色”“跟随系统”。
- 为预设颜色命名，例如“SIMAI 蓝”和“标志色”。
- 尚未保存时显示“有未保存的更改，网站仍使用原来的外观”。
- 保存成功后显示“外观已保存，网站已更新”。
- 保存失败时说明访客看到的效果：“网站仍使用原来的颜色，请再次点击‘保存’。”

## 组成

| 部分 | 组件 | 设置 |
|:---|:---|:---|
| 品牌色 | [颜色字段](/zh-hans/smart/forms/color/) | 使用 `variant="brand"`；`swatches` 提供产品色，`target` 指向立即应用主题的预览，`clearable` 可恢复 SIMAI 默认色 |
| 网站主题 | [分段选择器](/zh-hans/smart/actions/segmented/) | “浅色”“深色”“跟随系统”仅更改预览 |
| 预览 | 页面标记 | 页头使用 `--sf-brand` 和 `--sf-on-brand`，封面及按钮使用主题色 |
| 保存 | [按钮](/zh-hans/smart/actions/buttons/) | 主按钮在前；“恢复 SIMAI 默认色”使用 `appearance="ghost"` 和 `scheme="on-surface"`；保存期间设置 `loading` |
| 提醒和结果 | 带 `role="status"` 的状态行 | 放在按钮下方 |
| 错误 | [提示消息](/zh-hans/smart/feedback/alert/) | 设置 `status="error"` |

## 无障碍

键盘导航顺序如下。

1. 按 Tab 移到颜色字段，按 Enter 打开选择器。用方向键浏览预设颜色，用 Enter 选中。按 Escape 关闭并返回原来的焦点。
2. 主题选择器只占一个 Tab 停留点，使用方向键切换选项。
3. 依次到达“保存”和“恢复 SIMAI 默认色”。提醒和保存结果会自动播报。

| 元素 | 屏幕阅读器播报 | 来源 |
|:---|:---|:---|
| 字段 | “品牌色，SIMAI 蓝” | `label` 和 `swatches` 中的颜色名称 |
| 主题 | “网站主题，跟随系统，已选中” | `aria-labelledby` |
| 预览 | “网站预览” | `aria-label` |
| 提醒 | “有未保存的更改……” | `role="status"` |

## 使用建议

:::example {id="recipes/brand-theme/do-dont" label="使用建议" preview=sandbox}
:::

- **立即更新预览，保存后再更新网站。** 用户试色时，访客仍看到原有外观。
- **保持后台原来的配色。** 只给预览应用主题，操作中的后台按钮不会突然变色。
- **让核心选择品牌底色上的文字颜色。** 浅色背景配深色文字，深色背景配白色文字。

## 供 AI 复制的示例

```html
<!-- SIMAI Framework 方案“外观设置：品牌色与主题”，版本 ui-1ed6b6c9a040。
使用规则：
1. 品牌色使用 sf-input-color variant="brand"，提供 label、swatches（带名称的产品色）、target="#<预览元素>" 和 clearable。
2. 网站主题使用带标签的 sf-segmented，选项为“浅色 / 深色 / 跟随系统”。只修改预览上的 theme-dark 或 theme-light 类。
3. 预览立即生效，网站在点击“保存”后才更新。未保存时用 role="status" 提示“有未保存的更改，网站仍使用原来的外观”。
4. 预览的页头使用 --sf-brand 和 --sf-on-brand，避免手动指定品牌背景上的文字颜色。
5. “保存”按钮在前（保存期间设置 loading），“恢复 SIMAI 默认色”使用 appearance="ghost" scheme="on-surface"。按钮间距为 gap-1/3。
6. 保存失败时显示 sf-alert status="error"，保留选择和在线网站原有的样式。
7. 后台使用 data-sf-density="compact"，保留其自身配色。 -->
<div data-sf-density="compact">
  <sf-input-color variant="brand" label="品牌色" name="brand" value="#0b57d0" swatches="#0b57d0|SIMAI 蓝, #e8a33d|标志色" target="#sample" clearable></sf-input-color>
  <sf-segmented aria-label="网站主题" name="theme" value="system" items='[{"value":"light","label":"浅色"},{"value":"dark","label":"深色"},{"value":"system","label":"跟随系统"}]'></sf-segmented>
  <div class="flex flex-wrap gap-1/3">
    <sf-button text="保存"></sf-button>
    <sf-button text="恢复 SIMAI 默认色" appearance="ghost" scheme="on-surface"></sf-button>
  </div>
  <p role="status"></p>
  <div id="sample" aria-label="网站预览">…</div>
</div>
```

## 应用场景

| 产品 | 页面 |
|:---|:---|
| Larena 后台 | 网站的“外观”设置 |
| simai.io 门户 | 组织品牌设置 |

## 另请参阅

- [颜色字段](/zh-hans/smart/forms/color/)：`brand` 和 `theme` 模式
- [设置菜单](/zh-hans/smart/navigation/settings/)：访客自己的主题和配色
- [设置表单](/zh-hans/recipes/edit/settings-form/)：其他网站设置
