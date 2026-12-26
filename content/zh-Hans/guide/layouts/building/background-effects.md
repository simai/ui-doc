---
title: "背景特效"
description: "在页面的指定区域绘制动态背景：编写 `effect.json` 清单和带 `mount` 的模块，配置配色方案与主题模式，通过标记或 `SF.Effects` 使用带完整性校验的特效目录，并运行测试。"
---

# 背景特效

**背景特效**是在页面的某个区域绘制的动态背景，例如登录页一侧的插画、大型区块的背景，或透过一组卡片看到的同一个场景。每个特效包含一份 `effect.json` 清单和一个 JavaScript 模块。产品根据清单列出特效、显示说明并生成设置表单，无须运行特效代码。[`simai.effect` 1.5.0 标准](#标准要求)规定了特效的行为。Framework 提供清单架构、核心中的 `SF.Effects` 和测试套件。[特效目录](#特效目录)提供现成的特效，由产品负责安装、启用和保存设置。

## 清单

```json
{
  "schema": "simai.effect",
  "schema_version": 1,
  "id": "sample-dots",
  "version": "1.0.0",
  "label": {"zh": "点阵", "en": "Dots"},
  "entry": "sample-dots.js",
  "surfaces": ["sign-in", "hero"],
  "schemes": ["dark", "light"],
  "capabilities": ["windows"],
  "settings": [
    {"key": "count", "type": "integer", "label": {"zh": "点数"}, "default": 24, "min": 4, "max": 200},
    {"key": "speed", "type": "number", "label": {"zh": "速度"}, "default": 1, "min": 0.25, "max": 4, "step": 0.25},
    {"key": "shape", "type": "choice", "label": {"zh": "形状"}, "default": "round",
      "options": [{"value": "round", "label": {"zh": "圆形"}}, {"value": "square", "label": {"zh": "正方形"}}]}
  ],
  "needs": {"network": false}
}
```

| 字段 | 必填 | 含义 |
|:---|:---|:---|
| `schema` | 是 | 格式名称 `simai.effect`，与 `"schema_version": 1` 配合使用。架构也接受 `simai.effect.v1`，此时无须提供 `schema_version` |
| `schema_version` | 使用 `simai.effect` 时必填 | `1` |
| `id` | 是 | 特效名称，以小写拉丁字母开头，后接 1 至 40 个小写字母、数字或连字符 |
| `version` | 是 | 特效版本，格式为 `<主版本>.<次版本>.<补丁版本>` |
| `label` | 是 | 按语言指定的标签：`{"zh": "…", "en": "…"}`，最多 200 个字符 |
| `author` | 否 | 作者，最多 200 个字符 |
| `homepage` | 否 | 作者展示特效的页面，使用 `http` 或 `https` 地址，不能包含用户名或密码 |
| `interactive` | 否 | 为 `true` 时，指针可与特效交互。在未被页面内容遮挡的位置，特效节点能接收悬停、按下、滚轮和触摸事件。省略此字段或设为 `false` 时，区域不接收指针事件 |
| `entry` | 是 | 与清单位于同一目录的 `.js` 或 `.mjs` 模块文件 |
| `styles` | 否 | 与清单位于同一目录的 `.css` 文件，最多八个 |
| `preview` | 否 | 列表中展示默认配色方案的预览图。支持 `.png`、`.jpg`、`.jpeg` 和 `.webp` |
| `surfaces` | 是 | 可选用此特效的页面区域，例如 `sign-in` |
| `schemes` | 否 | 特效支持的主题，可填 `dark`、`light` 或两者。第一项是**默认配色方案**。省略时，特效支持两种方案 |
| `pair` | 否 | 在另一种配色方案中起相同作用的特效。参见[配对特效](#配对特效) |
| `capabilities` | 否 | `["windows"]` 表示可在[窗口模式](#窗口模式)下绘制 |
| `settings` | 是 | 最多 40 项设置，允许空列表 |
| `needs` | 是 | 必须为 `{"network": false}`，表示特效不访问网络 |

清单无其他字段。`ui` 发行包中的 `distr/core/contracts/effect.v1.schema.json` 提供 1.3.0 版清单架构，也接受省略 `schemes`、`pair` 和 `capabilities` 的清单。

### 配对特效

`pair` 指定在另一种配色方案中起相同作用的特效。只有单配色方案的特效才可指定此字段。配对特效与主特效接受同样严格的检查：

- 在同一目录中查找标识符，并在运行之前核对目录索引中的 SHA-256 指纹。
- 固定目录以外的 `https://…/effect.json` 地址指向外部特效，只能在[隔离框架](#在隔离框架中运行外部特效)中运行。若禁用外部特效（`foreign: 'refuse'`），需要该配对特效的位置将隐藏，原因为 `foreign-pair-needs-sandbox`，并发出 `sf-effect-refused`。

可信特效不会把不受信任的配对特效载入页面。

## 设置

每项设置都有 `key`（一个拉丁字母，后接最多 40 个字母或数字）、`type`、`label` 和 `default`。默认值也必须通过该设置的校验。可选字段有 `hint`、`unit` 和 `step`。

| `type` | 保存的值 | 必填项 |
|:---|:---|:---|
| `choice` | 从 `options` 中选一个值 | `options`，由 `{value, label}` 组成的列表 |
| `integer` | 指定范围内的整数 | `min` 和 `max` |
| `number` | 指定范围内的数值 | `min` 和 `max` |
| `boolean` | 是或否 | — |
| `string` | 单行字符串 | `max` 指定最大长度 |
| `text` | 多行文本 | `max` 指定最大长度 |
| `color` | `#rgb`、`#rrggbb` 或 `#rrggbbaa` 格式的颜色 | — |
| `file` | 经产品验证的站点文件地址或标识符，也可为空 | 无。可选的 `accept` 指定文件类型，如 `image/webp` |

超出范围的值视为无效，不会自动截断。仅在含义明确时转换已保存的值，例如用数字字符串表示数值，用 `"1"`、`"0"`、`"true"` 或 `"false"` 表示布尔值。产品使用自己的记录视图根据 `settings` 生成表单，无须为每个特效单独编写。

### 按条件显示设置

从 `simai.effect` 1.3 开始，可以规定仅当同一特效中的另一项设置取指定值时才显示和读取某项设置：

```json
{"key": "trail", "type": "boolean", "label": {"zh": "轨迹"}, "default": false},
{"key": "trailLength", "type": "integer", "label": {"zh": "轨迹长度"}, "default": 8, "min": 1, "max": 40,
  "when": {"key": "trail", "is": [true]}}
```

- `when.key` 必须指向另一项设置，不能引用自身。`when.is` 列出一个或多个对该设置有效的值（对于 `choice`，必须在选项之内）。条件可串联，但不能循环。`checkEffectManifest` 及测试套件会拒绝无效的条件。
- 条件为假时不读取此设置。`effectSettings` 不返回该键，不读取保存值或默认值，也不将其列入 `invalid`。特效的 `mount` 和 `update` 都不会收到此设置。
- 设置表单仅显示 `effectSettings` 针对当前表单值返回的键，并在任一值变化时重新查询。产品会保留隐藏设置的值，条件再次满足时即可读出。

## 配色方案、颜色和对比度

每种配色方案都针对特定背景绘制：深色方案适合深色背景，浅色方案适合浅色背景，不能简单地把另一种方案的颜色反转。无论页面采用什么主题，特效所在区域都会获得对应的类（`theme-dark` 或 `theme-light`），上层的文本和控件因此会使用该主题的颜色角色。区域同时获得 `sf-effect-area` 类，核心为其指定主题的文本颜色（`color: var(--sf-on-surface)`）。这样即使页面为浅色，深色特效上方仍会显示浅色文本。直接应用在区域上的颜色工具类优先。请自行指定加载中或隐藏特效时的背景，例如 `bg-surface`，详见[局部使用其他主题](/zh-hans/guide/colour/themes/)。

特效使用**调色板色调**绘制，格式为 `--sf-<调色板>-<色调>`，例如 `--sf-primary-40` 或 `--sf-neutral-98`。各主题的色调相同，反映项目的配色。特效自行选择每种方案的色调。不要使用 `--sf-surface`、`--sf-on-surface` 等主题角色进行绘制：它们会随所在区域的主题变化，未加载 Framework 样式表的页面也没有这些角色。可通过临时探测元素读取色调，让浏览器解析 `var()` 链和 `light-dark()`。为没有 Framework 样式表的页面提供备用颜色，并在主题或项目配色变化时重新读取色调。详见[颜色基础值与调色板](/zh-hans/guide/colour/palettes/)。

采用默认设置时，在亮度最高的一帧测量特效上方文字的对比度：

| 文本 | 角色 | 最低对比度 |
|:---|:---|:---|
| 正文 | `--sf-on-surface` | 4.5:1 |
| 次要文本 | `--sf-on-surface-variant` | 3:1 |

因此，特效上方的次要文本只用于大字号：24px，或加粗的 18.66px。WCAG 允许这类文本使用 3:1 的对比度。小字号应使用正文颜色角色。特效保证默认设置下的对比度。将设置调高的人需重新检查实际对比度。

采用默认设置时，每次运行必须绘制相同的画面。需使用随机数时，采用固定种子或从设置读取种子。不要直接使用无种子的 `Math.random`，否则每次检查对比度和配色方案可能得到不同的结果。

## 特效模块

模块导出一个 `mount(host, settings, context)` 函数。该函数返回带有 `update(settings, context)`、`pause()`、`resume()` 和 `destroy()` 方法的对象。`context` 包含以下字段：

| 字段 | 含义 |
|:---|:---|
| `reducedMotion` | 用户请求减少动态效果 |
| `locale` | 页面语言 |
| `scheme` | 当前绘制使用的配色方案：`dark` 或 `light` |

```js
export function mount(host, settings, context) {
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:absolute;inset:0;inline-size:100%;block-size:100%';
  host.append(canvas);
  const ratio = Math.min(globalThis.devicePixelRatio || 1, 2);
  let values = settings;
  let scheme = context.scheme;
  let frame = 0;
  let running = false;
  const paint = () => { /* 根据 values，以 scheme 的色调和 ratio 的像素密度绘制一帧 */ };
  const tick = () => { paint(); frame = requestAnimationFrame(tick); };
  const start = () => { if (running || context.reducedMotion) return; running = true; frame = requestAnimationFrame(tick); };
  const stop = () => { running = false; cancelAnimationFrame(frame); };
  paint();
  start();
  return {
    update(next, nextContext) { values = next; scheme = nextContext.scheme; paint(); },
    pause: stop,
    resume: start,
    destroy() { stop(); canvas.remove(); }
  };
}
```

特效仅在 `host` 内绘制，将自己的 `canvas` 或 `video` 添加到其中，保持页面其他部分原样。像素密度上限为 2。启用 `reducedMotion` 时仅绘制一帧静态画面，之后不再请求帧。`update(settings, context)` 接收新设置和配色方案，无须重新挂载。执行 `destroy` 后，应清除节点、动画帧请求、观察器和事件监听器。

## 特效目录

[effects.simai.io](https://effects.simai.io/) 是官方特效目录，可浏览特效及其配色方案和设置。源代码和目录文件位于 `simai/ui-effects` 仓库。页面通过包含提交标识的地址加载目录。本文示例固定使用提交 `e3a6c512f562e214bb33cab79cfac0c8ad1ead4e`，其中的特效均无配对：

```text
https://cdn.jsdelivr.net/gh/simai/ui-effects@e3a6c512f562e214bb33cab79cfac0c8ad1ead4e/
```

| 配色方案 | 特效 |
|:---|:---|
| 两种均支持 | `constellation-net`、`hex-conduits`、`glyph-tide`（默认为深色）；`contour-map`、`halftone-tide`（默认为浅色） |
| 仅深色 | `aurora-curtain`、`comet-flow`、`nebula-mesh`、`neon-horizon`、`abyss-caustics`、`rain-glass`、`liquid-chrome` |
| 仅浅色 | `mist-gradient`、`daylight-caustics`、`leaf-shadows`、`paper-facets`、`paper-hills` |

这 17 个特效均声明了 `capabilities: ["windows"]`。在 `core.js` 之前配置目录：

```html
<script>
  window.SF_BOOT_CONFIG = {
    effects: {
      catalogue: 'https://cdn.jsdelivr.net/gh/simai/ui-effects@e3a6c512f562e214bb33cab79cfac0c8ad1ead4e/',
      indexSha256: '41dc65f33c5dd5bc519b153bd289de91e4dcf9e1632b0403edfc2f0ad018e2e2',
    },
  };
</script>
<script src="…/core/js/core.js"></script>
```

| `SF_BOOT_CONFIG.effects` 键 | 必填 | 含义 |
|:---|:---|:---|
| `catalogue` | 是 | 目录地址，使用包含特定提交标识的 URL |
| `index` | 否 | 相对于目录地址的索引路径，默认为 `catalogue/index.json` |
| `indexSha256` | 否 | 索引文件的 SHA-256 指纹，用于校验索引本身 |
| `foreign` | 否 | 外部特效的处理方式：`sandbox`（默认）表示在[隔离框架](#在隔离框架中运行外部特效)中运行，`refuse` 表示拒绝运行 |

运行任何代码之前，每个特效文件（`effect.json`、模块和 `styles` 中的样式表）都仅下载一次，并与目录索引中的 SHA-256（`effects[].files[].sha256`）核对。模块直接从已校验的字节执行，无须再次下载。校验依赖 `crypto.subtle`，页面须通过 `https` 或 `localhost` 在安全上下文中打开。固定目录以外的地址指向外部特效，核心仅在[隔离框架](#在隔离框架中运行外部特效)中运行它。

## 在隔离框架中运行外部特效

固定目录以外的特效，包括通过其他地址加载的 `effect.json` 以及目录特效通过 URL 引用的配对特效，一律在独立框架中运行：

```js
window.SF_BOOT_CONFIG = {
  effects: {
    foreign: 'sandbox', // 默认值； 'refuse' 表示拒绝外部特效
  },
};

const effect = await SF.Effects.loadEffect('https://example.com/fx/aurora/effect.json');
effect.sandboxed; // true

const placement = await SF.Effects.placeEffect(section, {effect: 'https://example.com/fx/aurora/effect.json'});
placement.sandboxed; // true
```

- **缺少索引时，框架就是信任边界。** 页面仅加载一次清单和清单中指定的文件，不发送 Cookie 或页面地址。由于没有索引，无法比对文件指纹。清单仍须通过 `checkEffectManifest` 校验，模块文本不会在宿主页面执行。特效服务器须支持 CORS，页面的 `connect-src` 也须允许访问该服务器。地址必须使用 `https` 或与页面同源，并以 `/effect.json` 结尾，否则会以 `invalid-reference` 为由拒绝加载。
- **框架。** `<iframe sandbox="allow-scripts">` 的大小与特效区域一致。它省略 `allow-same-origin`，具有不透明来源，因而无法访问 Cookie、存储或宿主页面的文档。也不启用 `allow-top-navigation`、`allow-popups`、`allow-forms` 和 `allow-modals`：导航顶层窗口会抛出错误，`window.open` 返回 `null`，对话框和表单均不可用。框架不加入无障碍树，也不接收指针事件。
- **框架策略。** 框架文档仅允许经指纹验证的核心执行脚本、来自 `blob:` 的特效模块、内联样式，以及来自 `data:` 和 `blob:` 的图像、音频和字体。请求、Worker、嵌套框架、外部图像、脚本和样式均被禁用（`connect-src 'none'`、`default-src 'none'`）。
- **消息。** 宿主页面向框架传递一个 `MessagePort`，通过它发送 `mount`（模块文本、样式、由 `effectSettings` 校验的设置、上下文、尺寸和调色板色调）、`update`、`size`、`pause`、`resume` 和 `destroy`。框架仅以 `mounted` 和 `error` 响应，宿主页面将它们作为数据读取。
- **生命周期。** 减少动态效果时显示静态帧，标签页隐藏或区域离开视口时暂停，`destroy` 后清空区域。
- **主题。** 框架的 `<html>` 获得 `theme-dark` 或 `theme-light` 类，以及对应的 `color-scheme`。外围区域与其他特效区域一样使用特效主题。框架未加载 Framework 样式表，宿主页面会读取区域的调色板色调（`--sf-<调色板>-<色调>`）并传入，使特效的外观与直接在页面中绘制时一致。
- **窗口。** 仅当外部特效声明 `capabilities: ["windows"]` 时，才能在一组卡片后绘制。框架覆盖整组卡片，特效图层按窗口裁剪，与目录特效相同。
- **配对。** 如果目录特效以地址引用配对特效，配对特效会加载到框架中。若外部特效以标识符指定配对，此标识符无法引用固定目录中的条目，因此不予加载，并发送原因是 `pair-of-foreign-effect` 的 `sf-effect-refused`。

若页面有自己的内容安全策略，使用 `srcdoc` 的框架还会继承该策略。如果页面设置了 `script-src`，请加入执行脚本的指纹和 `blob:`，使执行脚本和特效都能运行：

```text
script-src 'self' 'sha256-<SF.Effects.SANDBOX_RUNNER_SHA256>' blob:
```

使用当前发行版 `SF.Effects.SANDBOX_RUNNER_SHA256` 中的指纹字符串。升级 Framework 时请重新核对。

隔离框架仍有以下限制：

- 框架可以自行导航至另一地址，这不受该策略限制。一旦框架文档变化，核心会移除框架，并发送带有 `phase: 'sandbox'` 的 `sf-effect-error`。此类请求只能带走框架已收到的信息：设置、尺寸、配色方案和色调。
- 框架可以通过 `parent.postMessage` 向页面发消息。监听 `message` 的页面需要检查 `event.source` 和 `event.origin`。
- 除非浏览器将隔离框架放入独立进程，否则框架与页面共享进程，可能占用页面的 CPU 时间。

设置 `foreign: 'refuse'` 后，外部特效会以 `foreign-effect-needs-sandbox` 为由被拒绝，使用外部配对的区域会以 `foreign-pair-needs-sandbox` 为由隐藏，且不会请求外部地址。除 `'sandbox'` 之外的任何值都会触发拒绝，配置拼写有误时也不会放行。`SF.Effects.foreignMode()` 返回当前模式。

## 通过标记接入

页面加载后，带有 `data-sf-effect` 的区域会获得目录中的特效。区域离开页面时，核心会移除特效。是否观察之后添加的区域，仅在首次扫描时决定：此时若已设置 `SF_BOOT_CONFIG.effects.catalogue`，或页面已包含特效区域，就会开启观察。页面加载后再指定目录不会开启观察。要动态添加区域，请在 `core.js` 之前配置目录，或通过 `placeEffect` 放置特效。没有目录时，按标识符请求特效会被拒绝，原因为 `no-catalogue`。

| 属性 | 使用位置 | 含义 |
|:---|:---|:---|
| `data-sf-effect` | 区域 | 目录中的特效标识符或其 `effect.json` 的地址。目录以外的地址表示[外部特效](#在隔离框架中运行外部特效) |
| `data-sf-effect-settings` | 区域 | JSON 设置对象。JSON 无效时使用默认值，并在控制台显示警告 |
| `data-sf-effect-theme` | 区域 | [主题模式](#主题模式)：`auto`（默认）、`dark` 或 `light` |
| `data-sf-effect-windows` | 卡片组 | 用于[窗口模式](#窗口模式)的特效，替代 `data-sf-effect` |
| `data-sf-effect-window` | 组内卡片 | 将卡片作为能透出场景的窗口 |

核心将图层 `[data-sf-effect-layer]` 插入区域的第一个子节点，特效在其中绘制。核心为静态定位的区域设置 `position: relative`，为所有区域设置 `isolation: isolate`，使特效保持在内容下方。区域通过以下属性显示状态：

| 属性 | 值 |
|:---|:---|
| `data-sf-effect-state` | `loading`, `running`, `hidden`, `refused`, `failed` |
| `data-sf-effect-reason` | 隐藏或拒绝特效的原因，仅在 `hidden` 或 `refused` 状态下出现 |

:::example {id="guide/background-effects/declarative" label="通过标记加载目录中的特效"}
:::

### 主题模式

每个放置区域都有主题模式：`auto` 跟随页面，`dark` 始终为深色，`light` 始终为浅色。按以下顺序确定绘制内容：

1. 如果特效支持所需配色方案，则使用特效本身。
2. 如果配对特效支持该配色方案，则使用配对特效。
3. 在 `auto` 模式下，单配色方案的特效保留自身方案：仅支持深色的特效在浅色页面上仍为深色，仅支持浅色的特效在深色页面上仍为浅色，区域也会获得相应的主题类。
4. 如果指定了固定模式，但特效及其配对都不支持，则隐藏特效，并在区域中应用目标主题类以显示普通背景表面。

在 `auto` 模式下，特效跟随页面上 `<html>` 的主题类、`sf-theme-change` 事件和 `prefers-color-scheme`。同一特效通过 `update` 切换配色方案，无须重新挂载。编辑器仅提供特效或其配对能够绘制的固定模式（`allowedModes`）。

| 隐藏原因 | 触发条件 |
|:---|:---|
| `mode-not-drawable` | 特效及其配对均无法绘制指定的固定模式 |
| `foreign-pair-needs-sandbox` | 所需配对指向外部地址，且已禁用外部特效（`foreign: 'refuse'`），或配对模块未通过 `loadEffect` 提供 |
| `pair-refused` | 配对特效加载被拒绝 |
| `pair-not-loaded` | 需要配对特效，但未提供，或提供的清单无效或属于其他特效 |
| `pair-without-windows` | 窗口模式需要配对特效，但该配对未声明 `windows` |
| `unknown-theme-mode` | 模式不是 `auto`、`dark` 或 `light` |

:::example {id="guide/background-effects/theme-modes" label="深色、浅色和隐藏的特效"}
:::

### 窗口模式

窗口模式仅在一个与卡片组等大的图层上绘制一次特效。只有作为窗口的卡片会透出场景，因此多个窗口呈现同一个连续画面。调整尺寸、滚动、添加或删除卡片、标记窗口时，核心都会重建窗口遮罩。窗口使用特效主题，不绘制自己的背景。其他卡片保留页面主题。此模式要求特效声明 `capabilities: ["windows"]`，否则对应的标记会得到 `refused` 状态，原因为 `windows-not-declared`。

:::example {id="guide/background-effects/windows" label="同一场景透过两张卡片显示"}
:::

## 通过脚本接入

执行 `core.js` 后即可使用 `SF.Effects`：

| 成员 | 行为 |
|:---|:---|
| `checkEffectManifest(manifest)` | 校验清单，返回问题列表。空列表表示清单有效 |
| `checkSetting(setting, value)` | 校验单个值，返回 `{ok, value}` |
| `effectSettings(manifest, stored)` | 将已保存的值转换为特效设置。遍历清单中当前可读的键，跳过条件不成立的设置，采用有效的保存值或默认值。返回 `{settings, invalid}`，其中 `invalid` 列出值被舍弃的键 |
| `effectSchemes(manifest)` | 返回特效支持的配色方案。省略 `schemes` 时返回 `['dark', 'light']` |
| `pairIsForeign(manifest)` | 若通过地址指定配对特效，而非使用目录标识符，则返回 `true` |
| `pageScheme(document?)` | 返回 `'dark'` 或 `'light'`。优先读取 `<html>` 的主题类，否则读取系统设置 |
| `allowedModes(manifest, {pair?, foreign?})` | 返回编辑器可提供的模式。总是包含 `'auto'`，仅当特效或其配对支持某个固定模式时才包含该模式。已知配对清单时可通过 `pair` 传入。允许外部特效在框架中运行时计入外部配对，`foreign: 'refuse'` 时忽略 |
| `resolveTheme(manifest, {pageScheme?, themeMode?, pair?, foreign?})` | 决定绘制内容：返回 `{effect: 'self' \| 'pair', scheme}`（使用配对时另含 `pair`，以地址指定配对时另含 `sandboxed: true`），或 `{hidden: true, reason}` |
| `mountEffect(host, options)` | 按生命周期规则挂载已加载的模块，提供 `themeMode` 时使用相应的主题模式 |
| `mountWindows(group, options)` | 在窗口模式下挂载已加载的模块 |
| `loadEffect(reference, {catalogue?, foreign?})` | 加载目录中的特效并校验完整性，或为隔离框架加载外部特效 |
| `placeEffect(element, options)` | 加载特效并放置在区域内或一组窗口后 |
| `foreignMode(value?)` | 返回外部特效的处理方式 `'sandbox'` 或 `'refuse'`。不传参数时读取 `SF_BOOT_CONFIG.effects.foreign` |
| `SANDBOX_RUNNER_SHA256` | 框架中执行脚本的 SHA-256 指纹（base64），供自定义页面策略的 `script-src` 使用 |
| `EFFECT_FORMAT` | `{schema: 'simai.effect', schema_version: 1}`，编写 `effect.json` 时应加入清单的格式字段 |
| `EFFECT_SCHEMA` | 旧格式标记 `simai.effect.v1`，可用至 2026-12-01。请改用 `EFFECT_FORMAT` |

### `loadEffect` 和 `placeEffect`

`loadEffect(reference, {catalogue, foreign})` 接受特效标识符或 `effect.json` 的地址。`catalogue` 默认取自 `SF_BOOT_CONFIG.effects.catalogue`，`foreign` 默认取自 `SF_BOOT_CONFIG.effects.foreign`。返回的 Promise 解析为 `{id, url, manifest, module, styles, sandboxed}`：目录特效的 `sandboxed` 为 `false`，外部特效的为 `true`，其模块仅在框架中执行。拒绝加载时，错误对象的 `reason` 字段说明原因：

| `reason` | 原因 |
|:---|:---|
| `integrity` | 文件指纹与索引不符，`detail.file` 指明文件 |
| `foreign-effect-needs-sandbox` | 地址位于固定目录之外，且已禁用外部特效（`foreign: 'refuse'`） |
| `invalid-reference` | 外部地址既非 `https` 也不与页面同源，或未以 `/effect.json` 结尾 |
| `no-catalogue` | 未指定目录 |
| `not-in-catalogue` | 索引中没有该特效 |
| `file-not-in-index` | 特效的索引条目中没有该文件 |
| `invalid-index` | 索引不可读或格式错误 |
| `invalid-manifest` | 清单未通过校验 |
| `manifest-mismatch` | 清单中的 `id` 与索引条目不符 |
| `fetch-failed` | 文件加载失败 |
| `module-failed` | 模块执行失败或未导出 `mount` |
| `no-integrity-check` | 页面不在安全上下文中，无法使用 `crypto.subtle` |
| `no-effect` | 特效引用为空 |

`placeEffect(element, {effect, settings, themeMode, windows, catalogue, locale, foreign})` 加载特效及其配对，在区域内容下方的图层中绘制。按目录标识符加载时校验完整性，按外部地址加载时使用隔离框架。若设置 `windows`（`true` 或窗口选择器），特效会在卡片组的窗口后绘制。成功时返回带 `sandboxed` 字段的放置对象。若被拒绝则返回 `null`，将区域的 `data-sf-effect-state` 设为 `"refused"`，并将 `loadEffect` 的原因写入 `data-sf-effect-reason`。未声明 `capabilities: ["windows"]` 的特效在窗口模式下会被拒绝，原因为 `windows-not-declared`。

如果配对加载失败，系统会为其发送 `sf-effect-refused`。原因可能是加载错误本身、`pair-of-foreign-effect`（外部特效以目录标识符指定配对）或 `pair-failed`（错误未给出原因）。主特效仍会放置。如果随后选中的主题模式需要配对，放置区域会隐藏，具体原因见[主题模式](#主题模式)。

:::example {id="guide/background-effects/catalogue" label="使用 loadEffect 和 placeEffect 校验索引"}
:::

### `mountEffect` 和 `mountWindows`

`mountEffect` 和 `mountWindows` 用于挂载产品已自行加载并校验的模块，例如产品内置的特效。

```js
const manifest = await fetch('/effects/sample-dots/effect.json').then((response) => response.json());
const module = await import('/effects/sample-dots/sample-dots.js');
const host = document.querySelector('.sign-in-art');

const effect = SF.Effects.mountEffect(host, {manifest, module, stored: savedValues, scheme: 'dark'});
effect.update(newValues, {scheme: 'light'});

const placement = SF.Effects.mountEffect(host, {manifest, module, stored: savedValues, themeMode: 'auto', area: section});
placement.update(savedValues, {themeMode: 'dark'});
placement.destroy();
```

| `mountEffect` 调用方式 | 行为 |
|:---|:---|
| 不带 `themeMode` | 使用 `scheme` 绘制。如果不支持，则使用默认配色方案。`update(settings, {scheme})` 可更改设置和配色方案 |
| 带 `themeMode` | 根据主题模式选择配色方案与特效。`pair` 是已从目录加载的配对，格式为 `{manifest, module}`。`area` 是接收主题类的元素，默认为 `host`。`update(settings, {themeMode})` 可更改设置与模式 |

放置对象除了 `update`、`pause`、`resume` 和 `destroy` 方法，还提供 `effect`（`'self'`、`'pair'`，隐藏时为 `null`）、`resolution`（`resolveTheme` 的返回值）、`scheme`（实际绘制的配色方案或 `null`）和 `themeMode` 字段。绘制内容在框架中运行时，`sandboxed` 为 `true`。执行 `destroy` 后，区域恢复原有主题类。`mountEffect` 在页面上执行传入的模块。要在框架中运行外部代码，须通过 `loadEffect` 或 `placeEffect` 加载。以地址指定的配对只能在框架中运行，且须使用 `loadEffect(地址)` 的返回结果；通过其他途径传入的模块不会执行，放置区域会隐藏，原因为 `foreign-pair-needs-sandbox`。

`mountWindows(group, {manifest, module, stored, pair, locale, themeMode, windows})` 在卡片组的窗口后绘制特效。`windows` 是窗口选择器，默认为 `[data-sf-effect-window]`，`themeMode` 默认为 `auto`。若窗口变化并非由对应属性引起，例如修改了自定义选择器匹配的类，可调用 `refresh()` 重建遮罩。若特效没有声明 `capabilities: ["windows"]`，`mountWindows` 会抛出 `TypeError`。

如果清单无效或模块未导出 `mount`，`mountEffect` 会抛出 `TypeError`。每次挂载都会执行以下操作：

- 在绘制元素（`host`，通过 `placeEffect` 或标记接入时为特效图层）上设置 `aria-hidden="true"`、`pointer-events: none` 和带特效名称的 `data-sf-effect`。屏幕阅读器会跳过背景，背景也不干扰指针操作。
- 通过 `effectSettings` 传入设置，缺失或无效的值使用默认值。
- 标签页隐藏或区域离开视口时调用 `pause()`，重新可见时调用 `resume()`。
- 用户开启或关闭减少动态效果时重新挂载特效，以便立即切换静态帧。
- `destroy()` 后清空绘制元素并移除自身的监听器。各方法可按任意顺序重复调用。

### 事件

| 事件 | 触发时机 | `detail` |
|:---|:---|:---|
| `sf-effect-refused` | 特效加载被拒绝，或因外部配对、配对被拒绝而隐藏区域。事件从区域冒泡，并在控制台显示警告 | `{effect, reason, …}` |
| `sf-effect-error` | 特效在 `update`、`pause`、`resume` 或 `destroy` 中抛出错误，或通过标记放置的特效挂载失败（`phase: 'mount'`）。事件会冒泡 | `{effect, phase, message}`，框架内的特效还包含 `sandboxed: true` |

对于框架内的特效，如果模块未能加载或未导出 `mount`，`phase` 为 `module`。如果挂载或某个方法抛出错误，则为 `mount` 或相应的方法名。如果框架导航至其他地址并被核心移除，则为 `sandbox`。

产品负责捕获挂载错误并显示自己的默认特效。对于非产品自带且未经产品自行校验的特效，核心只允许其在[隔离框架](#在隔离框架中运行外部特效)中运行。

## 测试套件

在列表中展示特效前，产品应运行 Framework 源代码中与发行版对应的 `scripts/effect-kit.mjs`（`simai/ui-source`）。此脚本需要 Node.js、Playwright 和已安装的 Chromium。传入特效目录（含 `effect.json` 及其引用的文件）和已构建的 Framework 根目录，即 `sf-build framework --out` 的输出目录（参见[使用 `sf-build` 构建包](/zh-hans/guide/introduction/structure/#构建组件包-sf-build)）。脚本从中读取 `core/core/js/core.js`。也可以使用其他目录，只要其中的 `core/core` 对应同一发行版 `ui` 包的 `distr/core`。

```bash
node scripts/effect-kit.mjs ./effects/sample-dots ./framework-build
```

脚本逐项输出结果（`ok` 或 `FAIL` 及详细信息）。任一项失败即以状态码 1 退出。每个特效都要通过以下十一项检查：

| 检查项 | 检查内容 |
|:---|:---|
| `manifest` | 清单通过 `checkEffectManifest` 校验。否则跳过其他检查 |
| `defaults` | 每项设置的默认值均有效 |
| `mounts` | `mount()` 返回 `update`、`pause`、`resume`、`destroy`，并在区域中绘制 |
| `no-network` | 除自身文件外，特效不请求其他资源 |
| `still-motion` | 启用减少动态效果后，特效绘制静态画面并停止请求帧 |
| `hidden-tab` | 标签页隐藏时不请求帧 |
| `pixel-ratio` | `canvas` 的尺寸不超过区域尺寸的两倍 |
| `update` | 使用新设置调用 `update()` 不触发重新挂载，区域节点保持原样 |
| `cleanup` | `destroy()` 后区域为空，且不再请求帧 |
| `remount` | `destroy()` 后可以重新挂载特效 |
| `accessibility` | 区域不在无障碍树中，也不接收指针事件 |

其余检查取决于清单声明的能力：

| 检查项 | 检查内容 |
|:---|:---|
| `scheme-<配色方案>` | 对每种已声明的配色方案，在 `.theme-<配色方案>` 区域截取的每一帧都要符合明暗要求：深色帧的平均相对亮度低于 0.18，浅色帧不低于 0.18 |
| `contrast-<配色方案>` | 在默认设置下取五帧中的最差结果：相对于至少 95% 的像素，`--sf-on-surface` 的对比度不低于 4.5:1，`--sf-on-surface-variant` 不低于 3:1 |
| `scheme-switch` | 支持两种方案的特效通过 `update(settings, {scheme})` 切换，无须重新挂载，画面明暗随之变化 |
| `windows` | 在三个带遮罩的窗口后仅绘制一次特效。窗口外看不到特效，场景覆盖整个卡片组，缩窄卡片组后仍然如此 |
| `pair` | 以地址指定的配对仅可在隔离框架中运行，不能直接在页面运行；以标识符指定的配对须来自目录并通过索引校验 |

使用 `--sandbox` 参数还会把特效作为外部特效进行检查：

```bash
node scripts/effect-kit.mjs ./effects/sample-dots ./framework-build --sandbox
```

| 检查项 | 检查内容 |
|:---|:---|
| `sandbox` | 通过 `effect.json` 的地址加载特效，在隔离框架（`sandboxed`）中成功挂载并绘制，`destroy()` 后区域为空 |

源代码提供了示例：`tests/fixtures/effect-sample` 通过全部检查，`tests/fixtures/effect-schemes` 展示双配色方案与窗口模式。`tests/fixtures/effect-bad` 违反四项规则：访问网络、在减少动态效果时继续绘制、在隐藏标签页中绘制、`destroy` 后继续请求帧。因此它无法通过 `no-network`、`still-motion`、`hidden-tab` 和 `cleanup`。

## 标准要求

`simai.effect` 1.5.0 定义了二十项必备要求。

| 要求 | 内容 |
|:---|:---|
| `manifest-describes-everything` | 清单完整描述名称、版本、标签、模块、样式、预览图、适用区域、配色方案、配对、能力、设置和资源要求。产品可在不运行特效代码的情况下展示和配置特效，并通过自己的记录视图从清单生成设置表单 |
| `settings-are-typed-and-bounded` | 每项设置均含键、类型、标签和有效默认值。数值指定范围，字符串指定长度，选择项列出选项，文件设置指定站点文件类型。`when` 引用另一项设置及其有效值，条件不得成环 |
| `values-checked-before-use` | 保存和传入特效前均校验各项值。缺失或无效时使用默认值。条件为假时不读取设置 |
| `one-module-one-mount` | 模块导出 `mount(host, settings, context)`，返回 `update`、`pause`、`resume` 和 `destroy` 方法。通过 `update(settings, context)` 更新设置和配色方案，无须重新挂载 |
| `draws-in-its-host-only` | 特效只在宿主区域中绘制，像素密度不超过 2，不影响页面其他部分 |
| `no-network` | 特效不发起网络请求，仅使用自身文件以及设置中指定的站点文件 |
| `reduced-motion-still` | 开启减少动态效果时立即显示一帧静态画面 |
| `hidden-tab-idle` | 标签页隐藏时不绘制，也不请求帧 |
| `not-in-the-way` | 区域置于页面控件下方，不进入无障碍树，也不接收指针事件。页面中声明 `interactive: true` 的特效可在未被页面内容遮挡的位置接收指针事件，但不获取焦点，也不加入 Tab 顺序。隔离框架中的外部特效始终不接收指针事件。右击背景可打开小菜单，显示特效名称、版本、作者、主页链接及暂停操作 |
| `clean-destroy` | `destroy` 后清除节点、动画帧请求、观察器和监听器，并支持重新挂载 |
| `schemes-and-pair-declared` | 特效声明支持的配色方案，首项为默认方案。每种方案针对其背景绘制。省略时表示支持两种方案。单方案特效可指定支持另一种方案的配对 |
| `theme-follows-the-placement` | 放置区域的主题模式为 `auto`、`dark` 或 `light`。依次尝试主特效、配对特效、在浅色页面保留深色特效，最后显示普通表面。编辑器仅提供能够绘制的模式 |
| `area-takes-the-drawn-theme` | 区域采用实际绘制方案的主题类。使用默认设置时，正文对比度不低于 4.5:1；次要文本须为大字号，对比度不低于 3:1 |
| `drawn-with-palette-tones` | 特效为每种配色方案选择调色板色调，绘制时不依赖主题角色 |
| `windows-are-mask-safe` | 声明 `windows` 的特效在多张卡片后绘制一个连续场景，不依赖被遮罩覆盖的内容。仅窗口采用特效主题 |
| `failure-falls-back` | 挂载失败或运行出错时，产品使用默认特效替代并通过 `sf-effect-error` 报错，使页面保持可用 |
| `foreign-effects-sandboxed` | 外部特效仅在不含 `allow-same-origin` 的框架内运行，受严格的内容安全策略限制，并通过消息接收设置 |
| `pair-under-the-same-trust` | 配对与主特效遵循相同的信任规则。目录标识符须通过索引校验，外部地址仅能在隔离框架内运行，无法隔离时则拒绝加载 |
| `installed-effects-checked` | 安装前须检查包中的文件类型、大小、清单和各文件的指纹。安装后默认禁用，直到用户主动启用 |
| `kit-before-listing` | 产品在展示特效前运行测试套件，检查配色方案、对比度、方案切换、窗口模式及配对的可信性 |

关于动态效果和故障隔离，此标准以[组件交互规则](/zh-hans/guide/standards/interaction-rules/)为依据。标准要求由人工核对，浏览器内可以测量的部分由测试套件检查。

## 另请参阅

- [标准索引](/zh-hans/guide/standards/map/) — 此标准与其他标准的关系，以及可供机器读取的副本。
- [组件交互规则](/zh-hans/guide/standards/interaction-rules/) — 减少动态效果与故障隔离。
- [主题](/zh-hans/guide/colour/themes/) — `theme-dark`、`theme-light` 及局部主题。
- [颜色基础值与调色板](/zh-hans/guide/colour/palettes/) — 绘制特效所用的色调。
- [动效](/zh-hans/guide/size-and-type/motion/) — 系统的减少动态效果设置。
- [使用 `sf-build` 构建包](/zh-hans/guide/introduction/structure/#构建组件包-sf-build) — 如何为测试套件构建 Framework。
