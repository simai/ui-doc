---
title: "代码高亮"
description: "高亮代码块中的语法并添加包含语言和复制功能的面板。"
profile: reference
---

# 代码高亮

:badge[sf-highlight]{variant=outline scheme=on-surface size=1/2} :badge[1.11.0]{variant=outline scheme=on-surface size=1/2}

代码高亮为 `pre code` 区块中的语法着色，并提供带工具栏的代码区域，其中包含语言名称和复制按钮。适用于文档和开发者界面中的代码示例。正文中的简短标识符仍应使用普通 `code` 元素。

## 示例

:::example {id="components/highlight/overview" label="带语法高亮的代码块"}
:::

## 标记结构

上方示例展示了最简标记：`<pre><code data-lang="html">` 包含代码文本。脚本会自动为其构建外壳 `sf-highlight sf-code-surface`、面板和滚动功能；无需手动编写。

- 语言指定 `data-lang` 或类 `language-*` 在 `code` 中。集合包含：`xml`（即 `html`），`css`，`scss`，`javascript`（`js`），`typescript`（`ts`），`json`，`bash`（`sh`，`shell`），`php`，`python`，`sql`，`yaml`（`yml`），`markdown`（`md`），`blade`，`dotenv`（`env`），`1c` 和 `plaintext`（`text`）。
- 脚本会删除代码开头和结尾的空格和空行。
- `code` 内部代码请用 `&lt;` 替代 `<`。
- 块水平滚动，不会换行长字符串，直到用户在面板中启用换行按钮；代码始终从左到右，即使在从右到左排版的页面上也是如此。

## 变体

### 面板

`data-chrome` 在 `code` 或其外壳上显示代码上方的面板：`auto`（默认）—— 语言名称和复制按钮；`none`为仅代码，适用于文本内的短片段；`static`为无面板且无滚动包裹，当页面自行提供时使用。对于块 `static`，框架不提供滚动或焦点：通过键盘阅读长字符串是可能的，但前提是页面必须为块 `tabindex="0"` 自行提供滚动功能，如示例所示。

:::example {id="components/highlight/chrome" label="带面板的块和不带面板的块"}
:::

### 文件名

`data-title` 在 `code`、`pre` 或外壳上，将文件名置于面板中以替代语言名称；高亮仍按 `data-lang` 进行。对于终端模块（`sf-highlight--terminal`），文件名将取代其标签，图标保持不变。

:::example {id="components/highlight/title" label="面板中的文件名"}
:::

### 长行字符串换行

在复制按钮旁边，面板会显示移动按钮：它可切换区块的滚动方式（默认为横向滚动）与长行换行。页面区块上无需额外添加此开关。

`data-wrap="true"` 在区块外壳中启用自动换行，`data-wrap-control="none"` 完全移除按钮——适用于换行不合适的区块。按下按钮会通过 `aria-pressed` 进行反馈，其名称可在 `data-wrap-label` 中自定义。

:::example {id="components/highlight/wrap" label="长行字符串换行"}
:::

### 行号

`data-lines` 在 `code` 中对行进行编号：每行变为一组，其中编号位于其对应的列中，而代码则位于其旁边。`data-lines="false"` 关闭编号功能。编号从 1 开始；`data-start` 设置第一行的编号，以便长文件中的片段能显示其真实的行号。编号不会与代码一同突出显示：被选中和复制的片段仅包含代码。

:::example {id="components/highlight/line-numbers" label="行号"}
:::

### 语言

语言集合中的语言将根据其语法进行高亮显示。如果语言不在集合中或未指定，则代码将以普通文本形式输出，无高亮，且面板将显示`data-lang`中指定的名称。外壳的`data-highlight-state`属性将取值`ready`和`unsupported`。

:::example {id="components/highlight/fallback" label="知名与未知语言"}
:::

## 无障碍

- 复制按钮在页面语言中显示为「复制代码」，结果会读取隐藏的状态区域。其提示文字由`data-copy-label`和`data-copy-success`在`code`或外壳上定义。
- 滚动区域可通过键盘获取焦点：使用方向键可以阅读长行内容。
- 行号对辅助技术是不可见的：该代码在没有它们的情况下也会被读取。
- 不要仅通过高亮颜色来传递含义：代码在没有高亮的情况下也能被阅读。
- 在高对比模式下，表面会获得系统文本颜色的边框。

## JavaScript

脚本在页面加载时会高亮区块 `pre code`，以及之后添加的区块。对象 `SF.Highlight` 提供两种功能：

- `SF.Highlight.highlight(code)`为高亮一个元素 `code`，如果它尚未被高亮；返回与 `true` 的承诺。
- `SF.Highlight.refresh(target, source)`为重新高亮 `target` 内部的所有区块；如果传入字符串 `source`，则将其作为新代码文本。返回包含区块列表的承诺。

```js
const block = document.querySelector('#snippet');
await SF.Highlight.refresh(block, 'const total = price * count;');
```

组件不会发送事件。高亮引擎以 `window.hljs` 的形式提供；组件以 `hljs` 的名称注册它，且 `SF.Loader.ready('hljs', callback)` 在注册时调用函数。`SF.Loader` 出现在事件 `sf-loader-init` 上于 `window`。

## 类名

**`sf-highlight`**

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-highlight` |
| 组成部分 | `sf-highlight__head`, `sf-highlight__language`, `sf-highlight__language-text`, `sf-highlight__status`, `sf-highlight__wrap`, `sf-highlight__wrap-toggle` |
| 修饰类 | `sf-highlight--terminal`, `sf-highlight--wrap` |

**`sf-code-surface`**

| 类别 | 类名 |
| :--- | :--- |
| 区块 | `sf-code-surface` |
| 组成部分 | `sf-code-surface__scroll` |

类名和变量取自当前版本的 CSS，并随版本同步更新。

## 变量

### 配置

以下变量用于配置组件。变量名称保持稳定，与属性一样，重命名或删除前会在变更日志中提前公告。Framework 不会为它们赋值，因此可以直接在组件上（`.sf-code-surface`）或任意祖先元素上设置。它们控制默认外观，悬停、聚焦、按下、禁用和错误等状态会覆盖默认样式，保持清晰可辨。

| 变量 | 作用 | 默认值 |
| :--- | :--- | :--- |
| `--sf-highlight-radius` | 代码块的圆角。其所在宿主（例如，聊天消息中的代码块）的拥有者会设定其圆角。 | `var(--sf-radius--surface)` |
| `--sf-highlight-background-color` | 在标题和代码块下方填充代码块。 | `var(--sf-surface-container)` |
| `--sf-highlight-color` | 代码块中文字颜色，当某段代码没有指定自身颜色时。 | `var(--sf-on-surface)` |
| `--sf-highlight-border-color` | 块的边框颜色和其标题栏下方线条的颜色。 | `var(--sf-outline-variant)` |
| `--sf-highlight-border-width` | 块的边框和其标题行下线条的厚度。 | `var(--sf-px)` |

```css
.sf-code-surface {
  --sf-highlight-radius: 0;
}
```

## 另请参阅

- [复制](/zh-hans/components/actions/clipboard/)
- [文档](/zh-hans/components/content/doc/)
- 食谱：[“复制”](/zh-hans/recipes/notify/copy/)
