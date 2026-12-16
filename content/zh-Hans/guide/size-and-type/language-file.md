---
title: "语言文件标准"
description: "每种语言和每个发行包各用一个词条文件。了解英语回退、缺失词条检查，以及如何用一行代码添加语言或覆盖单个词条。"
---

# 语言文件标准

框架团队、产品团队或开发者都可以通过词条文件为组件添加一种语言，无需修改组件。本页介绍文件结构、词条查找规则，以及添加语言或修改单个词条的方法。

组件如何根据页面标记选择语言，见[界面语言](/zh-hans/guide/size-and-type/language/)。

## 概览

- **组件仅内置英语。** 每次构建都包含英语，无需网络请求，并以英语作为回退语言。
- **每种语言和每个发行包各用一个文件。** 框架、`pro` 包和项目产品分别提供自己的文件。各组件保有自己的词条，不使用公共词表。简体中文与其他语言同样由框架语言文件提供。
- **可以分批提供翻译。** 缺少的词条会显示为英语，检查工具会列出缺项。
- **只需一行代码即可添加语言或覆盖单个词条。** 项目与框架使用相同的机制加载语言文件。

## 示例

此示例可在简体中文、英语和德语之间切换，初始语言为德语。组件只内置英语；页面用一行代码从文件注册德语词条。该文件有意省略了分页中表示总数的词条，因此“共 12 项”的位置仍显示英语“of 12”。勾选复选框可覆盖文件中的单个词条，即下一页按钮的无障碍名称。

:::example {id="guide/language-file" label="自定义语言"}
:::

```js
SF.language.registerAll(pack.lang, pack.words);                       // 整个文件
SF.language.register('sf-pagination', 'de', {'next-label': 'Weiter'}); // 单个词条
```

`registerAll(code, words)` 直接接收文件的 `words` 部分。词条先按组件分组，再按键组织。新词条合并到现有词条中，因此可以单独修改一个词条。

## 文件

语言文件是 `simai.language-pack` 格式的 JSON：

```json
{
  "schema": "simai.language-pack",
  "schema_version": 1,
  "delivery": "my-shop",
  "lang": "de",
  "name": "Deutsch",
  "dir": "ltr",
  "status": "draft",
  "review": "草稿，等待母语审校。",
  "words": {
    "sf-pagination": {
      "next-label": "Nächste Seite",
      "page-label": "Seite",
      "title-page": "Seite {page}",
      "shown": "{shown} von {total} angezeigt"
    },
    "sf-empty-state": {
      "nothing-found-title": "Nichts gefunden"
    }
  }
}
```

| 字段 | 是否必填 | 含义 |
|:---|:---|:---|
| `schema` | 是 | 固定为 `simai.language-pack`。 |
| `schema_version` | 是 | 当前为 `1`。组件会忽略无法识别的版本。 |
| `lang` | 是 | 小写语言代码，如 `de`、`es`、`pt-br`。带地区代码的文件优先于仅含语言代码的文件。 |
| `words` | 是 | 按组件和键分组的词条。 |
| `delivery` | 否 | 词条来源：`framework`（默认）、`pro`、`chart` 或产品名称。其他发行包的词条优先于框架词条。 |
| `name` | 否 | 语言的自称，如 `Deutsch`、`Español`。 |
| `dir` | 否 | 书写方向，`ltr`（默认）或 `rtl`。 |
| `status` | 否 | 母语审校者通读整个文件之前使用 `draft`；审校完成后使用 `reviewed`。 |
| `review` | 否 | 记录审校者或待核对的内容。 |
| `coverage` | 否 | 文件已翻译的发行包词条数，由构建过程写入。 |

顶层仅包含这些字段。日期、月份、数字格式和复数规则都不放在文件中（见[数字和日期](#数字和日期)）。

### 组件和键

`words` 按组件注册词条时使用的名称分组：智能组件使用标签名（`sf-pagination`、`sf-input-date`），基于类的组件使用其文档中的名称（`sf-modal`、`sf-toast`）。键取自该组件的英语文件 `lang/en.json` 的 `runtime` 部分，使用连字符，如 `next-label`、`nothing-found-title`。

- 英语文件中没有的键属于文件错误。
- 本语言文件中缺少的键会回退到英语，这是允许的。
- Studio 和文档用的词条（`title`、`events`、`settings`）不属于组件界面文本，不放入语言文件。

### 占位符和标点

词条是字符串。组件会替换花括号中的占位符：

- `{n}` 表示数字，按页面语言使用相应的数字字符和分隔符；
- `{name}`、`{count}`、`{page}`、`{total}` 等由组件提供文本。

译文应保留俄语词条使用的全部占位符，数量不变，位置可按目标语言调整。例如，“正在加载 {name}”在德语中可写为“{name} wird geladen”。引号、小数分隔符及 `%` 前是否留空格均遵循该语言习惯。

### 复数形式

随数量而变化的词条是一个对象，其中包含 `Intl.PluralRules` 为该语言定义的每种类别，且必须包含 `other`。

| 语言 | 类别 | 示例 |
|:---|:---|:---|
| 英语 `en`、德语 `de` | `one`、`other` | `{"one": "{n} Ergebnis", "other": "{n} Ergebnisse"}` |
| 西班牙语 `es`、法语 `fr`、意大利语 `it`、葡萄牙语 `pt-BR` | `one`、`many`、`other` | `{"one": "{n} resultado", "many": "{n} de resultados", "other": "{n} resultados"}`；`many` 仅用于整百万 |
| 波兰语 `pl` | `one`、`few`、`many`、`other` | `{"one": "{n} wynik", "few": "{n} wyniki", "many": "{n} wyników", "other": "{n} wyniku"}` |
| 阿拉伯语 `ar` | `zero`、`one`、`two`、`few`、`many`、`other` | |
| 中文 `zh-Hans`、日语 `ja`、韩语 `ko` | `other` | `{"other": "{n} 个结果"}` |

可直接查询浏览器返回的类别：`new Intl.PluralRules('de').resolvedOptions().pluralCategories`。

### 数字和日期

语言文件不存储日期和数字。组件通过 `Intl` 按页面语言显示数字、日期、月份和星期名称、“5 分钟前”等相对时间，以及语言和国家名称。包含日期或时间的词条接收已格式化的值，例如 `"saved": "Projekt um {time} gespeichert"`。

浏览器对语言的支持可能不同。缺少语言数据时，月份可能显示为 `M01`。请在用户实际使用的浏览器中核对日期。

## 词条查找顺序

假设页面语言为 `de`，组件按以下顺序查找并使用第一个匹配项：

1. 页面作者为组件设置的属性（`next-label="…"`）；
2. 产品通过文件或单个覆盖注册的词条；
3. 框架语言文件中的词条；
4. 组件的内置词条（仅内置英语）；
5. 对不带地区的语言重复查找，例如 `de-AT` 回退到 `de`；
6. 英语词条；检查时会将对应的翻译列为缺失；
7. 键本身，以便看出缺少词条的位置。

## 页面如何获取语言文件

对于有框架语言文件的页面语言，核心自动加载核心词条（`core/lang/<code>/core.json`）及页面所用组件系列的词条（`core/lang/<code>/<family>.json`，列表见 `core/lang/index.json`）。带独立 `[lang]` 的区域在其中的组件首次查词时加载相应语言。英语页面无需加载语言文件。

| 调用 | 作用 |
|:---|:---|
| `SF.language.load(code)` | 一次加载该语言的所有部分。 |
| `SF.language.addPack(code, url)` | 添加一个产品语言文件。 |
| `SF_BOOT_CONFIG.languages = {code: url}` | 在核心启动前指定同一设置。 |

### 简体中文网站：在核心之前添加一行

```html
<html lang="zh-Hans">
<head>
  <script src="/assets/simai/distr/core/lang/zh-hans.js"></script>
  <script src="/assets/simai/distr/core/js/core.min.js"></script>
  <link rel="stylesheet" href="/assets/simai/distr/core/css/core.css">
</head>
```

`core/lang/zh-hans.js` 是包含完整简体中文词条的普通脚本。它在组件首次渲染前注册词条，因此核心无需再为简体中文加载文件，各组件的第一帧就会显示简体中文。此文件不依赖服务器或 `fetch`，可离线使用，也适用于从磁盘打开的页面和单文件构建。单文件构建将其内容放在核心之前的同一 `<script>` 中。在核心之后加载也能生效，页面会重新渲染一次。

省略这一行时，简体中文页面与其他有语言文件的页面一样，由核心按需加载相应部分。

### 等待页面语言

语言文件加载期间，加载器暂缓执行由它添加的组件脚本，同时预加载这些脚本，因此它们的下载不会因等待而推迟。最长等待 800 ms，超时后组件先显示英语，词条到达时重新渲染。这适用于所有有文件的语言，以及 `SF_BOOT_CONFIG.languages` 指定的产品文件。

```html
<script>window.SF_BOOT_CONFIG = {languageWait: 400};</script>  <!-- 毫秒；0 表示不等待 -->
```

若在核心之前加载了 `zh-hans.js`，则无需等待。

## 一行代码添加语言

如果文件已在内存中（随产品代码打包或由服务器提供），可像示例那样用一行代码注册：

```js
import de from './lang/de.json';
SF.language.registerAll(de.lang, de.words);
```

在文件的 `"delivery"` 中填写产品名称，即可让产品词条优先于同语言的框架词条。

## 覆盖单个词条

```js
SF.language.register('sf-pagination', 'de', {'next-label': 'Weiter'});
SF.language.register('sf-pagination', 'de', null);   // 移除此组件的自定义词条
```

内置词条也可以这样替换。要仅修改单个元素，请使用其属性，例如 `<sf-pagination next-label="Weiter">`。

## 缺少词条

如果语言文件中没有某个词条，组件会显示英语。页面继续正常运行，因此可以分批发布翻译。

## 翻译指南

为每天使用该语言的人写作，选择自然、熟悉的表达。

- **称呼。** 遵循软件向陌生用户说话时的惯例，例如德语使用 `Sie`（`Wählen Sie eine Datei`），法语使用 `vous`，日语使用礼貌用语。
- **直接明了。** 按钮使用简短的常用动词形式（德语用不定式，如 `Schließen`、`Speichern`）。错误消息应说明用户下一步可以做什么。
- **熟悉的用词。** 采用该语言操作系统和常见服务使用的术语。
- **语序和数字。** 按目标语言习惯放置占位符并书写序数，如 `3. Schritt`、`Seite {page}`。
- **完整词条。** 将短语拆成片段会使翻译困难。如果组件在代码中把单词拼接到数字或名称旁，应改为一个带占位符的完整词条。
- **状态。** 机器翻译或未经审校的翻译应标为 `"status": "draft"`。只有通读全部词条的母语审校者才可标为 `reviewed`，并在 `review` 中署名。

## 相关内容

- [界面语言](/zh-hans/guide/size-and-type/language/)介绍组件如何选择语言及其词条。
- [文本方向](/zh-hans/guide/size-and-type/directions/)介绍从右到左的书写方向。
