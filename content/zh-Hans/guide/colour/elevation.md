---
title: "表面与阴影"
description: "四种位置分别使用不同的表面和阴影，区分贴在页面上的元素、略微浮起的元素、弹出层和带遮罩的模态窗口。"
---

# 表面与阴影

阴影表明元素相对于页面的位置：贴在页面上、略微浮起、弹出在页面上方，或在关闭前阻止用户操作底层页面。框架为这四种位置分别提供了专用的表面和阴影。组件统一从这四种阴影中选择，因此各产品和两种主题下的同一层级都有一致的表现。各位置的背景及其叠加层见[背景](/zh-hans/guide/colour/surfaces/)。

## 四种悬浮层级

| 位置 | 阴影 | 表面 | 使用场景 |
|:---|:---|:---|:---|
| 页面上 | `--sf-shadow-flat`：无阴影，以 `--sf-outline-variant` 线条标出边缘 | `--sf-surface-page`, `--sf-surface-area`, `--sf-surface-card` | 页面、区域和静止卡片 |
| 略微浮起 | `--sf-shadow-raised` | `--sf-surface-raised` | 悬停时的链接卡片、内容在其下方滚动时的网站页眉、滑块手柄、选中分段的底色 |
| 弹出 | `--sf-shadow-overlay` | `--sf-surface-popup` | 下拉列表、菜单、上下文菜单、弹出框、工具提示、日历和通知 |
| 模态窗口 | `--sf-shadow-modal` | `--sf-surface-popup` | 对话框和抽屉，始终位于遮罩之上 |

阴影的偏移量和模糊半径采用尺寸刻度：

| 阴影 | 短阴影（主阴影） | 宽阴影（漫射阴影） |
|:---|:---|:---|
| `--sf-shadow-raised` | `0 1px 2px` | `0 2px 8px` |
| `--sf-shadow-overlay` | `0 2px 4px` | `0 8px 16px` |
| `--sf-shadow-modal` | `0 4px 8px` | `0 16px 32px` |

层级越高，阴影延伸得越远，边缘也越柔和。这四个层级在人眼看来区别清晰；分得更细就不易辨认。

## 两种阴影颜色

每种阴影由两层构成，各自使用[透明度刻度](/zh-hans/guide/colour/transparency/)中不同不透明度的黑色：

| 颜色 | 浅色主题 | 深色主题 | 效果 |
|:---|:---|:---|:---|
| `--sf-shadow-key-color` | 黑色，16% | 黑色，28% | 紧贴元素下方的短而深的边缘 |
| `--sf-shadow-ambient-color` | 黑色，8% | 无 | 向外扩散的柔和阴影 |

深色主题中的页面接近黑色，漫射阴影难以辨认，因此省略该层阴影，改由表面表达层级：从卡片到略微浮起的元素，再到弹出层，表面逐级变亮。位于页面上方的元素应同时使用**本层级的阴影和表面**。

阴影使用中性色。彩色光晕容易被识别为焦点或状态提示，因此框架用[焦点环](/zh-hans/utilities/outline/ring/)表示焦点，用元素自身的颜色表示状态。

## 遮罩

模态窗口和抽屉打开时，用户无法操作下方的页面。`--sf-scrim-color` 遮罩用于表达这一点，两种主题均使用黑色、64% 不透明度。窗口通过遮罩与页面分隔，因此直接使用 `--sf-shadow-modal`，无需再定义更深的专用阴影。

## 组件对应的层级

| 位置 | 组件 |
|:---|:---|
| 页面上 | 静止卡片、页面顶部的网站页眉、后台管理菜单的底栏（用分隔线划分） |
| 略微浮起 | 悬停时的链接卡片和按钮卡片、滚动时的网站页眉、分段选择器的选中色块、分页栏、排序列表中的插入按钮、轮播的箭头与圆点、范围滑块的手柄和强调徽标 |
| 弹出 | 工具提示、弹出框、下拉列表、子菜单、上下文菜单、国家或地区代码选择器、日历、通知、目录、帮助标记、个人资料选择器、搜索、可搜索输入框、信息流导航、浮动编辑器和范围滑块的数值提示 |
| 模态窗口 | 对话框（`sf-modal`）、抽屉（`sf-drawer`）、移动端页眉面板和组合编辑器抽屉 |

## 用法

一个工具类即可设置对应层级的阴影：[`shadow-flat`、`shadow-raised`、`shadow-overlay`、`shadow-modal`](/zh-hans/utilities/shadows/element-shadow/)。[投影](/zh-hans/utilities/shadows/drop-shadow/)工具类也使用相同的层级名称。[`bg-surface-card`、`bg-surface-popup`、`bg-surface-popup-nested`](/zh-hans/utilities/background/background-color/) 可同时设置背景与相应的辅助文字颜色。将背景类与阴影类配对，例如 `bg-surface-popup shadow-overlay`。旧的 [`elevation-N`](/zh-hans/utilities/shadows/elevation/) 类可用至 2027-01-01。

自定义样式应配对使用同一层级的阴影和表面：

```css
.project-popup {
  background: var(--sf-surface-popup);
  box-shadow: var(--sf-shadow-overlay);
  --sf-on-surface-variant: var(--sf-on-surface-popup-variant);
}

.project-tile:hover {
  background: var(--sf-surface-raised);
  box-shadow: var(--sf-shadow-raised);
}
```

规则：

- 组件只选择四种预设阴影之一，不自行使用 `rgb()`、`color-mix` 或自定义偏移值。
- 位于页面普通文档流中的卡片以 `--sf-outline-variant` 分隔边缘。仅可点击的链接卡片在悬停时显示阴影。
- 模态窗口和抽屉始终在遮罩上方打开。

## 在主题中设置

在主题类上设置两种阴影颜色，即可调整整个阴影系统，无需修改组件。例如，可这样让浅色主题中的阴影更柔和：

```css
@layer project {
  .theme-light,
  .theme-dark {
    --sf-shadow-key-color: light-dark(var(--sf-black--alfa-12), var(--sf-black--alfa-28));
  }
}
```

也可以完整覆盖某一层级的阴影；该层级的所有组件都会使用新值：

```css
@layer project {
  .theme-light,
  .theme-dark {
    --sf-shadow-overlay: 0 var(--sf-a2) var(--sf-a8) var(--sf-shadow-key-color);
  }
}
```

## 另请参阅

- [背景](/zh-hans/guide/colour/surfaces/)：五种背景位置、叠加层、选中项和状态。
- [表面及其内容](/zh-hans/guide/colour/colour-roles/#表面及其内容)：表面角色。
- [中性色角色的对比度](/zh-hans/guide/colour/contrast/#中性色角色的对比度)：浮起表面上辅助文字的对比度。
- [页面上方的层级](/zh-hans/guide/size-and-type/borders-and-radii/#悬浮层级)：为各元素选择层级。
- [元素阴影](/zh-hans/utilities/shadows/element-shadow/)和[背景色](/zh-hans/utilities/background/background-color/)：目录中的工具类。旧工具类见[悬浮层级](/zh-hans/utilities/shadows/elevation/)。
- [自定义项目主题](/zh-hans/guide/colour/themes/#自定义项目主题)：在项目中调整阴影。
