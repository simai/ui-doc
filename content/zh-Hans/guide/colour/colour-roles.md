---
title: "颜色角色"
description: "颜色角色是一种设计令牌，用于标明颜色的用途，并为浅色与深色主题分别关联调色板中的具体色调。"
---

# 颜色角色

颜色角色用名称描述颜色的用途，并为每种主题分别关联调色板中的具体色调。同一份标记因此可以同时适配浅色和深色主题。

## 什么是颜色角色

**颜色角色**是一种设计令牌，通过名称说明颜色的用途，例如主强调色、区域背景、错误背景上的文字或控件边框。角色为每种主题分别关联调色板中的具体色调。

组件和工具类通过角色应用颜色。例如，按钮引用 `--sf-primary`，具体色调由主题决定。

悬停、选中和按下等状态使用专用角色，如 `-hover`、`-active` 和 `-state-*`。普通 CSS 属性或工具类即可应用这些角色，无需在元素上方另外绘制一层。

## 角色、前景角色与容器

每种语义颜色都有一整个**角色系列**。`primary`、`secondary`、`tertiary`、`success`、`warning`、`error` 和 `info` 的系列结构相同。以 `primary` 为例：

| 角色 | 用途 | 浅色主题 | 深色主题 |
|:---|:---|:---|:---|
| `--sf-primary` | 实色填充、强调文字与图标 | 色调 40 | 色调 80 |
| `--sf-primary-hover` / `-active` | 悬停或按下时对应的颜色 | 35 / 30 | 85 / 90 |
| `--sf-on-primary` | `--sf-primary` 上的文字和图标 | 白色 | 色调 20 |
| `--sf-primary-container` | 采用角色色调的柔和色块 | 色调 50，12 % | 色调 50，24% |
| `--sf-primary-container-hover` / `-active` | 悬停或按下时的色块 | 16 % / 20 % | 28 % / 32 % |
| `--sf-on-primary-container` | 色块上的文字与图标 | 色调 10 | 色调 90 |
| `--sf-on-primary-container-graphic` | 色块上的大型图形 | 色调 50 | 色调 60 |
| `--sf-primary-state-hover` / `-select` / `-active` | 状态层位于任何表面之上 | 色调 50：4 / 8 / 12 % | 色调 90：4 / 8 / 12 % |
| `--sf-primary-container-strong` | 采用角色色调的高强度薄罩 | 色调 50，24% | 色调 90，24% |
| `--sf-primary-outline` | 采用角色色调的边框 | 色调 50 | 色调 60 |

系统规则：

- **背景与内容成对使用。** 在 `--sf-primary` 上使用 `--sf-on-primary`，在 `--sf-primary-container` 上使用 `--sf-on-primary-container`。这些组合在两种主题中都有足够的对比度。混用其他组合（如在 `--sf-primary` 上使用 `--sf-on-surface`）可能在一种主题中可读，在另一种主题中难以辨认。
- **实色角色和容器是同一颜色的两种强度。** 实色填充突出屏幕上最重要的操作；容器用于较柔和的元素，例如色调按钮、状态标签或选中的行。
- **容器是半透明的。** 角色容器将色调 50 与下方表面混合，因此能在白色页面、灰色背景和浮起面板上保持相近的视觉强度（见[透明度](/zh-hans/guide/colour/transparency/)）。
- **深色主题并非简单的反色。** 在深色主题中，角色的饱和度更亮（80级灰度），而文字则更暗（20级灰度）。正是灰度方案让深色主题具备可读性。

以按钮为例，可以看到组件如何使用角色：

| 按钮样式 | 背景 | 文本和图标 |
|:---|:---|:---|
| 实色填充（`default`） | `--sf-primary` | `--sf-on-primary` |
| 色调（`tonal`） | `--sf-primary-container` | `--sf-on-primary-container` |
| 轮廓（`outline`）和 `ghost` | 透明的 | `--sf-primary` |
| 禁用的实色或色调按钮 | `--sf-surface-disabled` | `--sf-on-surface-disabled` |

组件的 `scheme` 设置用于选择角色系列（见[组件设置](/zh-hans/guide/components/settings/#组件的通用设置)）。`scheme="primary"` 选择 primary 系列，`scheme="on-surface"` 使用中性内容色。

以下色样使用当前发行版的变量。可在文档设置中切换浅色与深色主题：每张卡片的背景和文字都会自动更新，因为它们引用的是角色。

:::example {label="配对"}
```html
<div class="sf-doc-color-role-grid">
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-primary); --sf-doc-role-color: var(--sf-on-primary)">
        <strong>Primary</strong>
        <code>--sf-primary / --sf-on-primary</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-secondary); --sf-doc-role-color: var(--sf-on-secondary)">
        <strong>Secondary</strong>
        <code>--sf-secondary / --sf-on-secondary</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-tertiary); --sf-doc-role-color: var(--sf-on-tertiary)">
        <strong>Tertiary</strong>
        <code>--sf-tertiary / --sf-on-tertiary</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-info); --sf-doc-role-color: var(--sf-on-info)">
        <strong>Info</strong>
        <code>--sf-info / --sf-on-info</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-success); --sf-doc-role-color: var(--sf-on-success)">
        <strong>Success</strong>
        <code>--sf-success / --sf-on-success</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-warning); --sf-doc-role-color: var(--sf-on-warning)">
        <strong>Warning</strong>
        <code>--sf-warning / --sf-on-warning</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-error); --sf-doc-role-color: var(--sf-on-error)">
        <strong>Error</strong>
        <code>--sf-error / --sf-on-error</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-surface-page); --sf-doc-role-color: var(--sf-on-surface)">
        <strong>Surface 0</strong>
        <code>--sf-surface-page / --sf-on-surface</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-surface-container); --sf-doc-role-color: var(--sf-on-surface)">
        <strong>Surface Container</strong>
        <code>--sf-surface-container / --sf-on-surface</code>
    </div>
    <div class="sf-doc-color-role" style="--sf-doc-role-background: var(--sf-surface-inverse); --sf-doc-role-color: var(--sf-on-surface-inverse)">
        <strong>Surface Inverse</strong>
        <code>--sf-surface-inverse / --sf-on-surface-inverse</code>
    </div>
</div>
```
```css
.sf-doc-color-role-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(13rem, 1fr));
  gap: 1rem;
}

.sf-doc-color-role {
  display: grid;
  gap: .5rem;
  padding: 1.25rem;
  border-radius: 1rem;
  color: var(--sf-doc-role-color);
  background: var(--sf-doc-role-background);
}

.sf-doc-color-role code {
  color: inherit;
  overflow-wrap: anywhere;
}
```
:::

## 强调色角色

- **Primary** 是主要强调色，用于最重要的操作或选中状态。每个屏幕建议只突出一两个主强调元素，以便用户能辨认重点。
- **次级** — 与 primary 相邻的柔和变体，适用于频繁出现的元素：菜单项、标签页、列表中的按钮等。
- **三级** — 与主色形成对比的强调色：突出与主要设计相区别的部分，不与主功能冲突。该色用于已访问链接和代码背景。

三个强调点提供层级关系：主要 — primary，常见 — secondary，特殊 — tertiary。

示意图展示了界面中 primary 角色及其配对 on-primary 的位置：

![primary 用于主要按钮、选中标签页和自己发送的聊天消息](/zh-hans/guide/colour/assets/role-primary-usage.png){ratio=auto fit=contain}

## 状态颜色角色

- **Info**：信息提示。
- **Success**：操作成功。
- **Warning**：需要关注的警告。
- **Error**：错误或危险操作。

状态色的组织方式与强调色相同（见[角色、前景角色与容器](#角色-前景角色与容器)）。它们对应组件 `status` 设置的 `info`、`success`、`warning` 和 `error` 值（见[组件设置](/zh-hans/guide/components/settings/#组件的通用设置)）。`neutral` 状态使用中性色系列 `--sf-neutral`、`--sf-on-neutral` 和 `--sf-neutral-container`。

状态调色板使用固定色相。[品牌色](/zh-hans/smart/forms/color/#品牌色)会改变强调色与中性色调色板，而 `info`、`success`、`warning` 和 `error` 保持原色。它们从静态调色板取色，例如 `info` 使用蓝色 `--sf-blue-50`，所以无论品牌色如何变化，信息提示都保持蓝色。

状态色传达信息。错误状态应完整应用错误角色，包括红色边框、红色错误消息和红色图标。错误图标显示为中性灰色属于缺陷，契约测试会检查这一点。

以下示例展示状态实色、状态容器和对应边框在界面中的用途。

![error 用于输入错误提示、删除按钮和错误通知](/zh-hans/guide/colour/assets/role-error-usage.png){ratio=auto fit=contain}

![warning 用于折扣标签、警告通知和电池电量指示器](/zh-hans/guide/colour/assets/role-warning-usage.png){ratio=auto fit=contain}

![success 用于在线状态、付款确认和更新成功通知](/zh-hans/guide/colour/assets/role-success-usage.png){ratio=auto fit=contain}

## 表面及其内容

**表面**（`surface`）为页面、区域和面板提供中性背景。如何为各位置选择背景见[背景](/zh-hans/guide/colour/surfaces/)，下面列出具体角色。

| 角色 | 用途 |
|:---|:---|
| `--sf-surface-page`, `--sf-surface-area` | 页面及其相邻的区域。页面在浅色主题下为白色，在深色主题下为最深的颜色 |
| `--sf-surface-card`, `--sf-surface-raised`, `--sf-surface-popup`, `--sf-surface-popup-nested` | 页面上方区域：卡片、提升、弹出及嵌套弹出。在浅色主题中为页面本身，在深色主题中每级更明亮一些。 |
| `--sf-surface-2` … `--sf-surface-5` | 构成深色主题各位置的中性色刻度。组件引用位置角色，而不直接引用刻度 |
| `--sf-surface-container` (+ `-hover`, `-active`) | 半透明中性色块：填充式字段、无强调色的色调按钮 |
| `--sf-surface-inverse` | 反色表面：浅色主题中为深色，深色主题中为浅色（用于工具提示和浮动通知） |
| `--sf-surface-veil` | 轻薄遮罩：黑色或白色，8% 不透明度。窗口和抽屉下方则使用 `--sf-scrim-color` 遮罩 |
| `--sf-on-surface` | 主要文本和图标 |
| `--sf-on-surface-hover` / `-active` | 主要文本在悬停/点击时 |
| `--sf-on-surface-variant` | 辅助文本和辅助图标 |
| `--sf-on-surface-container-variant` | `--sf-surface-container` 色块上的辅助文字。带有色块的组件会自动设置此角色 |
| `--sf-on-surface-muted` | 更弱的等级，仅用于禁用元素和装饰 |
| `--sf-on-surface-inverse` | 反面表面的文字 |

后缀为 `-fixed` 的角色（`--sf-on-surface-fixed`、`--sf-surface-inverse-fixed`、`--sf-on-surface-inverse-fixed`）在切换主题时保持不变，适用于两种主题中需要始终呈现同一外观的元素。

表面层次执行两种不同的任务。

*屏幕区域* 在布局时确定且不会改变。 规则：**区域距离页面主要内容越近，其表面距离页面就越近。**

| 区域 | 表面 |
|:---|:---|
| 工作区 | `--sf-surface-page` |
| 辅助面板：列表，侧边栏 | `--sf-surface-area` |
| 界面外壳：图标栏、导航轨 | `--sf-surface-area` 和 线条 `--sf-outline-variant` |

区域中的卡片使用 `--sf-surface-card` 背景和 `--sf-outline-variant` 边缘。卡片中的嵌套卡片仅保留边缘，沿用外层背景。这样，辅助文字在每一级嵌套中都能达到对比度阈值。

示例展示了三个区域、页面中的卡片以及位于其上的弹出菜单：

:::example {id="guide/fundamentals/surfaces" label="布局中的表面"}
:::

在深色主题中，页面使用最暗的颜色，旁侧区域比页面亮一级；上层表面则随高度逐级变亮。

*悬浮层级*随状态而变，例如菜单弹出或模态窗口打开时。各层级都配有对应的[表面与阴影](/zh-hans/guide/colour/elevation/)。`--sf-surface-2` 至 `--sf-surface-5` 用于构建深色主题的各个表面，请勿将这些刻度直接分配给布局区域。

![surface 角色用于商品目录的页面背景和卡片、键盘区域以及搜索结果列表](/zh-hans/guide/colour/assets/role-surface-usage.png){ratio=auto fit=contain}

**内容的三种文字强度。** `on-surface` 用于主要文字，`variant` 用于说明，`muted` 仅用于禁用或纯装饰内容。`muted` 在浅色主题中的对比度约为 3.2:1，在深色主题中约为 2.9:1，对文字和传达信息的图形都不足。契约测试会检查标签、提示、占位符和图标是否避开该角色。框架没有 `muted` 文字颜色工具类，请使用 `color-on-surface` 或 `color-on-surface-variant`（见[文字颜色](/zh-hans/utilities/text-formatting/text-color/)）。

**色块上的辅助文字。** 半透明的 `--sf-surface-container` 色块在深色主题中比下方背景更亮，常规辅助文字无法达到 4.5:1 的对比度。因此，色块上的文字有专用角色 `--sf-on-surface-container-variant`。标签、显示姓名首字母的头像、通知、手风琴、输入框、按键和浮动提示等组件会自动设置这个角色，在其内部使用 `var(--sf-on-surface-variant)` 就能得到正确的值。`bg-surface-container` 工具类与位置类 `bg-surface-card`、`bg-surface-popup` 一样，会自动为元素内的辅助文字设置合适的角色。如果在自己的 CSS 中设置色块，请像处理浮起表面一样覆盖文字角色：

```css
.project-chip {
  background: var(--sf-surface-container);
  --sf-on-surface-variant: var(--sf-on-surface-container-variant);
}
```

### 纸面与凹槽

界面内的文档（例如邮件、网页或打印布局）使用两种专用角色。

| 角色 | 浅色主题 | 深色主题 | 用于什么 |
|:---|:---|:---|:---|
| `--sf-paper` | 白色 | 白色 | 承载文档内容的纸面 |
| `--sf-on-paper` | `neutral-10` | `neutral-10` | 位于纸面上但不属于文档本身的文字 |
| `--sf-surface-well` | `neutral-95` | `neutral-5` | 画布或纸面周围的凹陷区域 |
| `--sf-paper-primary` | `primary-40` | `primary-40` | 纸面上的选中边框和其他编辑器标记 |
| `--sf-paper-outline` | `neutral-50` | `neutral-50` | 纸面上的悬停轮廓 |
| `--sf-paper-hover` | `primary-50`, 4 % | `primary-50`, 4 % | 鼠标悬停时块的高亮效果 |
| `--sf-paper-select` | `primary-50`, 8 % | `primary-50`, 8 % | 选中区块的高亮显示 |

**纸面不随主题变化。** 文档自身的颜色通常按白纸设计，因此即使在深色主题中，也保持纸白字深。`--sf-on-paper` 与 `--sf-paper` 在两种主题下的对比度均为 17.2:1。纸面专供文档使用；界面控件不应放在其上，界面文字仍使用 `--sf-on-surface`。

**凹槽在视觉上向内凹陷。** 在浅色主题中，它比 `--sf-surface-area` 区域低一级，白色纸面通过 `--sf-shadow-raised` 浮起阴影与凹槽区分。在深色主题中，凹槽采用最暗层级，纸面自然突出。凹槽上的文字（如预览宽度说明）使用常规的 `--sf-on-surface` 和 `--sf-on-surface-variant` 角色。

```html
<div style="background: var(--sf-surface-well); padding: var(--sf-space-3)">
  <iframe title="邮件预览" style="background: var(--sf-paper); box-shadow: var(--sf-shadow-raised)"></iframe>
</div>
```

**纸面上的标记始终使用浅色主题的颜色。** 编辑器在纸面上绘制选中区块的边框、悬停轮廓和高亮。如果直接使用深色界面的角色，就会把浅色标记画在白纸上。因此，两种主题中的四个 `--sf-paper-*` 角色都取浅色主题的值。`--sf-paper-primary` 在纸面上的对比度为 6.5:1，`--sf-paper-outline` 超过 3:1。这些角色可用于任何位置，包括宿主页面覆盖在 `iframe` 上方的层。在纸面内部使用 `class="theme-light"` 可将所有角色（包括控件）切换为浅色主题。

```js
// 宿主页面的叠加层在纸面上标记选中的区块。
mark.style.outline = '2px solid var(--sf-paper-primary)';
mark.style.background = 'var(--sf-paper-select)';
```

## 交互角色

元素的状态由角色表示。样式取决于元素是否具有自身的填充。

**带填充色的元素**通过改变填充色来表达状态：`--sf-primary` → `--sf-primary-hover` → `--sf-primary-active`。容器则使用 `-container-hover` 和 `-container-active`。

**该元素无填充**（菜单项、表格行、轮廓按钮）—— 此状态会在表面之上叠加一个半透明层：

| 角色 | 状态 |
|:---|:---|
| `--sf-{role}-state-hover` | 悬停 |
| `--sf-{role}-state-select` | 集合中的标记元素：带复选框的行，可拖动 |
| `--sf-{role}-state-active` | 按下 |

半透明状态层会与下方表面混合，因此可用于任意表面。中性元素使用 `--sf-surface-state-*` 系列实现相同效果。选中项和当前项（如菜单项、胶囊形标签页或选中的标签）在所有组件中都使用背景 `--sf-primary-container` 和前景 `--sf-on-primary-container`（见[背景](/zh-hans/guide/colour/surfaces/#选中项与当前项)）。

## 边框

中性边界有**两种角色，每种角色职责不同**。

- **`--sf-outline`** 用于标明用户需要**找到**的控件的边界，例如单行与多行输入框、下拉列表、复选框、单选按钮、开关和轮廓按钮。边框与表面的对比度至少应达 **3:1**（见[对比度](/zh-hans/guide/colour/contrast/)）。
- **`--sf-outline-variant`** 用于**区域**的边缘和内部线条，例如面板、卡片、表格和行之间的边界。这些线条用于分隔空间，无需引导用户找到可操作元素。因此，该角色的对比度较低（约 1.3:1 和 1.9:1），不适合作为控件边框。

控件通过**改变边框颜色**表达状态。悬停使用 `--sf-primary`，焦点使用 `--sf-focus` 焦点环（见[焦点](/zh-hans/guide/size-and-type/focus/)），错误使用 `--sf-error`，禁用使用 `--sf-outline-disabled`。下例为输入框的实现：

```css
--sf-input-field--border-color: var(--sf-outline);          /* 默认 */
--sf-input-field--border-color: var(--sf-primary);          /* 悬停 */
--sf-input-field--border-color: var(--sf-error);            /* 错误 */
--sf-input-field--border-color: var(--sf-outline-disabled); /* 禁用 */
```

彩色边框 `--sf-{role}-outline`（如 `--sf-primary-outline`、`--sf-error-outline`）在浅色主题使用色调 50，在深色主题使用色调 60。

已填充的控件（色调按钮、填充区域）没有边框：通过填充、固定标签和状态来识别。

控件边框的对比度接近 3:1 的阈值（浅色主题为 3.1:1，深色主题为 4.1:1）。如果产品需要更鲜明的边框，可在项目 CSS 中覆盖一个角色，同时调整所有控件：

```css
@layer project {
  .theme-light,
  .theme-dark {
    --sf-outline: light-dark(var(--sf-neutral-50), var(--sf-neutral-60));
  }
}
```

## 禁用状态

| 角色 | 用途 |
|:---|:---|
| `--sf-surface-disabled` | 禁用元素的填充 |
| `--sf-on-surface-disabled` | 禁用元素的文字和图标 |
| `--sf-outline-disabled` | 禁用元素的边框 |

从可交互状态转为禁用状态时使用统一映射：任意填充（`primary`、`primary-container`）转为 `surface-disabled`；任意前景（`on-primary`、`on-primary-container`）转为 `on-surface-disabled`；任意边框转为 `outline-disabled`。

规则：

1. **禁用状态优先于开启或选中状态。** 已勾选的复选框、选中的单选按钮和开启的开关通常使用 primary。禁用后必须优先使用禁用角色，否则无法区分已锁定的勾选项与仍可取消的勾选项。
2. **`--sf-surface-disabled` 用于填充，不能用作文字颜色。** 12% 的不透明度足以区分背景，却不足以显示文字。禁用元素的标签和图标使用 `--sf-on-surface-disabled`。
3. **禁用边框弱于激活边框**，但依然可见。无边框的控件会失去形状，而不仅仅是可访问性。

![禁用角色用于目录中不可用的按钮、购物车中下架的商品和未启用的提交按钮](/zh-hans/guide/colour/assets/role-disable-usage.png){ratio=auto fit=contain}

WCAG 对禁用控件不强制要求对比度，但框架仍保持其标签可读：浅色主题约为 3.1:1，深色主题约为 4.1:1。这样，用户仍然可以辨认已锁定的复选框中的勾号，理解该字段的值。

## 辅助角色

- **链接** — `--sf-link` 及其状态 `-hover`、`-active`、`-visited`。链接采用 primary 色调，已访问状态则为 tertiary 色调。
- **焦点。** `--sf-focus` 是焦点环颜色，在浅色主题中取 `--sf-primary-50`，深色主题中取 `--sf-primary-90`，因此更改 `primary` 调色板时焦点环也会随之变化。焦点指示器需要至少 3:1 的对比度，半透明边线无法保证达到该阈值，因此焦点环使用实色。其宽度、间距与绘制规则见[焦点](/zh-hans/guide/size-and-type/focus/)。
- **Mark** — `--sf-mark`，文本片段的高亮（搜索结果、标注）。半透明黄色：使用色调 `yellow` 的 50 级，透明度为 24%（在深色主题下为 90 级）。
- **Code**：`--sf-code` 用作代码片段背景，采用半透明的 tertiary 色调。

![focus 用于表单字段的焦点环，mark 用于高亮正文和搜索结果中匹配的词](/zh-hans/guide/colour/assets/role-focus-mark-usage.png){ratio=auto fit=contain}

## 图标颜色的三种角色

图标与文字并排显示，因此其颜色强度也与文字对应。图标只使用三种角色：

| 角色 | 什么时候 |
|:---|:---|
| `--sf-on-surface` | 图标承载的意义与文本同等重要：在标题、菜单项、操作按钮中。 |
| `--sf-on-surface-variant` | 辅助图标：拖动手柄、关闭、设置、提示和排序箭头 |
| `--sf-on-surface-disabled` | 元素已禁用 |

有色控件内的图标使用控件自身的文字色，例如实色按钮中的 `--sf-on-primary` 或错误字段中的 `--sf-error`。控件外的强调或状态图标使用实色角色（如 `--sf-primary`、`--sf-error`），对应角色表中的强调文字和图标颜色。

不允许：

- `--sf-on-surface-muted` — 太浅，不适合用于重要图形；
- `--sf-outline`、`--sf-outline-variant`、`--sf-outline-disabled` 是边框角色。若用作图标颜色，主题调整边框时也会意外改变图标。

在没有特别说明的情况下，图标采用 `currentColor` — 文字周围的文本颜色。在项目布局中，图标颜色通过图标本身或其父元素上的颜色工具类来定义：

```html
<div class="my-card-actions color-on-surface-variant">…</div>
```

图标规则声明在 `sf.base` 层中，因此可以在图标上应用 `color-*` 工具类。组件通过内部变量 `--sf-icon--color` 传递图标颜色，此变量不应由项目设置。

### 品牌标志与内联 SVG

页眉中的标志与品牌图形不属于图标，但单色标志可以用相同的角色着色。直接在 `<svg>` 或其子元素上使用 `fill-*` 和 `stroke-*` 工具类设置填充与描边（见[填充颜色](/zh-hans/utilities/svg/svg-fill-color/)），例如强调标志用 `fill-primary`，中性标志用 `fill-on-surface`。标志就会随主题切换颜色。

```html
<a href="/" aria-label="首页">
  <svg class="svg-3 fill-primary" viewBox="0 0 24 24" aria-hidden="true">…</svg>
</a>
```

另一种方法是 `fill="currentColor"`（或 `stroke="currentColor"`）在 SVG 中，以及在符号或其链接周围使用颜色工具类 `color-*`：符号采用文本颜色。

多色标志保留品牌自身的颜色。请在两种主题的背景上分别检查其对比度。社交平台标志可使用[品牌填充色](/zh-hans/utilities/svg/svg-fill-brand/)工具类。

## 另请参阅

- [透明度](/zh-hans/guide/colour/transparency/)：角色的不透明度等级。
- [所有变量](/zh-hans/guide/colour/all-tokens/) — 两种主题中的角色值；
- [对比](/zh-hans/guide/colour/contrast/) — 角色之间的对比；
- [聚焦](/zh-hans/guide/size-and-type/focus/) — 聚焦环；
- [设置：组件通用语言](/zh-hans/guide/components/settings/#组件的通用设置) — 设置 `scheme` 和 `status`。
