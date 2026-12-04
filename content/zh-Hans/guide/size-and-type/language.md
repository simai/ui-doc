---
title: "界面语言"
description: "框架组件会自动提供按钮的无障碍名称、默认标签和消息等文本。"
---

# 界面语言

按钮的无障碍名称、默认标签和消息等部分文本由框架组件提供。本章介绍组件如何根据页面标记选择这些文本的语言。

## 语言选择规则

如果组件有**页面语言**对应的词条，就使用页面语言；否则使用**英语**。这适用于组件自带的文本，例如按钮的无障碍名称、默认标签、键盘提示和消息。

所有组件都按同一顺序确定语言：

> `<html>` 之下最近的 `lang` → 通过 `SF.language.use()` 选择的语言 → 文档的 `lang` → 英语。

组件查找最近的 `lang` 属性时会穿过 shadow DOM 边界并检查宿主元素。带有独立 `lang` 的局部区域使用自己的语言。否则先使用页面通过 `SF.language.use()` 选择的语言，再取文档的 `lang`，最后回退到英语。统一的查找规则可避免两个组件因读取不同位置而混用语言。

```html
<html lang="zh-Hans">
  …
  <sf-tag closable text="报告"></sf-tag>
  <!-- 在此中文示例中，移除按钮的无障碍名称为“移除 报告” -->
</html>
```

`sf-tag` 默认为 `kind="checkbox"`；添加 `closable` 后会显示移除按钮。

还可对页面的一部分单独设置语言：

```html
<section lang="en">
  <sf-input-country></sf-input-country>
  <!-- 输入框和国家名称使用英语 -->
</section>
```

## 词条查找顺序

组件按以下顺序查找每个词条，使用第一个找到的值：

1. 组件属性：如果已传入标签，直接显示原文，不限语言；
2. 项目为该语言注册的词条（见[添加语言与显式选择语言](#添加语言与显式选择语言)）；
3. 框架语言文件中的词条，英语则使用组件内置的词条（简体中文同样来自语言文件，见[语言文件标准](/zh-hans/guide/size-and-type/language-file/)）；
4. 对去掉地区代码的语言重复步骤 2–3，例如 `pt-BR` 回退到 `pt`；
5. 对英语重复步骤 2–3；
6. 返回词条键，使缺少翻译的位置可见。

因此，项目尚未翻译的词条会显示为英语。

## 添加语言与显式选择语言

项目可以添加组件尚未提供的语言，无需改动框架：

```js
SF.language.registerAll('de', {
  'sf-pagination': { 'show-more-text': 'Mehr anzeigen' },
});
SF.language.use('de');   // 为整页显式选择语言
SF.language.use(null);   // 取消显式选择，重新使用 lang 属性
```

- `SF.language.register(component, code, words)` 为一个组件添加词条，`registerAll(code, byComponent)` 可为多个组件一次添加。新词条会合并到已注册的词条中；`words = null` 可移除该组件此语言的词条。键与组件语言文件相同，使用连字符，如 `show-more-text`、`pages-label`（见[组件和键](/zh-hans/guide/size-and-type/language-file/#组件和键)）。
- `SF.language.use(code)` 会立即切换语言，智能组件自动重新渲染，无需刷新页面。所选语言也会写入 `<html>` 的 `lang`，浏览器、辅助技术及 `:lang()` 样式与组件使用相同的语言。首次渲染则读取标记中的 `lang`。显式选择的语言还控制格式化：通过 `Intl` 生成月份和星期名称的组件（如 `sf-input-date` 日历）会使用完整地区代码，例如 `use('ar-EG')`。地区也会影响数字：根据浏览器的 `Intl` 数据，`ar` 使用拉丁数字显示年份，`ar-EG` 使用阿拉伯-印度数字。只提供语言代码时（如 `use('de')` 或 `lang="de"`），`Intl` 会自行补上默认地区，如 `de` 对应 `de-DE`，`en` 对应 `en-US`。组件自身的 `locale` 属性优先。
- `SF.language.use(null)` 取消显式选择，`<html>` 恢复标记中原有的 `lang`，组件重新根据最近的 `lang` 属性渲染。
- `SF.language.current(node)` 返回节点的实际语言及地区（如 `de-de`，省略参数则返回文档语言）。`known(component)` 列出项目已为该组件注册词条的语言，`components()` 列出已有词条的组件。`onChange(listener)` 订阅语言或已注册词条的变化，并返回取消订阅的函数。
- `SF.language.forget()` 移除所有注册的词条，并取消显式语言选择。

项目自有元素可以使用同一规则。`SF.pageLanguage(node)` 返回不带地区的节点语言（如 `de`），`SF.pageText(dictionary, key, node, component?)` 从字典中查找对应词条。字典格式为 `{ en: { key: '…' }, de: { key: '…' } }`。如果节点语言缺少词条，`pageText` 会依次尝试不带地区的语言和 `en`，最后返回键本身。`pageText` 按节点标签名称查找通过 `SF.language` 注册的词条，也可用第四个参数 `component` 显式指定组件名。

页面的语言切换器调用 `SF.language.use()` 选择语言，该调用同时设置文档的 `lang`。切换器需单独设置 `dir`，因为书写方向由另一属性控制。

```js
function switchLanguage(code, direction = 'ltr') {
  SF.language.use(code);                      // 设置词条、格式及文档的 lang
  document.documentElement.dir = direction;   // 书写方向
}

switchLanguage('ar', 'rtl');
```

框架不会像主题（`sf-theme`）那样通过 cookie 或浏览器存储记住所选语言。项目应自行保存选择，并在加载 `core.js` 之前通过内联脚本恢复。脚本在 `<html>` 上设置 `lang` 和 `dir`，让组件首次渲染即使用所选语言。

```html
<script>
  try {
    const saved = JSON.parse(localStorage.getItem('project-language') || 'null');
    if (saved) {
      document.documentElement.lang = saved.code;
      document.documentElement.dir = saved.dir;
    }
  } catch {}
</script>
```

切换器可以使用 `localStorage.setItem('project-language', JSON.stringify({code, dir: direction}))` 保存同一份数据。恢复后，只有日历或数字需要所选地区时才需调用 `SF.language.use()`。`core.js` 执行完毕后即可使用 `SF.language`。

通过属性传入的标签优先于字典（见[词条查找顺序](#词条查找顺序)的第一步）。切换语言时，页面需自行更新 `aria-label` 和其他通过属性设置的标签。

### 切换器示例

内置的智能组件[语言选择器](/zh-hans/smart/navigation/language/)（`sf-language`）包含显示语言代码的按钮和菜单，以各语言本身的名称列出选项，支持每种语言的地址、未翻译页面提示及保存选择。它会调用 `SF.language.use()`，并为从右到左书写的语言设置 `dir`。下面的手写示例展示其工作方式。

示例默认使用简体中文，也可以切换到英语或阿拉伯语。组件未内置阿拉伯语词条，因此示例为分页和标签注册词条，并在选择阿拉伯语时设置 `dir="rtl"`。未翻译的标签保留英语。底部显示实际语言，以及辅助技术读出的标签移除按钮名称。

:::example {id="guide/language-switch" label="切换组件语言"}
:::

请注意以下行为：

- **`SF.language`、`SF.pageLanguage` 和 `SF.pageText` 随 `core.js` 提供**，脚本执行后即可使用，即使页面上没有智能元素（见[各项 `SF.*` 的可用时机](/zh-hans/guide/connection/loader/#加载器事件)）。首次渲染后也可以注册词条，组件会自动重新渲染。
- **所有智能元素都会随语言变化重新渲染**，包括基于 `SF.smart.SfBaseElement` 的项目组件。基类会为它们订阅 `SF.language.onChange`。
- **组件监听 `lang` 属性。** `use()` 会在 `<html>` 上设置 `lang`。页面加载后，更改页面或局部区域的 `lang` 会使其中的组件重新渲染。局部区域自身的 `lang` 优先于显式选择。`SF.pageLanguage()` 和 `SF.pageText()` 也会考虑显式选择。
- **语言不会自动指定书写方向。** 请单独设置 `dir`（见[使用行首和行尾](/zh-hans/guide/size-and-type/directions/#使用行首和行尾)）。
- **词条键与属性名可能不同。** `sf-tag` 的移除按钮使用 `close-label` 属性，但字典键为 `remove`。注册组件不认识的键不会改变显示，组件仍按[词条查找顺序](#词条查找顺序)使用原词条。

**组件字典键。** 按组件标签名注册词条。[基于类的模态框](/zh-hans/components/overlays-media/modal/)与 `<sf-modal>` 共用 `sf-modal` 字典，一次注册即可翻译两者。

| 组件 | 键 | 英语词条（`en`） | 简体中文词条（`zh-Hans`） |
|:---|:---|:---|:---|
| `sf-alert` | `close-label` | Close alert | 关闭提醒 |
| `sf-breadcrumbs` | `aria-label` | Breadcrumb | 面包屑导航 |
| `sf-breadcrumbs` | `expand-label` | Show hidden breadcrumbs | 显示隐藏的层级 |
| `sf-drawer` | `close-label` | Close drawer | 关闭面板 |
| `sf-drawer` | `handle-label` | Resize the panel | 调整面板大小 |
| `sf-drawer` | `back-label` | Back | 返回 |
| `sf-file-preview` | `aria-label` | File | 文件 |
| `sf-file-preview` | `error-text` | Not uploaded | 未上传 |
| `sf-file-preview` | `retry-text` | Retry | 重试 |
| `sf-file-preview` | `delete-text` | Delete | 删除 |
| `sf-file-preview` | `viewer-previous` | Previous file | 上一个文件 |
| `sf-file-preview` | `viewer-next` | Next file | 下一个文件 |
| `sf-modal` | `close` | Close | 关闭 |
| `sf-modal` | `loading` | Loading… | 正在加载… |
| `sf-modal` | `minimize` | Minimize | 最小化 |
| `sf-modal` | `title` | Dialog | 对话框 |
| `sf-pagination` | `aria-label` | Result pages | 结果页 |
| `sf-pagination` | `next-label` | Next page | 下一页 |
| `sf-pagination` | `pages-label` | Pages: | 页数： |
| `sf-pagination` | `previous-label` | Previous page | 上一页 |
| `sf-pagination` | `show-more-text` | Show more | 显示更多 |
| `sf-pagination` | `total-label` | Total: | 共计： |
| `sf-spinner` | `label` | Loading… | 正在加载… |
| `sf-tag` | `remove` | Remove | 移除 |
| `sf-toast` | `close-label` | Close message | 关闭消息 |

表中仅列出部分词条。组件的全部键位于英语语言文件 `lang/en.json` 的 `runtime` 部分（见[组件和键](/zh-hans/guide/size-and-type/language-file/#组件和键)）。

下面的示例为标签和分页添加阿拉伯语：

```js
SF.language.registerAll('ar', {
  'sf-tag': { remove: 'إزالة' },
  'sf-pagination': { 'previous-label': 'الصفحة السابقة', 'next-label': 'الصفحة التالية' },
});
```

## 项目负责的内容

框架仅翻译组件自带的词条。以下内容由项目负责：

- 数据，例如记录、栏目和选项的名称；
- 数字和日期格式。应用应传入已格式化的值，但自行显示值的组件除外：`sf-input-date` 日历按 `format` 掩码（如 `DD.MM.YYYY`）使用拉丁数字显示日期，并通过 `Intl` 生成页面语言的月份和星期名称；
- 项目自有文本的复数形式。

## 新组件的规则

- 使用 `pageText` 读取组件自带词条，在字典的 `en` 条目中提供英语文本。
- 标签属性始终优先于字典。示例：`this.getAttribute('close-label') || SF.pageText(TEXT, 'remove', this)`。此类属性的默认值应为空字符串。如果默认值是 `'Remove'`，组件就无法区分未设置属性和显式指定英语标签，在中文页面上也会显示英语。
- 组件不读取浏览器语言。页面未声明语言时使用英语。
- 组件格式化日期和数字时遵循同一规则，使用包含地区的语言代码（如 `de-DE`），并考虑 `SF.language.use()` 的显式选择。

## 相关内容

- [文本方向](/zh-hans/guide/size-and-type/directions/)介绍书写方向。
- [语言文件标准](/zh-hans/guide/size-and-type/language-file/)介绍自定义语言词条文件的格式。
- [智能组件](/zh-hans/smart/)列出各组件与语言相关的行为。
