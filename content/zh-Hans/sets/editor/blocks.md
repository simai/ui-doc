---
title: "自定义区块"
description: "使用区块开发工具包生成并验证自定义节点类型，让它与 SIMAI Framework 内置类型一起用于页面和布局。"
---

# 创建自定义区块

在页面编辑器中，作者可以插入标题、卡片、分栏或表格等区块。开发者也可以为 SIMAI Framework 添加自己的区块。自定义区块与内置区块一同出现在编辑器目录中，可以有自己的变体、参数和数据。

本文所说的**区块**，是用区块开发工具包创建的自定义 Composition 节点类型。它可以与 SIMAI Framework 类型一起出现在页面（`structured-content` 配置）或布局（`ui-layout` 配置）中，由同一个 `SF.Composition.render` 渲染，也可由同一套编辑器编辑。另一个相关概念是 [Recipe 区块](/zh-hans/guide/layouts/building/block/)：它是用现有节点组装的模板，没有独立的清单。

自定义区块沿用 SIMAI Framework 已有的格式：

- **类型清单**（`simai.composition.type-manifest`，模式版本 1）定义名称、数据、参数、插槽、渲染器和资源，详见[类型清单](/zh-hans/guide/layouts/reference/type-manifest/)。
- **编辑器清单**（`simai.composition.editor-manifest`，模式版本 1）描述参数表单中的字段。
- **渲染器**由宿主注册，是将节点转换成 HTML 的函数。
- **一致性测试用例**（`simai.composition.structured-content-conformance-case`，模式版本 1）包含使用该区块的文档以及预期输出。

SIMAI Framework 仓库的 [`kits/block/` 目录](https://github.com/simai/ui-source/tree/acc113415d98032041f3fdbf3e2ba622c48465a1/kits/block)包含起始模板、生成器和用于检查区块的工具。链接指向构建本文档时采用的发行版本 `ui-1ed6b6c9a040` 的源码。这些工具位于 SIMAI Framework 的源码目录（`src/`）之外，不编入发行包，也不改变模块版本。

两个示例完全使用工具包构建：`sample.quote` 是带作者署名的引文，`sample.cards` 是带数据的区块，包含目录位置、变体、布局参数、命名插槽和宿主绑定。它们位于 `src/core/kits/block/`，并完整收录在 `@simai-studio/ui` 包的 `distr/core/kits/block/sample-quote/` 与 `distr/core/kits/block/sample-cards/` 目录中。宿主也可通过 CDN 加载，例如 `https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/kits/block/sample-quote/type.json`。

## 快速入门

```bash
node kits/block/new.mjs acme.price-card ../acme-blocks/price-card
node kits/block/check.mjs ../acme-blocks/price-card --update
node kits/block/check.mjs ../acme-blocks/price-card
```

第一条命令根据模板生成区块。接着修改 `type.json`、`editor.json`、`words.json`、`renderer.mjs`、`style.css` 和 `cases/`。第二条命令将当前渲染结果写入测试用例，执行后请查看差异。第三条命令检查区块。

默认情况下，检查工具使用当前仓库工作副本中的 `src/`。用 `--framework <目录>` 可以指定其他 SIMAI Framework 构建产物，例如已发布的发行包（`--framework ../ui/distr`）。使用 `--json` 可输出 JSON 格式的报告。

## 区块文件

| 文件 | 格式 | 内容 |
|:---|:---|:---|
| `type.json` | `simai.composition.type-manifest` v1 | 名称、版本、类别、模式、配置、`data_schema`、`props_schema`、插槽、渲染器和资源 |
| `editor.json` | `simai.composition.editor-manifest` v1 | 每个参数对应的表单字段 |
| `words.json` | `simai.composition.editor-words` v1 | 各语言的字段标签 |
| `renderer.mjs` | ES 模块 | `export default ({node, slots, locale}) => html` |
| `style.css` | CSS | 区块自己的样式表，作为区块资源声明 |
| `cases/*.json` | `simai.composition.structured-content-conformance-case` v1 | 文档及其预期渲染结果 |

## 命名空间

类型名由两个或更多小写片段组成，形式为 `<所有者>.<名称>`。第一个片段标识类型的所有者：

- `content.*` 表示 SIMAI Framework 的内容类型，详见[内容类型](/zh-hans/guide/layouts/content-and-data/content-types/)。
- `layout.*` 表示 SIMAI Framework 的布局类型。
- `smart.*` 表示 Composition 中使用的 SIMAI Framework Smart 组件。
- `<产品>.*` 表示以所属产品命名的其他类型，例如 `acme.price-card` 和 `sample.quote`。

检查工具会拒绝使用 Framework 保留命名空间的区块（`type_namespace_reserved`），也会拒绝与已有 Framework 类型重名的区块（`type_taken`）。命名空间说明类型归谁所有。区块可以放在哪里，则取决于 `category`（`content` 或 `layout`）和 `profiles`。内容区块声明 `category: "content"`，可放入任意内容插槽。它在 `profiles` 中列出 `structured-content`，如果也适用于布局，则同时列出 `ui-layout`。

## 数据、参数与表单

文档中的节点表示对该类型的一次调用：`data` 保存内容，`props` 保存参数。

```json
{"id": "q", "type": "sample.quote", "data": {"author": "阿达·洛夫莱斯"}, "props": {"align": "center"},
 "slots": {"default": [{"id": "q1", "type": "content.paragraph", "data": {"content": [{"type": "text", "value": "……"}]}}]}}
```

`data_schema` 和 `props_schema` 都是封闭对象（`type: "object"`，`additionalProperties: false`）。Composition 验证器只解释这些关键字：`type`、`const`、`enum`、`oneOf`、`minLength`、`maxLength`、`pattern`、`minimum`、`maximum`、`minItems`、`maxItems`、`uniqueItems`、`items`、`required`、`properties` 和 `additionalProperties: false`，另外接受 `title`、`description` 和 `default` 作为注解。验证器会忽略 `format`、`$ref`、`anyOf` 等其他关键字，可能放行作者原本要拒绝的文档。因此，工具包会拒绝不支持的关键字（`schema_keyword_unsupported`）。整个文档格式中禁用的键，例如 `html`、`script`、`class`、`token` 和 `password`，在区块中同样禁用（`schema_key_forbidden`）。

参数值等于默认值时，写入节点时应省略该参数。在编辑器清单的对应字段声明默认值，并让渲染器在键缺失时使用它。

### 编辑器清单

为每个参数和节点所需的每个标量数据键提供一个字段。只根据编辑器清单生成的表单，就应能创建完整区块；否则检查工具会报告 `form_required_field_missing`。

```json
{"key": "align", "plane": "props", "target": "align", "property": {"type": "string", "version": 2},
 "constraints": {"min_length": 1, "max_length": 16}, "group": "basic", "visibility": "visible",
 "choices": ["start", "center"], "default": "start",
 "label_key": "sample.quote.align", "help_key": "sample.quote.align_help",
 "capability_hints": ["composition.props.align"], "permission_hints": ["composition.node.update"], "owner": "sample/quote"}
```

`type_version` 将字段列表绑定到类型的确切版本。字段使用哪种已发布的视图，取决于属性标识（`property`）及是否提供 `choices`：

| 视图 | `property` | `choices` | 控件 |
|:---|:---|:---|:---|
| 选项 | `string` 版本 1 或 2 | 必填 | 选择列表 |
| 整数 | `integer` 版本 1 | 无。必须提供 `min` 和 `max`。 | 数字输入框 |
| 文本 | `string` 版本 2 | 无。必须提供 `max_length`（最多 2000）。 | 文本输入框 |
| 开关 | `boolean` 版本 1 | 无 | 开关。写入时省略 `false`。 |

字段的两个可选键：

- `property.format: "media"`：字段中是宿主可以从自己的存储中填写的地址，上传后得到引用 `media:<id>`。此类字段中的普通地址同样有效。`content.figure` 和 `content.media` 的 `src` 以及 `content.file` 的 `href` 即如此声明。
- `each: "column"`：按表格列设置的值，即一个数组，块中表格字段的每一列对应一项，每项都是该字段的类型。只有选择和整数可以这样设置（否则为 `editor_each_kind`），并且表格字段必须位于旁边，而不能是该字段本身（`editor_each_no_table`）。此类字段与表格一起编辑：它没有备用表单字段。用单个值代替数组也可以接受，并视为每一列都使用该值。

将 `owner` 设为区块的所有者（`<产品>/<名称>`）。内置字段归 `simai/framework` 所有。所有者错误会产生 `editor_owner_foreign`。在 `words.json` 中按语言保存标签：提供 `label_key`、`help_key`，并为每个选项提供 `<label_key>.<choice>`。宿主像注册其他组件的本地化文本一样注册这些条目。例如，词典中已有中文条目时：

```js
SF.language.register('sample.quote', 'zh-Hans', words.words['zh-Hans']);
```

对于测试用例中的每个区块节点，检查工具先用 `projectEditorFields` 构建表单，再对各字段调用 `renderFieldFallback`。它会将表单提供的每个值依次代入文档：所有选项、开关的两种状态，以及整数的最小值和最大值。每次替换后文档都必须有效（`form_value_breaks_document`）。这可以发现类型模式不允许的表单选项。

## 注册渲染器

`renderer: {"kind": "registered", "name": "sample.quote"}` 表示由宿主提供渲染器。宿主将类型添加到内置类型集合，并按清单给出的名称注册函数：

```js
import type from './sample-quote/type.json' with {type: 'json'};
import drawQuote from './sample-quote/renderer.mjs';

const registry = SF.Composition.extendRegistry([type], {[type.renderer.name]: drawQuote});
const {html, assets, diagnostics} = await SF.Composition.render(document, {registry});
```

`extendRegistry` 会保留 SIMAI Framework 的内置类型。`createRegistry(list)` 则将传入列表视作完整注册表，详见[自定义类型](/zh-hans/guide/layouts/reference/custom-type/)。服务端也可以使用相同的调用方式：渲染器是普通模块，Composition 运行时可在 Node.js 中运行（发行包路径为 `core/js/composition/index.mjs`）。

渲染器接收 `{node, slots, locale, context, manifest, resolvedBindings}`，返回字符串或以字符串兑现的 Promise：

- `node` 是已通过验证的原始文档节点，应视为只读。每次调用后，检查工具都会检测节点是否被修改（`renderer_mutates_node`）。
- `slots.<name>` 包含该插槽中所有子节点经各自渲染器生成的 HTML。`slots.<name>List` 则为每个子节点保留一个独立字符串。类型声明的所有插槽都必须包含在输出 HTML 中（`renderer_slot_dropped`）。
- `locale` 是文档语言，默认值为 `en`。
- 在最外层元素上写入一次且仅一次 `data-sf-composition-id="<node id>"`（`renderer_node_id_missing`）。布局编辑器、文本编辑器和拖放控件通过它找到页面中已渲染的节点。

未注册渲染器时，节点所在位置不输出内容，`render` 在 `node:<id>` 处报告 `renderer_unavailable`。检查工具首先测试这一情况，因此也能发现已经被 Framework 渲染器占用的名称（`renderer_name_taken`）。若区块是 Web Component，请声明 `"kind": "custom-element"`，并在 `name` 中填写标签名。渲染器将参数输出为该元素的属性，同时把元素列入 `render` 返回的 `hydration` 列表。宿主将元素脚本作为资源加载。

## 插槽与行内文本格式

声明插槽接受的内容和子节点数量限制，详见[插槽与顺序](/zh-hans/guide/layouts/building/slots/)：

```json
"slots": {"default": {"min": 1, "max": 20, "types": ["content.paragraph"]}}
```

`types` 列出允许的类型。`categories`（`content`、`layout`、`smart`）按整个类别放行。验证器会拒绝类型或类别不匹配的子节点（`slot_child_type_forbidden`、`slot_child_category_forbidden`），以及子节点数量超出 `min`、`max` 范围的插槽（`slot_cardinality`）。叶子区块不声明插槽。

将带格式的文本和链接放入含有 `content.paragraph` 或其他内容类型的插槽。SIMAI Framework 内置文本模型支持带 `strong`、`em`、`code` 的文本片段、片段上的链接以及行内组件，详见[结构化文本](/zh-hans/guide/layouts/content-and-data/structured-text/)。每个链接都遵循文档的 URL 策略，并由段落渲染器转义。编辑器通过各段落的 `data-sf-composition-id` 执行行内编辑。`sample.quote` 用这种方式存放引文，并将作者存储为普通数据。

如果区块需要在自身数据中存储行内文本，可以复用 `content.paragraph` 的行内文本模式（`BUILTIN_TYPE_MANIFESTS.find(({type}) => type === 'content.paragraph').data_schema.properties.content`）。验证器按名称对 Framework 类型应用 URL 策略，因此产品自定义类型的渲染器必须自行验证其数据，包括链接和 URL。工具包会向每个行内文本字段以及模式允许该值的字符串字段插入 `javascript:` 链接进行检查。如果输出中渲染了该链接，检查便会失败。

## 资源与安全预览

`assets` 标识区块除 HTML 外还依赖哪些资源。Framework 资源沿用内置类型的名称（如 `component/alerts`、`utility/table-frame`）。区块自身的样式表使用自己的命名空间（如 `sample/quote`）。`render` 返回整份文档的资源列表，宿主逐项加载。如果页面没有引文，就不会加载引文样式。区块样式表使用 SIMAI Framework 的公共变量（`--sf-primary`、`--sf-on-surface`、`--sf-space-*`）以适配主题，包括深色模式。

渲染器生成的 HTML 既用于编辑器预览，也会展示给读者，输出本身就应安全：

- 对每个值进行转义（`& < > " '`）。
- 按文档的 URL 策略检查每个 URL：允许相对 URL、片段、`http:`、`https:`、`mailto:` 和 `tel:`。
- 不输出 `script`、`style`、`iframe`、`object`、`embed`、`form`、`base`、`meta`、`link`、`template` 元素，也不输出 `on*` 事件属性以及会加载或执行内容的 `style` 属性。

轮播、计数器等交互行为应放在自定义元素中，由宿主将其代码作为资源加载。检查工具会检查每个一致性用例的输出，并使用不可信的值测试每个文本、URL 和行内内容字段（`output_element_forbidden`、`output_event_handler`、`output_unsafe_url`、`output_unsafe_style`）。

## 版本

`type.json` 中的 `version` 表示区块版本。`editor.json` 中的 `type_version` 必须与之完全一致（`editor_type_registration_mismatch`）。文档只记录类型名称，不记录版本。只要沿用同一个名称，所有已保存的文档就必须在新版本中继续有效，并渲染出相同的结果。请沿用一致性工具包的版本规则，详见[版本与指纹](/zh-hans/guide/layouts/reference/versions/)：

- **patch**：修正渲染器且保留所有现有用例的 HTML、添加测试用例，或修正界面文本。
- **minor**：增加可选的数据键或参数、增加选项，或提高插槽的 `max`。所有旧用例必须原样通过。
- **major**：使已保存文档无效或改变其输出的更改，例如删除或重命名键、增加必填键、删除选项，或改变现有用例的 HTML。如果保留原类型名，宿主必须先迁移文档；否则请注册新类型名，并在仍有文档使用旧类型期间保留旧类型的注册。

输出有差异时，检查工具会报告 `case_html_mismatch`。如果是渲染器出错，请修正渲染器。如果是有意调整输出，请用 `--update` 更新用例并提升版本。

## 未知类型按不透明节点处理

宿主遇到不认识的类型时不会猜测其含义：

- `validate` 在该节点报告 `type_unknown` 并将整个文档标记为无效，`render` 不输出内容，从而避免页面只渲染一部分。
- 旧版[内容编辑器](/zh-hans/pro/editor/editor-content/)（`sf-editor-content`）用带类型名的占位符显示未知节点，逐字节保留节点数据和插槽。用户只能整体移动或删除该节点。文本编辑器也同样处理不认识的行内元素。
- 验证阶段会向宿主报告未知类型，以免数据悄然丢失。

因此，含有此类区块的文档即使经由不支持它的宿主保存，该区块也能原样保留。检查工具会验证：没有注册区块的宿主应拒绝整个示例文档（`unknown_not_refused`、`unknown_drawn`）；插槽中遇到未知子类型时，也应拒绝渲染并原样保留（`unknown_child_accepted`、`unknown_child_drawn`、`unknown_child_changed`）；渲染器不得改动节点的任何字节（`renderer_mutates_node`）。

## 模板与生成器

`node kits/block/new.mjs <产品>.<名称> <目录>` 将模板 `kits/block/template/`（区块 `product.block-name`）复制到新目录，并在各处按相应写法替换区块名：类型名和渲染器名、标签键、字段所有者和资源名（`<产品>/<名称>`），以及 CSS 类名。生成器会拒绝 SIMAI Framework 的命名空间（`block_namespace_reserved`），且不会覆盖非空目录（`block_folder_not_empty`）。接着修改模式、字段、文本和 HTML，编写一致性用例，运行检查直至全部通过。

## 检查

`node kits/block/check.mjs <区块目录>` 使用 SIMAI Framework 自身的 Composition 运行时执行五组检查：

| 组别 | 检查内容 |
|:---|:---|
| `manifest` | 对照已发布的模式验证 `type.json`，检查命名空间以及封闭模式使用的关键字，通过 `validateEditorManifest` 验证 `editor.json`，并检查字段视图。 |
| `renderer` | 检查 `renderer.mjs` 是否导出函数。注册前类型不产生输出，注册后能用正确的 `id` 和插槽渲染区块。 |
| `form` | 检查每个必填标量是否有对应字段、每个示例节点是否能生成表单、表单提供的每个值是否仍使文档有效，以及本地化文本是否齐全。 |
| `output` | 按一致性工具包规则检查各用例的 `valid`、HTML、诊断信息和资源，并验证每项输出及每个不可信值都能安全渲染。 |
| `unknown` | 检查上述未知节点的不透明处理规则。 |

如果某组无法执行，会显示 `SKIP` 及原因，该区块无法通过检查。`WARN` 提示可以补充的内容，例如没有表单字段的参数、没有用例渲染的选项、缺失的文本，或用于验证区块能正确拒绝无效输入的用例。

```text
SIMAI Framework block check: sample.quote 1.1.0 (src/core/kits/block/sample-quote)
  PASS  manifest  the type and editor manifests are valid
  PASS  renderer  the renderer is registered and draws the block
  PASS  form      the parameter form builds from the editor manifest
  PASS  output    JSON to HTML gives the expected output, and the output is safe
  PASS  unknown   an unknown type stays safe, the block is kept byte for byte
BLOCK_CHECK_PASS sample.quote@1.1.0 groups=5 cases=7 warnings=0
```

退出码 0 表示通过，1 表示未通过，2 表示检查无法执行。工具包的测试（`tests/block-author-kit.test.mjs`）会分别检查示例、模板以及特意破坏的示例副本。

## 另请参阅

- [自定义类型](/zh-hans/guide/layouts/reference/custom-type/)：注册类型及其渲染器。
- [类型清单](/zh-hans/guide/layouts/reference/type-manifest/)：查看 `simai.composition.type-manifest` 的字段。
- [诊断](/zh-hans/guide/layouts/reference/diagnostics/)：了解文档错误代码。
- [GitHub 上的区块开发工具包](https://github.com/simai/ui-source/tree/acc113415d98032041f3fdbf3e2ba622c48465a1/kits/block)：模板、生成器及检查工具。
- [GitHub 上的区块示例](https://github.com/simai/ui-source/tree/acc113415d98032041f3fdbf3e2ba622c48465a1/src/core/kits/block)：`sample.quote` 和 `sample.cards`。
