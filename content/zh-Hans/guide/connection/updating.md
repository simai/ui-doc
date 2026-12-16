---
title: "更新项目"
description: "将项目从一个 Framework 发行版本升级到另一个版本，并同步升级已接入的产品包。"
---

# 更新项目

升级时以变更日志为依据。工具自动完成可机械替换的部分，其余由开发者处理。本节给出升级步骤，并用日志条目说明具体修改。

## 更新项目

升级是将项目切换到新的 Framework 发行版本，并同步更新已接入的产品包。下文介绍升级顺序、`sf-upgrade` 工具以及如何使用 AI 辅助迁移。

### 升级步骤

1. 确认项目当前的发行版本（见下文）。
2. 选择目标 Framework 发行版，记下其标识和完整提交。如果使用 CDN，也记下对应的 `@simai-studio/ui` 版本，并在访问 CDN 前确认 npm 已列出该版本（见 [npm 包](/zh-hans/guide/connection/delivery/#npm-包)）。若接入产品包，请获取构建记录中指定该 Framework 发行版的包。
3. 对项目运行 `sf-upgrade`，处理所有发现项（见 [sf-upgrade 工具](#sf-upgrade-工具)）。`--apply` 改写的源码适用于新版本，因此请一并部署修改后的源码和新分发包。
4. 在测试环境中整体替换分发包。自托管时替换整个 `distr/` 目录，使用 CDN 时更改三个资源地址中的包版本。
5. 在手机和桌面宽度下分别检查浅色和深色主题，并查看 Network 和 Console。在包含 Smart 组件的页面上，确认 `SF.deprecations.list()` 为空。
6. 记录新发行版标识、完整提交、npm 版本（使用 CDN 时）及各产品包构建记录。
7. 将同一份已验证的文件部署到生产环境。

**确认项目当前版本。** 分发包不包含发行版本标识，因此页面无法直接报告此信息。可以通过以下方式确认：

- 查看项目锁定文件（如有，见[版本管理](/zh-hans/guide/connection/versions/)）。
- 检查分发包地址。CDN 地址包含 npm 版本，运行 `npm view @simai-studio/ui@<version> simai` 可查到发行版本和提交。`ui` 的 `contracts/releases/` 中，每条发行记录的 `runtime_sources.core.commit` 列出对应提交。
- 自托管且无记录时，比对文件。已部署的 `distr/` 应与 `ui` 某次发行版提交的 `distr/` 完全一致。以下命令可比较两个副本，`diff` 没有输出表示完全一致：

  ```bash
  mkdir -p /tmp/release
  git -C simai-ui archive <release-commit> distr | tar -x -C /tmp/release
  diff -r /tmp/release/distr public/assets/simai-framework/ui/distr
  ```

回滚也应整体执行：同时恢复旧 Framework 版本和配套的旧产品包，避免混用文件。

### sf-upgrade 工具

`ui-source` 仓库的 `scripts/sf-upgrade.mjs` 读取日志并扫描项目源码，包括 HTML、PHP、Blade、Twig、Vue、JavaScript、TypeScript、CSS、SCSS、Markdown 和 JSON。工具与日志均在公开仓库 [`simai/ui-source`](https://github.com/simai/ui-source) 中，不随 `ui` 分发。发行记录的 `build_inputs.source.commit` 指明所用 `ui-source` 提交（见[发行版本与发行记录](/zh-hans/guide/connection/delivery/#发行版本与发行记录)）。

请从**目标发行版**（项目要升级到的版本）对应的 `ui-source` 修订版本读取工具和日志：`git checkout <build_inputs.source.commit>`。较新的日志可能给出目标发行版尚未支持的规范名称，`--apply` 会由此写入该版本无法识别的名称。发行版 `ui-87018fb0417e` 对应提交 `39688984276b8cce34ef32fbf382f658c6909503`。

工具仅需要 Node.js，无需安装其他依赖。

```bash
node scripts/sf-upgrade.mjs ../my-product                      # 仅生成报告
node scripts/sf-upgrade.mjs ../my-product --apply              # 执行机械替换
node scripts/sf-upgrade.mjs ../my-product --json               # 生成供 AI 和脚本读取的报告
node scripts/sf-upgrade.mjs ../my-product --since 2026-10-01   # 仅显示自该日期起的记录
node scripts/sf-upgrade.mjs ../my-product --journal ./journal.json   # 使用其他日志文件
```

| 参数 | 作用 |
|:---|:---|
| `<项目目录>` | 必填，递归扫描该目录及其子目录 |
| `--apply` | 自动执行可机械替换的更改并重写文件 |
| `--json` | 以单份 JSON 文档输出报告；与 `--apply` 一起使用时会有 `applied: true` |
| `--since YYYY-MM-DD` | 仅检查当天或之后弃用的条目（`deprecated_on`） |
| `--journal <path>` | 从指定文件读取日志，默认读取工具旁的 `contracts/changes/journal.json` |

选项可以组合使用：`--apply --json` 会执行替换并输出报告。

`--json` 报告包含一个 JSON 对象：

```json
{
  "summary": {"project": "/abs/my-product", "files": 214, "findings": 3,
              "mechanical": 2, "applied": false, "manual": 1},
  "findings": [
    {"file": "templates/cart.html", "line": 12, "record": "attribute-type-to-appearance",
     "stage": "compat", "from": "type", "to": "appearance", "mechanical": true}
  ],
  "manual": [
    {"id": "…", "summary": "…", "manual": "…", "examples": {"before": "…", "after": "…"},
     "places": ["templates/cart.html:40 …"]}
  ]
}
```

| 字段 | 内容 |
|:---|:---|
| `summary` | 扫描目录、文件数、发现项总数、可自动替换数、是否执行了替换（`applied`），以及需手动处理的条目数（`manual`） |
| `findings` | 各发现项包含相对项目目录的文件名、行号、日志条目、阶段、旧名称、规范名称（无替代时 `to` 为 `null`），以及能否自动替换。`--apply` 执行的替换仍保留在列表中，`summary.applied` 为 `true` |
| `manual` | 每个手动条目的 `id`、`summary`、`manual` 操作说明、`examples` 示例及 `places` 位置，位置格式为 `文件:行号 名称` |

退出码：`0` 表示没有发现项，或使用 `--apply` 后仅剩已完成的自动替换；`1` 表示仍有未处理项（未用 `--apply` 时为任何发现项，使用时为手动项）；`2` 表示未提供项目目录。

工具跳过 `node_modules`、`vendor`、`.git`、`dist`、`build`、`build_production`、`storage` 和 `.artifacts`。**`distr` 不在排除列表中。** 如果扫描范围内包含自托管分发包（如 `public/assets/simai-framework/ui/distr/`），工具也会在 Framework 文件中找到旧名称，`--apply` 将改写它们。请只扫描项目源码目录，或将分发包放在扫描范围之外。

- 不带 `--apply` 时，工具报告文件、行号、旧名称、规范名称和日志条目。只要仍有发现项就返回退出码 1，适合接入项目检查。
- 带 `--apply` 时，工具自动替换属性、取值、事件、类、令牌和实用类。若同一标签已包含规范名称，则只移除旧名称。页面运行时也以规范名称为准。
- 工具读取 `.html`、`.htm`、`.php`（含 `.blade.php`）、`.twig`、`.vue`、`.js`、`.mjs`、`.ts`、`.jsx`、`.tsx`、`.css`、`.scss`、`.md` 和 `.json`。这些文件内由单引号、双引号或反引号包围的旧事件名均会被替换，包括 JavaScript、Vue 和 Blade。例如 `addEventListener('sf-range-slider-change', …)` 会变为 `addEventListener('change', …)`。
- 组件属性仅在该组件的起始标签中查找，属性值在 `<sf-…>` 的起始标签中查找，事件名在任何引号字符串中查找，类和令牌按独立词在所有位置查找。`.json` 和 `.md` 也可能匹配，例如键 `"type"`。请先审阅再执行 `--apply`。
- 其余发现项列为手动工作，并附上日志中的说明和示例。
- **自动替换条目的 `manual` 说明不会输出。** 工具仅为需手动处理的位置打印此说明。若自动替换条目也有 `manual` 字段，请在日志中阅读，它会解释替换如何改变行为（见[自动替换条目](#自动替换条目)）。
- `--since` 只检查在指定日期或之后弃用的条目。发行记录不包含日期。如果无法确认当前版本或上一次更新时间，请省略 `--since` 检查全部日志。
- 工具也读取已移除的条目，因此项目无论落后多少个版本都可升级。
- 包组件只从已声明的包中加载。如果日志将组件迁移到包（`to` 为 `SF_BOOT_CONFIG.packages.<name>`），项目已使用其标签，却没有以 `packages: {<name>: …}`、`packages.<name> = …` 或 `SF.RuleLoader.registerPackage('<name>', …)` 声明包，工具会报告手动项并提示补充[组件包声明](/zh-hans/guide/connection/loader/#组件包)。`component-larena-package-move` 将 `sf-table`、`sf-data-view`、`sf-property-view` 和 `sf-admin-menu` 迁移至来自 `simai/ui-pro` 的 `pro` 包。它们不再由 `ui` 提供。页面必须声明 `pro`，例如 `SF_BOOT_CONFIG.packages.pro = {base: '/assets/pro/cfaab360bb397013e3eadec139b60b9d9b9f14e4/smart'}`（路径规则见[组件包](/zh-hans/guide/connection/loader/#组件包)），并接入构建记录与页面所用 Framework 版本一致的包。不使用 Larena 的项目从 `simai/ui-pro` 发行版获取构建产物（见[获取 pro 包构建产物](/zh-hans/guide/introduction/structure/#pro-组件包的预构建版本)）。

手动修改后重新运行工具，直到没有发现项。一次手动修改可能显露出下一处可自动替换的位置，例如刚刚手动更改的属性值。

以下三个条件同时满足时，项目更新完成：

1. `sf-upgrade` 没有发现项；
2. 项目检查全部通过；
3. 受影响的页面上 `SF.deprecations.list()` 为空。

### 借助 AI 更新

日志提供明确的替换关系，AI 无需猜测。请向 AI 提供三类材料：

1. `sf-upgrade --json` 报告，包括匹配位置和手动工作列表；
2. 报告引用的日志条目；
3. 产品自身的检查。

AI 应遵循以下规则：

- 先用 `--apply` 自动替换，再严格按对应条目的说明和示例处理每一处手动项；
- 不要推测日志中未列出的替换关系；
- 使用与开发者相同的三项完成条件（见 [sf-upgrade 工具](#sf-upgrade-工具)）。

AI 协作的通用规则见[与 AI 协作](/zh-hans/guide/standards/ai/#使用-ai)。

## 示例：应用日志条目

下面说明如何根据日志条目修改项目。条目分为自动替换和手动处理两类。

### 自动替换条目

以[变更日志](/zh-hans/guide/connection/change-lifecycle/#变更日志)中的 `attribute-type-to-appearance` 为例：`rewrite` 为 `rename-attribute`，`sf-button` 的 `type` 属性改为 `appearance`。

假设项目模板中包含以下标记：

```html
<sf-button type="outline" text="取消"></sf-button>
```

各阶段的具体行为如下：

1. **在页面上。** 处于兼容期时，按钮仍可使用，Smart 组件会将 `type` 视为 `appearance`。`SF.deprecations.list()` 显示组件 `sf-button`、旧名称 `type` 和规范名称 `appearance`。
2. **生成报告。** `node scripts/sf-upgrade.mjs ../my-product` 输出文件、行号、`type` → `appearance` 替换关系及 `attribute-type-to-appearance` 条目，并注明可以自动替换。
3. **执行替换。** 加上 `--apply` 后，工具会改写标记：

   ```html
   <sf-button appearance="outline" text="取消"></sf-button>
   ```

   若标签同时包含两个属性，工具只移除 `type`，保留 `appearance`。
4. **验证。** 再次运行 `sf-upgrade` 应无发现项，页面的 `SF.deprecations.list()` 也应为空。

新名称由条目的 `to` 字段给出，开发者和 AI 都无需猜测。

**一个条目可包含多个名称。** `event-change-aliases` 将多个旧变更事件统一为 `change`，包括 `sf-button-group` 的 `sf-button-group-change`、`sf-datepicker` 的 `sf-datepicker-change` 与 `sf-change`、`sf-dropdown` 的 `sf-dropdown:change`，以及 `sf-range-slider` 的 `sf-range-slider-change` 和 `onSliderChange`。`sf-button-group` 的 `select()` 和 `clear()` 也会发出 `change` 和相应旧事件。兼容期内，新旧事件一起触发，旧代码仍能工作。`sf-datepicker` 的旧 `sf-change` 使用不同的 `detail`，包含组件的全部数据，而 `change` 只包含规定的字段（见[页面中的组件](/zh-hans/guide/smart-components/page/)）。

**自动替换也可能改变行为。** `event-change-aliases` 将 `sf-range-slider` 的 `sf-range-slider-change` 等旧事件机械替换为 `change`。其 `manual` 字段说明，代码设置值也会触发 `sf-range-slider-change`，但 `change` 仅在用户操作时触发（见 [change 事件](/zh-hans/guide/smart-components/page/#change-事件)）。如果代码依赖编程赋值后的事件，迁移后应自行调用处理函数。`sf-upgrade --apply` 不会输出这条提示（见 [sf-upgrade 工具](#sf-upgrade-工具)），请阅读每个已应用条目的 `manual` 字段。

### 手动处理条目

当 `rewrite` 为 `manual` 时，没有可直接替换的唯一规范名称，需要项目开发者作出选择。

1. **生成报告。** `sf-upgrade` 找出包含旧名称的位置，即使启用 `--apply` 也不会更改。这些位置与条目的 `manual` 和 `examples` 一同列入手动工作清单。
2. **修改。** 开发者或 AI 根据 `manual` 的具体说明逐一修改。
3. **验证。** 更新的完成条件仍是前述三项（见 [sf-upgrade 工具](#sf-upgrade-工具)）。

`sf-upgrade` 不扫描行为变化（`kind: behaviour`）或 JavaScript 属性重命名（`kind: property`）。这类条目的 `manual` 字段会说明需要检查和修改什么。开发者或 AI 应按 `from`、`to` 定位对应代码，再通过项目检查确认结果。

## 新的标签名称

从 `ui-87018fb0417e`（`@simai-studio/ui` 5.20261213.2224）开始，部分 Smart 组件改用“类别在前、限定词在后”的名称，例如 `sf-datepicker` 更名为 `sf-input-date`。在 2027-01-01 前，Loader 将旧标签定义为新标签的别名，因此旧页面仍可使用。`SF.tags.list()` 列出当前有效的名称（见 [JS API](/zh-hans/guide/connection/js-api/)）。文档示例暂时仍显示旧标签，各页的参考部分提供新名称。

| 旧标签 | 新标签 |
|:---|:---|
| `sf-avatars` | `sf-avatar-group` |
| `sf-close` | `sf-button-close` |
| `sf-copy-button` | `sf-button-copy` |
| `sf-icon-button` | `sf-button-icon` |
| `sf-change-confirm` | `sf-confirm-change` |
| `sf-inline-editor` | `sf-editor-inline` |
| `sf-composition-overlay` | `sf-editor-overlay` |
| `sf-download-file` | `sf-file-download` |
| `sf-page-header` | `sf-header-page` |
| `sf-site-header` | `sf-header-site` |
| `sf-code-input` | `sf-input-code` |
| `sf-color` | `sf-input-color` |
| `sf-country-code` | `sf-input-country` |
| `sf-datepicker` | `sf-input-date` |
| `sf-image-field` | `sf-input-image` |
| `sf-lookup` | `sf-input-lookup` |
| `sf-quantity` | `sf-input-quantity` |
| `sf-rich-text` | `sf-input-rich` |
| `sf-textarea` | `sf-input-textarea` |
| `sf-context-menu` | `sf-menu-context` |
| `sf-range-slider` | `sf-slider-range` |

`pro` 包也按相同规则重命名组件：

| 旧标签 | 新标签 |
|:---|:---|
| `sf-thread-list` | `sf-chat-threads` |
| `sf-content-editor` | `sf-editor-content` |
| `sf-property-view` | `sf-view-properties` |
| `sf-table` | `sf-view-table` |
| `sf-data-view` | `sf-view` |

同时，`sf-change-confirm` 已从 `pro` 包迁入 SIMAI Framework 发行版（见[确认更改](/zh-hans/smart/actions/confirm-change/)）。

## 新的阴影名称

新的阴影系统按元素所处位置命名：页面、抬升、浮层和窗口（见[表面与阴影](/zh-hans/guide/colour/elevation/)）。到 2027-01-01 为止，旧名称仍会显示对应位置的阴影，因此旧页面继续工作，但当新位置的阴影与旧层级不同时，外观会改变。相关日志条目为 `token-c20-shadow-places`、`utility-c20-shadow-places`、`utility-c20-elevation-former` 和 `utility-c20-coloured-shadows`。单纯更名可由 `sf-upgrade` 自动替换；高度类和彩色阴影需手动处理（见下文）。

类名：

| 旧类名 | 新类名 |
|:---|:---|
| `shadow-0` | `shadow-flat` |
| `shadow-1` | `shadow-raised` |
| `shadow-2`, `shadow-3` | `shadow-overlay` |
| `shadow-4`, `shadow-5` | `shadow-modal` |
| `drop-shadow-0` | `drop-shadow-flat` |
| `drop-shadow-1` | `drop-shadow-raised` |
| `drop-shadow-2`, `drop-shadow-3` | `drop-shadow-overlay` |
| `drop-shadow-4`, `drop-shadow-5` | `drop-shadow-modal` |

带 `hover:` 的类同样替换（如 `hover:shadow-1` → `hover:shadow-raised`）。`elevation-0` 至 `elevation-5` 也是截至 2027-01-01 的旧名。每个旧类应改写为一对类：对应位置的背景和阴影。`sf-upgrade` 会报告但不会自动将一个类拆为两个。

| 旧类名 | 替代写法 |
|:---|:---|
| `elevation-0` | `bg-surface-page shadow-flat` |
| `elevation-1` | `bg-surface-card shadow-raised` |
| `elevation-2`, `elevation-3` | `bg-surface-popup shadow-overlay` |
| `elevation-4`, `elevation-5` | `bg-surface-popup-nested shadow-modal` |

变量：

| 旧变量 | 新变量 |
|:---|:---|
| `--sf-ui-shadow-top` | `--sf-shadow-flat` |
| `--sf-ui-shadow-1`, `--sf-elevation-1--shadow`, `--sf-shadow-card` | `--sf-shadow-raised` |
| `--sf-ui-shadow-2`, `--sf-ui-shadow-3`, `--sf-elevation-2--shadow`, `--sf-elevation-3--shadow`, `--sf-shadow-popup`, `--sf-shadow-popup-nested` | `--sf-shadow-overlay` |
| `--sf-ui-shadow-4`, `--sf-ui-shadow-5`, `--sf-elevation-4--shadow`, `--sf-elevation-5--shadow` | `--sf-shadow-modal` |
| `--sf-shadow--color-fill`, `--sf-shadow--color-outline` | `--sf-shadow-key-color` |
| `--sf-shadow--color-shading`, `--sf-shadow--color-shade` | `--sf-shadow-ambient-color` |
| `--sf-elevation-1--surface` | `--sf-surface-card` |
| `--sf-elevation-2--surface`, `--sf-elevation-3--surface` | `--sf-surface-popup` |
| `--sf-elevation-4--surface`, `--sf-elevation-5--surface` | `--sf-surface-popup-nested` |
| `--sf-on-elevation-1--variant` | `--sf-on-surface-card-variant` |
| `--sf-on-elevation-2--variant`, `--sf-on-elevation-3--variant` | `--sf-on-surface-popup-variant` |
| `--sf-on-elevation-4--variant`, `--sf-on-elevation-5--variant` | `--sf-on-surface-popup-nested-variant` |

以下名称将移除，且没有替代项：

- `--sf-shadow--rim`：每个阴影末尾始终禁用的层，到 2027-01-01 前保持 `0 0 0 0 transparent`。
- 彩色阴影 `shadow-{color}`、`hover:shadow-{color}`、`active:shadow-{color}`、`drop-shadow-{color}`、`hover:drop-shadow-{color}`：阴影不携带语义色（见[元素阴影颜色](/zh-hans/utilities/shadows/element-color/)）。到期前，这些类仍为元素阴影着色。
- 核心曾为类名中包含 `shadow` 或 `drop-shadow` 的任意元素应用阴影。现在只有阴影类才绘制阴影。

窗口和抽屉后的遮罩使用 `--sf-scrim-color`，取透明度刻度中的黑色 64。`--sf-scrim-opacity` 默认为 `1`，已自定义此变量的页面仍可进一步提高透明度。

## 旧变量名

下表列出核心重命名或移除的变量。旧名称有效至第三列日期，新代码使用第二列。此表根据发行版变更日志生成（`node scripts/build-token-reference.mjs`）。

| 旧名称 | 新名称 | 有效至 | 日志条目 |
| :--- | :--- | :--- | :--- |
| `--sf-text--size-1/7` | 无替代项 | 2026-12-01 | `token-text-size-below-quarter` |
| `--sf-text--size-1/6` | 无替代项 | 2026-12-01 | `token-text-size-below-quarter` |
| `--sf-text--size-1/5` | 无替代项 | 2026-12-01 | `token-text-size-below-quarter` |
| `sf-skeleton-text--size-1/7` | `sf-skeleton-text--size-1/4` | 2026-12-01 | `token-text-size-below-quarter` |
| `sf-skeleton-text--size-1/6` | `sf-skeleton-text--size-1/4` | 2026-12-01 | `token-text-size-below-quarter` |
| `sf-skeleton-text--size-1/5` | `sf-skeleton-text--size-1/4` | 2026-12-01 | `token-text-size-below-quarter` |
| `--sf-heading--font-family` | `--sf-heading--family` | 2026-12-01 | `token-heading-font-unused` |
| `--sf-heading--font-weight` | `--sf-heading--weight` | 2026-12-01 | `token-heading-font-unused` |
| `--sf-heading--font-style` | 无替代项 | 2026-12-01 | `token-heading-font-unused` |
| `--sf-button-loading-stripe` | 无替代项 | 2026-12-01 | `token-button-loading-stripe` |
| `--sf-icon-button-loading-stripe` | 无替代项 | 2026-12-01 | `token-button-loading-stripe` |
| `--sf-disable` | `--sf-surface-disabled` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-elevation-1--shadow` | `--sf-shadow-raised` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-elevation-1--surface` | `--sf-surface-card` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-elevation-3--shadow` | `--sf-shadow-overlay` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-elevation-3--surface` | `--sf-surface-popup` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-elevation-4--shadow` | `--sf-shadow-modal` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-elevation-4--surface` | `--sf-surface-popup-nested` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-error-transparent-active` | `--sf-error-state-active` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-error-transparent-hover` | `--sf-error-state-hover` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-error-transparent-overlay` | `--sf-error-container-strong` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-error-transparent-select` | `--sf-error-state-select` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-on-disable` | `--sf-on-surface-disabled` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-on-elevation-1--variant` | `--sf-on-surface-card-variant` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-on-elevation-3--variant` | `--sf-on-surface-popup-variant` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-on-elevation-4--variant` | `--sf-on-surface-popup-nested-variant` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-on-surface-container--variant` | `--sf-on-surface-container-variant` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-outline-disable` | `--sf-outline-disabled` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-outline-error` | `--sf-error-outline` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-outline-info` | `--sf-info-outline` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-outline-primary` | `--sf-primary-outline` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-outline-secondary` | `--sf-secondary-outline` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-outline-success` | `--sf-success-outline` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-outline-tertiary` | `--sf-tertiary-outline` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-outline-warning` | `--sf-warning-outline` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-primary-transparent-active` | `--sf-primary-state-active` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-primary-transparent-hover` | `--sf-primary-state-hover` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-primary-transparent-overlay` | `--sf-primary-container-strong` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-primary-transparent-select` | `--sf-primary-state-select` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-secondary-transparent-active` | `--sf-secondary-state-active` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-secondary-transparent-hover` | `--sf-secondary-state-hover` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-secondary-transparent-overlay` | `--sf-secondary-container-strong` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-secondary-transparent-select` | `--sf-secondary-state-select` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-success-transparent-active` | `--sf-success-state-active` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-success-transparent-hover` | `--sf-success-state-hover` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-success-transparent-overlay` | `--sf-success-container-strong` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-success-transparent-select` | `--sf-success-state-select` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-surface-0` | `--sf-surface-page` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-surface-1` | `--sf-surface-area` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-surface-overlay` | `--sf-surface-veil` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-surface-transparent-active` | `--sf-surface-state-active` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-surface-transparent-hover` | `--sf-surface-state-hover` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-surface-transparent-overlay` | `--sf-surface-container-strong` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-surface-transparent-select` | `--sf-surface-state-select` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-tertiary-transparent-active` | `--sf-tertiary-state-active` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-tertiary-transparent-hover` | `--sf-tertiary-state-hover` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-tertiary-transparent-overlay` | `--sf-tertiary-container-strong` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-tertiary-transparent-select` | `--sf-tertiary-state-select` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-warning-transparent-active` | `--sf-warning-state-active` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-warning-transparent-hover` | `--sf-warning-state-hover` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-warning-transparent-overlay` | `--sf-warning-container-strong` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-warning-transparent-select` | `--sf-warning-state-select` | 2027-01-01 | `token-c16-theme-role-names` |
| `--sf-alert-bar-danger-background` | `--sf-alert-bar-error-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-alert-bar-info-background` | `--sf-alert-bar-info-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-alert-bar-list-background` | `--sf-alert-bar-list-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-alert-bar-warning-background` | `--sf-alert-bar-warning-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-card-background` | `--sf-card-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-code-background` | `--sf-code-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-contents-background` | `--sf-contents-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-figure-background` | `--sf-figure-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-kbd-background` | `--sf-kbd-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-list-attention-background` | `--sf-list-attention-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-pager-card-background` | `--sf-pager-card-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-procedure-marker-background` | `--sf-procedure-marker-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-progress-run-background` | `--sf-progress-run-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-progress-run-output-background` | `--sf-progress-run-output-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-search-background` | `--sf-search-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-site-header-background` | `--sf-site-header-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-tile-metric-background` | `--sf-tile-metric-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-tile-metric-hover-background` | `--sf-tile-metric-hover-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-wizard-background` | `--sf-wizard-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-workspace-drawer-background` | `--sf-workspace-drawer-background-color` | 2027-01-01 | `token-component-background-color-names` |
| `--sf-shadow-card` | `--sf-shadow-raised` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-shadow-popup` | `--sf-shadow-overlay` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-shadow-popup-nested` | `--sf-shadow-overlay` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-elevation-2--shadow` | `--sf-shadow-overlay` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-elevation-5--shadow` | `--sf-shadow-modal` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-elevation-2--surface` | `--sf-surface-popup` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-elevation-5--surface` | `--sf-surface-popup-nested` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-on-elevation-2--variant` | `--sf-on-surface-popup-variant` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-on-elevation-5--variant` | `--sf-on-surface-popup-nested-variant` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-ui-shadow-1` | `--sf-shadow-raised` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-ui-shadow-2` | `--sf-shadow-overlay` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-ui-shadow-3` | `--sf-shadow-overlay` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-ui-shadow-4` | `--sf-shadow-modal` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-ui-shadow-5` | `--sf-shadow-modal` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-ui-shadow-top` | `--sf-shadow-flat` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-shadow--color-fill` | `--sf-shadow-key-color` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-shadow--color-outline` | `--sf-shadow-key-color` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-shadow--color-shading` | `--sf-shadow-ambient-color` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-shadow--color-shade` | `--sf-shadow-ambient-color` | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-shadow--rim` | 无替代项 | 2027-01-01 | `token-c20-shadow-places` |
| `--sf-tone-rose-50--alfa-12` | `--sf-pink-50--alfa-12` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-rose-50--alfa-16` | `--sf-pink-50--alfa-16` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-rose-50--alfa-20` | `--sf-pink-50--alfa-20` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-rose-50--alfa-24` | `--sf-pink-50--alfa-24` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-rose-50--alfa-28` | `--sf-pink-50--alfa-28` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-rose-50--alfa-32` | `--sf-pink-50--alfa-32` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-rose-30` | `--sf-pink-30` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-rose-50` | `--sf-pink-50` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-rose-60` | `--sf-pink-60` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-rose-85` | `--sf-pink-85` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-amber-50--alfa-12` | `--sf-amber-50--alfa-12` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-amber-50--alfa-16` | `--sf-amber-50--alfa-16` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-amber-50--alfa-20` | `--sf-amber-50--alfa-20` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-amber-50--alfa-24` | `--sf-amber-50--alfa-24` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-amber-50--alfa-28` | `--sf-amber-50--alfa-28` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-amber-50--alfa-32` | `--sf-amber-50--alfa-32` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-amber-30` | `--sf-amber-30` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-amber-60` | `--sf-amber-60` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-amber-85` | `--sf-amber-85` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-lime-50--alfa-12` | `--sf-lime-50--alfa-12` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-lime-50--alfa-16` | `--sf-lime-50--alfa-16` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-lime-50--alfa-20` | `--sf-lime-50--alfa-20` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-lime-50--alfa-24` | `--sf-lime-50--alfa-24` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-lime-50--alfa-28` | `--sf-lime-50--alfa-28` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-lime-50--alfa-32` | `--sf-lime-50--alfa-32` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-lime-30` | `--sf-lime-30` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-lime-50` | `--sf-lime-50` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-lime-60` | `--sf-lime-60` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-lime-85` | `--sf-lime-85` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-green-50--alfa-12` | `--sf-green-50--alfa-12` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-green-50--alfa-16` | `--sf-green-50--alfa-16` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-green-50--alfa-20` | `--sf-green-50--alfa-20` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-green-50--alfa-24` | `--sf-green-50--alfa-24` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-green-50--alfa-28` | `--sf-green-50--alfa-28` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-green-50--alfa-32` | `--sf-green-50--alfa-32` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-green-30` | `--sf-green-30` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-green-85` | `--sf-green-85` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-teal-50--alfa-12` | `--sf-teal-50--alfa-12` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-teal-50--alfa-16` | `--sf-teal-50--alfa-16` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-teal-50--alfa-20` | `--sf-teal-50--alfa-20` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-teal-50--alfa-24` | `--sf-teal-50--alfa-24` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-teal-50--alfa-28` | `--sf-teal-50--alfa-28` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-teal-50--alfa-32` | `--sf-teal-50--alfa-32` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-teal-30` | `--sf-teal-30` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-teal-50` | `--sf-teal-50` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-teal-60` | `--sf-teal-60` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-teal-85` | `--sf-teal-85` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-sky-50--alfa-12` | `--sf-sky-50--alfa-12` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-sky-50--alfa-16` | `--sf-sky-50--alfa-16` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-sky-50--alfa-20` | `--sf-sky-50--alfa-20` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-sky-50--alfa-24` | `--sf-sky-50--alfa-24` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-sky-50--alfa-28` | `--sf-sky-50--alfa-28` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-sky-50--alfa-32` | `--sf-sky-50--alfa-32` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-sky-30` | `--sf-sky-30` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-sky-85` | `--sf-sky-85` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-indigo-50--alfa-20` | `--sf-indigo-50--alfa-20` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-indigo-50--alfa-32` | `--sf-indigo-50--alfa-32` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-indigo-30` | `--sf-indigo-30` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-indigo-85` | `--sf-indigo-85` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-violet-50--alfa-12` | `--sf-purple-50--alfa-12` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-violet-50--alfa-16` | `--sf-purple-50--alfa-16` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-violet-50--alfa-20` | `--sf-purple-50--alfa-20` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-violet-50--alfa-24` | `--sf-purple-50--alfa-24` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-violet-50--alfa-28` | `--sf-purple-50--alfa-28` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-violet-50--alfa-32` | `--sf-purple-50--alfa-32` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-violet-30` | `--sf-purple-30` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-violet-85` | `--sf-purple-85` | 2027-01-01 | `token-c17-tone-primitives-to-hues` |
| `--sf-tone-rose-container` | `--sf-hue-container` | 2027-01-01 | `token-c17-tone-roles-to-hue-roles` |
| `--sf-on-tone-rose-container` | `--sf-on-hue-container` | 2027-01-01 | `token-c17-tone-roles-to-hue-roles` |
| `--sf-tone-amber-container` | `--sf-hue-container` | 2027-01-01 | `token-c17-tone-roles-to-hue-roles` |
| `--sf-on-tone-amber-container` | `--sf-on-hue-container` | 2027-01-01 | `token-c17-tone-roles-to-hue-roles` |
| `--sf-tone-lime-container` | `--sf-hue-container` | 2027-01-01 | `token-c17-tone-roles-to-hue-roles` |
| `--sf-on-tone-lime-container` | `--sf-on-hue-container` | 2027-01-01 | `token-c17-tone-roles-to-hue-roles` |
| `--sf-tone-green-container` | `--sf-hue-container` | 2027-01-01 | `token-c17-tone-roles-to-hue-roles` |
| `--sf-on-tone-green-container` | `--sf-on-hue-container` | 2027-01-01 | `token-c17-tone-roles-to-hue-roles` |
| `--sf-tone-teal-container` | `--sf-hue-container` | 2027-01-01 | `token-c17-tone-roles-to-hue-roles` |
| `--sf-on-tone-teal-container` | `--sf-on-hue-container` | 2027-01-01 | `token-c17-tone-roles-to-hue-roles` |
| `--sf-tone-sky-container` | `--sf-hue-container` | 2027-01-01 | `token-c17-tone-roles-to-hue-roles` |
| `--sf-on-tone-sky-container` | `--sf-on-hue-container` | 2027-01-01 | `token-c17-tone-roles-to-hue-roles` |
| `--sf-tone-indigo-container` | `--sf-hue-container` | 2027-01-01 | `token-c17-tone-roles-to-hue-roles` |
| `--sf-on-tone-indigo-container` | `--sf-on-hue-container` | 2027-01-01 | `token-c17-tone-roles-to-hue-roles` |
| `--sf-tone-violet-container` | `--sf-hue-container` | 2027-01-01 | `token-c17-tone-roles-to-hue-roles` |
| `--sf-on-tone-violet-container` | `--sf-on-hue-container` | 2027-01-01 | `token-c17-tone-roles-to-hue-roles` |
| `--sf-on-surface-muted` | `--sf-on-surface-disabled` | 2027-01-01 | `token-c43-muted-is-disabled` |
| `--sf-download-file-background-color` | `--sf-file-download-background-color` | 2027-01-01 | `token-file-download-variable-names` |
| `--sf-download-file-border-color` | `--sf-file-download-border-color` | 2027-01-01 | `token-file-download-variable-names` |
| `--sf-download-file-radius` | `--sf-file-download-radius` | 2027-01-01 | `token-file-download-variable-names` |
| `--sf-download-file-padding` | `--sf-file-download-padding` | 2027-01-01 | `token-file-download-variable-names` |
| `--sf-download-file-gap` | `--sf-file-download-gap` | 2027-01-01 | `token-file-download-variable-names` |
| `--sf-download-file-icon-size` | `--sf-file-download-icon-size` | 2027-01-01 | `token-file-download-variable-names` |
| `--sf-download-file-icon-color` | `--sf-file-download-icon-color` | 2027-01-01 | `token-file-download-variable-names` |
| `--sf-spinner-track-color` | `--sf-spinner-track-color` | 2027-01-01 | `token-spinner-track-carries-alpha` |
| `--sf-change-confirm-radius` | `--sf-confirm-change-radius` | 2027-01-01 | `token-confirm-change-variable-names` |
| `--sf-change-confirm-inset` | `--sf-confirm-change-inset` | 2027-01-01 | `token-confirm-change-variable-names` |
| `--sf-change-confirm-gap` | `--sf-confirm-change-gap` | 2027-01-01 | `token-confirm-change-variable-names` |
| `--sf-change-confirm-before-background-color` | `--sf-confirm-change-before-background-color` | 2027-01-01 | `token-confirm-change-variable-names` |
| `--sf-change-confirm-after-background-color` | `--sf-confirm-change-after-background-color` | 2027-01-01 | `token-confirm-change-variable-names` |
| `--sf-change-confirm-after-color` | `--sf-confirm-change-after-color` | 2027-01-01 | `token-confirm-change-variable-names` |
| `--sf-font-weight-light` | `--sf-weight--light` | 2027-01-01 | `token-c178-one-family-names` |
| `--sf-font-weight-regular` | `--sf-weight--regular` | 2027-01-01 | `token-c178-one-family-names` |
| `--sf-font-weight-medium` | `--sf-weight--medium` | 2027-01-01 | `token-c178-one-family-names` |
| `--sf-font-weight-bold` | `--sf-weight--bold` | 2027-01-01 | `token-c178-one-family-names` |
| `--sf-text--font-weight-1` | `--sf-weight--thin` | 2027-01-01 | `token-c178-one-family-names` |
| `--sf-text--font-weight-2` | `--sf-weight--extra-light` | 2027-01-01 | `token-c178-one-family-names` |
| `--sf-text--font-weight-3` | `--sf-weight--light` | 2027-01-01 | `token-c178-one-family-names` |
| `--sf-text--font-weight-4` | `--sf-weight--regular` | 2027-01-01 | `token-c178-one-family-names` |
| `--sf-text--font-weight-5` | `--sf-weight--medium` | 2027-01-01 | `token-c178-one-family-names` |
| `--sf-text--font-weight-6` | `--sf-weight--semi-bold` | 2027-01-01 | `token-c178-one-family-names` |
| `--sf-text--font-weight-7` | `--sf-weight--bold` | 2027-01-01 | `token-c178-one-family-names` |
| `--sf-text--font-weight-8` | `--sf-weight--extra-bold` | 2027-01-01 | `token-c178-one-family-names` |
| `--sf-text--font-weight-9` | `--sf-weight--black` | 2027-01-01 | `token-c178-one-family-names` |
| `--sf-focus-outline-width` | `--sf-focus--width` | 2027-01-01 | `token-c178-one-family-names` |
| `--sf-ui-blur-small` | `blur(var(--sf-blur-small))` | 2027-01-01 | `token-c178-blur-filter-values` |
| `--sf-ui-blur-medium` | `blur(var(--sf-blur-medium))` | 2027-01-01 | `token-c178-blur-filter-values` |
| `--sf-ui-blur-large` | `blur(var(--sf-blur-large))` | 2027-01-01 | `token-c178-blur-filter-values` |
| `--sf-ui-blur-surface-overlay` | `blur(var(--sf-surface-overlay--blur))` | 2027-01-01 | `token-c178-blur-filter-values` |
| `--sf-ring--alfa` | `--sf-ring--alpha` | 2027-01-01 | `token-ring-alpha-spelling` |
| `--sf-avatar-offline-background-color` | 无替代项 | 2027-01-01 | `token-avatar-offline-variables-retired` |
| `--sf-avatar-offline-overlay` | 无替代项 | 2027-01-01 | `token-avatar-offline-variables-retired` |
| `--sf-text--measure` | `--sf-measure-80` | 2027-01-01 | `token-c396-text-measure` |
| `--sf-text--measure-wide` | `--sf-measure-96` | 2027-01-01 | `token-c396-text-measure` |
| `--sf-text--measure-narrow` | `--sf-measure-52` | 2027-01-01 | `token-c396-text-measure` |
| `--sf-progress-ring--value` | `--sf-progress-ring-value` | 2027-01-01 | `token-progress-ring-value-public` |
| `the brand to navigation space is the row's --sf-site-header-gap` | `--sf-site-header-brand-gap (default: the row's gap)` | 2027-01-01 | `token-header-site-brand-gap` |
| `the text only by size` | `--sf-progress-scale-font-size, --sf-progress-scale-line-height` | 2027-01-01 | `token-progress-scale-text` |

## 旧类名

以下类将被移除。到 2027-01-01 之前，旧类保留原有外观；每个页面首次使用某旧名称时，Loader 会将其记入 `SF.deprecations`。每行列出旧名称，箭头后为新标记的写法，括号中为相应决定。“无替代项”表示此任务已不由实用类负责，可在原实用类页面查找解决方法。`md:`、`hover:` 等条件下的替换方式相同。实用类和组件文档不再介绍旧名。本清单由发行版的旧类映射生成（`node scripts/build-retired-class-reference.mjs`）。

```text
table-sm                            →  data-sf-density="compact"  (C185 (2))
table-small                         →  data-sf-density="compact"  (C185 (2))
wrap-none                           →  text-nowrap  (C186 (8))
text-break-word                     →  text-break  (C186 (8))
text-break-all                      →  text-break  (C186 (8))
t-ellipsis                          →  truncate  (C186 (8))
t-clip                              →  truncate  (C186 (8))
max-w-prose                         →  measure  (C212 (3))
regular                             →  weight-regular  (C212 (3))
weight-4                            →  weight-regular  (C212 (3))
weight-5                            →  weight-medium  (C212 (3))
bold                                →  weight-bold  (C212 (3))
weight-7                            →  weight-bold  (C212 (3))
weight-1                            →  weight-regular  (C212 (3))
weight-2                            →  weight-regular  (C212 (3))
weight-3                            →  weight-regular  (C212 (3))
lighter                             →  weight-regular  (C212 (3))
weight-6                            →  weight-medium  (C212 (3))
weight-8                            →  weight-bold  (C212 (3))
weight-9                            →  weight-bold  (C212 (3))
bolder                              →  weight-bold  (C212 (3))
line-tight                          →  line-N  (C212 (3))
line-snug                           →  line-N  (C212 (3))
line-normal                         →  line-N  (C212 (3))
line-relaxed                        →  line-N  (C212 (3))
line-loose                          →  line-N  (C212 (3))
line-none                           →  line-N  (C212 (3))
该模块的所有类 margin-ext        →  无替代项  (C187 (2))
该模块的所有类 padding-ext       →  无替代项  (C187 (2))
该模块的所有类 scroll-margin-ext  →  无替代项  (C187 (2))
该模块的所有类 scroll-padding-ext  →  无替代项  (C187 (2))
该模块的所有类 background-size-ext  →  无替代项  (C187 (2))
该模块的所有类 transform-translate-ext  →  无替代项  (C187 (2))
w-1/1                               →  w-full  (C212 (4))
w-10/12                             →  w-5/6  (C212 (4))
w-2/12                              →  w-1/6  (C212 (4))
w-2/4                               →  w-1/2  (C212 (4))
w-2/6                               →  w-1/3  (C212 (4))
w-3/12                              →  w-1/4  (C212 (4))
w-3/6                               →  w-1/2  (C212 (4))
w-4/12                              →  w-1/3  (C212 (4))
w-4/6                               →  w-2/3  (C212 (4))
w-6/12                              →  w-1/2  (C212 (4))
w-8/12                              →  w-2/3  (C212 (4))
w-9/12                              →  w-3/4  (C212 (4))
basis-1/1                           →  basis-full  (C212 (4))
basis-10/12                         →  basis-5/6  (C212 (4))
basis-2/12                          →  basis-1/6  (C212 (4))
basis-2/4                           →  basis-1/2  (C212 (4))
basis-2/6                           →  basis-1/3  (C212 (4))
basis-3/12                          →  basis-1/4  (C212 (4))
basis-3/6                           →  basis-1/2  (C212 (4))
basis-4/12                          →  basis-1/3  (C212 (4))
basis-4/6                           →  basis-2/3  (C212 (4))
basis-6/12                          →  basis-1/2  (C212 (4))
basis-8/12                          →  basis-2/3  (C212 (4))
basis-9/12                          →  basis-3/4  (C212 (4))
h-2/4                               →  h-1/2  (C212 (4))
h-2/6                               →  h-1/3  (C212 (4))
h-3/6                               →  h-1/2  (C212 (4))
h-4/6                               →  h-2/3  (C212 (4))
h-screen-2/4                        →  h-screen-1/2  (C212 (4))
top-10/12                           →  top-5/6  (C212 (4))
top-2/12                            →  top-1/6  (C212 (4))
top-2/4                             →  top-1/2  (C212 (4))
top-2/6                             →  top-1/3  (C212 (4))
top-3/12                            →  top-1/4  (C212 (4))
top-3/6                             →  top-1/2  (C212 (4))
top-4/12                            →  top-1/3  (C212 (4))
top-4/6                             →  top-2/3  (C212 (4))
top-6/12                            →  top-1/2  (C212 (4))
top-8/12                            →  top-2/3  (C212 (4))
top-9/12                            →  top-3/4  (C212 (4))
bottom-10/12                        →  bottom-5/6  (C212 (4))
bottom-2/12                         →  bottom-1/6  (C212 (4))
bottom-2/4                          →  bottom-1/2  (C212 (4))
bottom-2/6                          →  bottom-1/3  (C212 (4))
bottom-3/12                         →  bottom-1/4  (C212 (4))
bottom-3/6                          →  bottom-1/2  (C212 (4))
bottom-4/12                         →  bottom-1/3  (C212 (4))
bottom-4/6                          →  bottom-2/3  (C212 (4))
bottom-6/12                         →  bottom-1/2  (C212 (4))
bottom-8/12                         →  bottom-2/3  (C212 (4))
bottom-9/12                         →  bottom-3/4  (C212 (4))
inline-start-10/12                  →  inline-start-5/6  (C212 (4))
inline-start-2/12                   →  inline-start-1/6  (C212 (4))
inline-start-2/4                    →  inline-start-1/2  (C212 (4))
inline-start-2/6                    →  inline-start-1/3  (C212 (4))
inline-start-3/12                   →  inline-start-1/4  (C212 (4))
inline-start-3/6                    →  inline-start-1/2  (C212 (4))
inline-start-4/12                   →  inline-start-1/3  (C212 (4))
inline-start-4/6                    →  inline-start-2/3  (C212 (4))
inline-start-6/12                   →  inline-start-1/2  (C212 (4))
inline-start-8/12                   →  inline-start-2/3  (C212 (4))
inline-start-9/12                   →  inline-start-3/4  (C212 (4))
inline-end-10/12                    →  inline-end-5/6  (C212 (4))
inline-end-2/12                     →  inline-end-1/6  (C212 (4))
inline-end-2/4                      →  inline-end-1/2  (C212 (4))
inline-end-2/6                      →  inline-end-1/3  (C212 (4))
inline-end-3/12                     →  inline-end-1/4  (C212 (4))
inline-end-3/6                      →  inline-end-1/2  (C212 (4))
inline-end-4/12                     →  inline-end-1/3  (C212 (4))
inline-end-4/6                      →  inline-end-2/3  (C212 (4))
inline-end-6/12                     →  inline-end-1/2  (C212 (4))
inline-end-8/12                     →  inline-end-2/3  (C212 (4))
inline-end-9/12                     →  inline-end-3/4  (C212 (4))
g-0                                 →  gap-0  (C212 (4))
g-1                                 →  gap-1  (C212 (4))
g-1/2                               →  gap-1/2  (C212 (4))
g-1/3                               →  gap-1/3  (C212 (4))
g-1/4                               →  gap-1/4  (C212 (4))
g-2                                 →  gap-2  (C212 (4))
g-3                                 →  gap-3  (C212 (4))
g-4                                 →  gap-4  (C212 (4))
g-5                                 →  gap-5  (C212 (4))
g-6                                 →  gap-6  (C212 (4))
g-7                                 →  gap-7  (C212 (4))
g-8                                 →  gap-8  (C212 (4))
g-x-0                               →  gap-x-0  (C212 (4))
g-x-1                               →  gap-x-1  (C212 (4))
g-x-1/2                             →  gap-x-1/2  (C212 (4))
g-x-1/3                             →  gap-x-1/3  (C212 (4))
g-x-1/4                             →  gap-x-1/4  (C212 (4))
g-x-2                               →  gap-x-2  (C212 (4))
g-x-3                               →  gap-x-3  (C212 (4))
g-x-4                               →  gap-x-4  (C212 (4))
g-x-5                               →  gap-x-5  (C212 (4))
g-x-6                               →  gap-x-6  (C212 (4))
g-x-7                               →  gap-x-7  (C212 (4))
g-x-8                               →  gap-x-8  (C212 (4))
g-y-0                               →  gap-y-0  (C212 (4))
g-y-1                               →  gap-y-1  (C212 (4))
g-y-1/2                             →  gap-y-1/2  (C212 (4))
g-y-1/3                             →  gap-y-1/3  (C212 (4))
g-y-1/4                             →  gap-y-1/4  (C212 (4))
g-y-2                               →  gap-y-2  (C212 (4))
g-y-3                               →  gap-y-3  (C212 (4))
g-y-4                               →  gap-y-4  (C212 (4))
g-y-5                               →  gap-y-5  (C212 (4))
g-y-6                               →  gap-y-6  (C212 (4))
g-y-7                               →  gap-y-7  (C212 (4))
g-y-8                               →  gap-y-8  (C212 (4))
w-20                                →  w-1/5  (C212 (4))
w-25                                →  w-1/4  (C212 (4))
w-40                                →  w-2/5  (C212 (4))
w-50                                →  w-1/2  (C212 (4))
w-60                                →  w-3/5  (C212 (4))
w-75                                →  w-3/4  (C212 (4))
w-80                                →  w-4/5  (C212 (4))
basis-20                            →  basis-1/5  (C212 (4))
basis-25                            →  basis-1/4  (C212 (4))
basis-40                            →  basis-2/5  (C212 (4))
basis-50                            →  basis-1/2  (C212 (4))
basis-60                            →  basis-3/5  (C212 (4))
basis-75                            →  basis-3/4  (C212 (4))
basis-80                            →  basis-4/5  (C212 (4))
basis-100                           →  basis-full  (C212 (4))
h-content-min                       →  h-min  (C212 (4))
h-content-max                       →  h-max  (C212 (4))
col-gap-* (整个系列)               →  gap-x-… (同一等级)  (C212 (4))
row-gap-* (整个系列)               →  gap-y-… (同一等级)  (C212 (4))
w-1                                 →  w-1/12  (C212 (4))
w-2                                 →  w-1/12  (C212 (4))
w-3                                 →  w-1/12  (C212 (4))
w-4                                 →  w-1/12  (C212 (4))
w-5                                 →  w-1/12  (C212 (4))
w-6                                 →  w-1/12  (C212 (4))
w-7                                 →  w-1/12  (C212 (4))
w-8                                 →  w-1/12  (C212 (4))
w-9                                 →  w-1/12  (C212 (4))
w-10                                →  w-1/12  (C212 (4))
w-11                                →  w-1/12  (C212 (4))
w-12                                →  w-1/12  (C212 (4))
w-13                                →  w-1/6  (C212 (4))
w-14                                →  w-1/6  (C212 (4))
w-15                                →  w-1/6  (C212 (4))
w-16                                →  w-1/6  (C212 (4))
w-17                                →  w-1/6  (C212 (4))
w-18                                →  w-1/6  (C212 (4))
w-19                                →  w-1/5  (C212 (4))
w-21                                →  w-1/5  (C212 (4))
w-22                                →  w-1/5  (C212 (4))
w-23                                →  w-1/4  (C212 (4))
w-24                                →  w-1/4  (C212 (4))
w-26                                →  w-1/4  (C212 (4))
w-27                                →  w-1/4  (C212 (4))
w-28                                →  w-1/4  (C212 (4))
w-29                                →  w-1/4  (C212 (4))
w-30                                →  w-1/3  (C212 (4))
w-31                                →  w-1/3  (C212 (4))
w-32                                →  w-1/3  (C212 (4))
w-33                                →  w-1/3  (C212 (4))
w-34                                →  w-1/3  (C212 (4))
w-35                                →  w-1/3  (C212 (4))
w-36                                →  w-1/3  (C212 (4))
w-37                                →  w-2/5  (C212 (4))
w-38                                →  w-2/5  (C212 (4))
w-39                                →  w-2/5  (C212 (4))
w-41                                →  w-5/12  (C212 (4))
w-42                                →  w-5/12  (C212 (4))
w-43                                →  w-5/12  (C212 (4))
w-44                                →  w-5/12  (C212 (4))
w-45                                →  w-5/12  (C212 (4))
w-46                                →  w-1/2  (C212 (4))
w-47                                →  w-1/2  (C212 (4))
w-48                                →  w-1/2  (C212 (4))
w-49                                →  w-1/2  (C212 (4))
w-51                                →  w-1/2  (C212 (4))
w-52                                →  w-1/2  (C212 (4))
w-53                                →  w-1/2  (C212 (4))
w-54                                →  w-1/2  (C212 (4))
w-55                                →  w-7/12  (C212 (4))
w-56                                →  w-7/12  (C212 (4))
w-57                                →  w-7/12  (C212 (4))
w-58                                →  w-7/12  (C212 (4))
w-59                                →  w-7/12  (C212 (4))
w-61                                →  w-3/5  (C212 (4))
w-62                                →  w-3/5  (C212 (4))
w-63                                →  w-3/5  (C212 (4))
w-64                                →  w-2/3  (C212 (4))
w-65                                →  w-2/3  (C212 (4))
w-66                                →  w-2/3  (C212 (4))
w-67                                →  w-2/3  (C212 (4))
w-68                                →  w-2/3  (C212 (4))
w-69                                →  w-2/3  (C212 (4))
w-70                                →  w-2/3  (C212 (4))
w-71                                →  w-3/4  (C212 (4))
w-72                                →  w-3/4  (C212 (4))
w-73                                →  w-3/4  (C212 (4))
w-74                                →  w-3/4  (C212 (4))
w-76                                →  w-3/4  (C212 (4))
w-77                                →  w-3/4  (C212 (4))
w-78                                →  w-4/5  (C212 (4))
w-79                                →  w-4/5  (C212 (4))
w-81                                →  w-4/5  (C212 (4))
w-82                                →  w-5/6  (C212 (4))
w-83                                →  w-5/6  (C212 (4))
w-84                                →  w-5/6  (C212 (4))
w-85                                →  w-5/6  (C212 (4))
w-86                                →  w-5/6  (C212 (4))
w-87                                →  w-5/6  (C212 (4))
w-88                                →  w-11/12  (C212 (4))
w-89                                →  w-11/12  (C212 (4))
w-90                                →  w-11/12  (C212 (4))
w-91                                →  w-11/12  (C212 (4))
w-92                                →  w-11/12  (C212 (4))
w-93                                →  w-11/12  (C212 (4))
w-94                                →  w-11/12  (C212 (4))
w-95                                →  w-11/12  (C212 (4))
w-96                                →  w-full  (C212 (4))
w-97                                →  w-full  (C212 (4))
w-98                                →  w-full  (C212 (4))
w-99                                →  w-full  (C212 (4))
space-x-reverse                     →  无替代项  (C212 (4))
space-y-reverse                     →  无替代项  (C212 (4))
basis-1                             →  basis-1/12  (C212 (4))
basis-2                             →  basis-1/12  (C212 (4))
basis-3                             →  basis-1/12  (C212 (4))
basis-4                             →  basis-1/12  (C212 (4))
basis-5                             →  basis-1/12  (C212 (4))
basis-6                             →  basis-1/12  (C212 (4))
basis-7                             →  basis-1/12  (C212 (4))
basis-8                             →  basis-1/12  (C212 (4))
basis-9                             →  basis-1/12  (C212 (4))
basis-10                            →  basis-1/12  (C212 (4))
basis-11                            →  basis-1/12  (C212 (4))
basis-12                            →  basis-1/12  (C212 (4))
basis-13                            →  basis-1/6  (C212 (4))
basis-14                            →  basis-1/6  (C212 (4))
basis-15                            →  basis-1/6  (C212 (4))
basis-16                            →  basis-1/6  (C212 (4))
basis-17                            →  basis-1/6  (C212 (4))
basis-18                            →  basis-1/6  (C212 (4))
basis-19                            →  basis-1/5  (C212 (4))
basis-21                            →  basis-1/5  (C212 (4))
basis-22                            →  basis-1/5  (C212 (4))
basis-23                            →  basis-1/4  (C212 (4))
basis-24                            →  basis-1/4  (C212 (4))
basis-26                            →  basis-1/4  (C212 (4))
basis-27                            →  basis-1/4  (C212 (4))
basis-28                            →  basis-1/4  (C212 (4))
basis-29                            →  basis-1/4  (C212 (4))
basis-30                            →  basis-1/3  (C212 (4))
basis-31                            →  basis-1/3  (C212 (4))
basis-32                            →  basis-1/3  (C212 (4))
basis-33                            →  basis-1/3  (C212 (4))
basis-34                            →  basis-1/3  (C212 (4))
basis-35                            →  basis-1/3  (C212 (4))
basis-36                            →  basis-1/3  (C212 (4))
basis-37                            →  basis-2/5  (C212 (4))
basis-38                            →  basis-2/5  (C212 (4))
basis-39                            →  basis-2/5  (C212 (4))
basis-41                            →  basis-5/12  (C212 (4))
basis-42                            →  basis-5/12  (C212 (4))
basis-43                            →  basis-5/12  (C212 (4))
basis-44                            →  basis-5/12  (C212 (4))
basis-45                            →  basis-5/12  (C212 (4))
basis-46                            →  basis-1/2  (C212 (4))
basis-47                            →  basis-1/2  (C212 (4))
basis-48                            →  basis-1/2  (C212 (4))
basis-49                            →  basis-1/2  (C212 (4))
basis-51                            →  basis-1/2  (C212 (4))
basis-52                            →  basis-1/2  (C212 (4))
basis-53                            →  basis-1/2  (C212 (4))
basis-54                            →  basis-1/2  (C212 (4))
basis-55                            →  basis-7/12  (C212 (4))
basis-56                            →  basis-7/12  (C212 (4))
basis-57                            →  basis-7/12  (C212 (4))
basis-58                            →  basis-7/12  (C212 (4))
basis-59                            →  basis-7/12  (C212 (4))
basis-61                            →  basis-3/5  (C212 (4))
basis-62                            →  basis-3/5  (C212 (4))
basis-63                            →  basis-3/5  (C212 (4))
basis-64                            →  basis-2/3  (C212 (4))
basis-65                            →  basis-2/3  (C212 (4))
basis-66                            →  basis-2/3  (C212 (4))
basis-67                            →  basis-2/3  (C212 (4))
basis-68                            →  basis-2/3  (C212 (4))
basis-69                            →  basis-2/3  (C212 (4))
basis-70                            →  basis-2/3  (C212 (4))
basis-71                            →  basis-3/4  (C212 (4))
basis-72                            →  basis-3/4  (C212 (4))
basis-73                            →  basis-3/4  (C212 (4))
basis-74                            →  basis-3/4  (C212 (4))
basis-76                            →  basis-3/4  (C212 (4))
basis-77                            →  basis-3/4  (C212 (4))
basis-78                            →  basis-4/5  (C212 (4))
basis-79                            →  basis-4/5  (C212 (4))
basis-81                            →  basis-4/5  (C212 (4))
basis-82                            →  basis-5/6  (C212 (4))
basis-83                            →  basis-5/6  (C212 (4))
basis-84                            →  basis-5/6  (C212 (4))
basis-85                            →  basis-5/6  (C212 (4))
basis-86                            →  basis-5/6  (C212 (4))
basis-87                            →  basis-5/6  (C212 (4))
basis-88                            →  basis-11/12  (C212 (4))
basis-89                            →  basis-11/12  (C212 (4))
basis-90                            →  basis-11/12  (C212 (4))
basis-91                            →  basis-11/12  (C212 (4))
basis-92                            →  basis-11/12  (C212 (4))
basis-93                            →  basis-11/12  (C212 (4))
basis-94                            →  basis-11/12  (C212 (4))
basis-95                            →  basis-11/12  (C212 (4))
basis-96                            →  basis-full  (C212 (4))
basis-97                            →  basis-full  (C212 (4))
basis-98                            →  basis-full  (C212 (4))
basis-99                            →  basis-full  (C212 (4))
space-x-* (整个系列)               →  gap-x-… (同一等级)  (C212 (4))
space-y-* (整个系列)               →  gap-y-… (同一等级)  (C212 (4))
m-, p-, scroll-m-, scroll-p- <a0-i9> (整个系列)  →  …-… (同一等级)  (C212 (4))
-scroll-m-, -scroll-p- <a0-i9> (整个系列)  →  无替代项  (C212 (4))
ring-3                              →  ring-2  (C187 (3))
ring-4                              →  ring-2  (C187 (3))
该模块的所有类 ring-opacity      →  无替代项  (C187 (3))
divider-* (整个系列)               →  divide-… (同一等级)  (C187 (4))
该模块的所有类 divider-opacity   →  divide-outline-variant  (C187 (4))
bg-disable                          →  bg-surface-disabled  (C212 (5))
bg-error-transparent-overlay        →  bg-error-container-strong  (C212 (5))
bg-error-transparent-select         →  bg-error-state-select  (C212 (5))
bg-primary-transparent-overlay      →  bg-primary-container-strong  (C212 (5))
bg-primary-transparent-select       →  bg-primary-state-select  (C212 (5))
bg-secondary-transparent-overlay    →  bg-secondary-container-strong  (C212 (5))
bg-secondary-transparent-select     →  bg-secondary-state-select  (C212 (5))
bg-success-transparent-overlay      →  bg-success-container-strong  (C212 (5))
bg-success-transparent-select       →  bg-success-state-select  (C212 (5))
bg-surface-0                        →  bg-surface-page  (C212 (5))
bg-surface-1                        →  bg-surface-area  (C212 (5))
bg-surface-transparent-overlay      →  bg-surface-container-strong  (C212 (5))
bg-surface-transparent-select       →  bg-surface-state-select  (C212 (5))
bg-tertiary-transparent-overlay     →  bg-tertiary-container-strong  (C212 (5))
bg-tertiary-transparent-select      →  bg-tertiary-state-select  (C212 (5))
bg-warning-transparent-overlay      →  bg-warning-container-strong  (C212 (5))
bg-warning-transparent-select       →  bg-warning-state-select  (C212 (5))
border-error-transparent-overlay    →  border-error-container-strong  (C212 (5))
border-primary-transparent-overlay  →  border-primary-container-strong  (C212 (5))
border-secondary-transparent-overlay  →  border-secondary-container-strong  (C212 (5))
border-success-transparent-overlay  →  border-success-container-strong  (C212 (5))
border-surface-0                    →  border-surface-page  (C212 (5))
border-surface-1                    →  border-surface-area  (C212 (5))
border-surface-overlay              →  border-surface-veil  (C212 (5))
border-surface-transparent-overlay  →  border-surface-container-strong  (C212 (5))
border-tertiary-transparent-overlay  →  border-tertiary-container-strong  (C212 (5))
border-warning-transparent-overlay  →  border-warning-container-strong  (C212 (5))
color-on-disable                    →  color-on-surface-disabled  (C212 (5))
drop-shadow-error-transparent-overlay  →  drop-shadow-error-container-strong  (C212 (5))
drop-shadow-error-transparent-select  →  drop-shadow-error-state-select  (C212 (5))
drop-shadow-primary-transparent-overlay  →  drop-shadow-primary-container-strong  (C212 (5))
drop-shadow-primary-transparent-select  →  drop-shadow-primary-state-select  (C212 (5))
drop-shadow-secondary-transparent-overlay  →  drop-shadow-secondary-container-strong  (C212 (5))
drop-shadow-secondary-transparent-select  →  drop-shadow-secondary-state-select  (C212 (5))
drop-shadow-success-transparent-overlay  →  drop-shadow-success-container-strong  (C212 (5))
drop-shadow-success-transparent-select  →  drop-shadow-success-state-select  (C212 (5))
drop-shadow-surface-0               →  drop-shadow-surface-page  (C212 (5))
drop-shadow-surface-1               →  drop-shadow-surface-area  (C212 (5))
drop-shadow-tertiary-transparent-overlay  →  drop-shadow-tertiary-container-strong  (C212 (5))
drop-shadow-tertiary-transparent-select  →  drop-shadow-tertiary-state-select  (C212 (5))
drop-shadow-warning-transparent-overlay  →  drop-shadow-warning-container-strong  (C212 (5))
drop-shadow-warning-transparent-select  →  drop-shadow-warning-state-select  (C212 (5))
fill-disable                        →  fill-surface-disabled  (C212 (5))
fill-error-transparent-overlay      →  fill-error-container-strong  (C212 (5))
fill-error-transparent-select       →  fill-error-state-select  (C212 (5))
fill-primary-transparent-overlay    →  fill-primary-container-strong  (C212 (5))
fill-primary-transparent-select     →  fill-primary-state-select  (C212 (5))
fill-secondary-transparent-overlay  →  fill-secondary-container-strong  (C212 (5))
fill-secondary-transparent-select   →  fill-secondary-state-select  (C212 (5))
fill-success-transparent-overlay    →  fill-success-container-strong  (C212 (5))
fill-success-transparent-select     →  fill-success-state-select  (C212 (5))
fill-surface-0                      →  fill-surface-page  (C212 (5))
fill-surface-1                      →  fill-surface-area  (C212 (5))
fill-surface-transparent-overlay    →  fill-surface-container-strong  (C212 (5))
fill-surface-transparent-select     →  fill-surface-state-select  (C212 (5))
fill-tertiary-transparent-overlay   →  fill-tertiary-container-strong  (C212 (5))
fill-tertiary-transparent-select    →  fill-tertiary-state-select  (C212 (5))
fill-warning-transparent-overlay    →  fill-warning-container-strong  (C212 (5))
fill-warning-transparent-select     →  fill-warning-state-select  (C212 (5))
placeholder-on-disable              →  placeholder-on-surface-disabled  (C212 (5))
ring-error-transparent-overlay      →  ring-error-container-strong  (C212 (5))
ring-offset-error-transparent-overlay  →  ring-offset-error-container-strong  (C212 (5))
ring-offset-primary-transparent-overlay  →  ring-offset-primary-container-strong  (C212 (5))
ring-offset-secondary-transparent-overlay  →  ring-offset-secondary-container-strong  (C212 (5))
ring-offset-success-transparent-overlay  →  ring-offset-success-container-strong  (C212 (5))
ring-offset-surface-0               →  ring-offset-surface-page  (C212 (5))
ring-offset-surface-1               →  ring-offset-surface-area  (C212 (5))
ring-offset-surface-overlay         →  ring-offset-surface-veil  (C212 (5))
ring-offset-surface-transparent-overlay  →  ring-offset-surface-container-strong  (C212 (5))
ring-offset-tertiary-transparent-overlay  →  ring-offset-tertiary-container-strong  (C212 (5))
ring-offset-warning-transparent-overlay  →  ring-offset-warning-container-strong  (C212 (5))
ring-primary-transparent-overlay    →  ring-primary-container-strong  (C212 (5))
ring-secondary-transparent-overlay  →  ring-secondary-container-strong  (C212 (5))
ring-success-transparent-overlay    →  ring-success-container-strong  (C212 (5))
ring-surface-0                      →  ring-surface-page  (C212 (5))
ring-surface-1                      →  ring-surface-area  (C212 (5))
ring-surface-overlay                →  ring-surface-veil  (C212 (5))
ring-surface-transparent-overlay    →  ring-surface-container-strong  (C212 (5))
ring-tertiary-transparent-overlay   →  ring-tertiary-container-strong  (C212 (5))
ring-warning-transparent-overlay    →  ring-warning-container-strong  (C212 (5))
stripe-surface-transparent-overlay  →  stripe-surface-container-strong  (C212 (5))
bg-error-transparent                →  bg-error-state  (C212 (5))
bg-primary-transparent              →  bg-primary-state  (C212 (5))
bg-secondary-transparent            →  bg-secondary-state  (C212 (5))
bg-success-transparent              →  bg-success-state  (C212 (5))
bg-surface                          →  bg-surface-area  (C212 (5))
bg-surface-transparent              →  bg-surface-state  (C212 (5))
bg-tertiary-transparent             →  bg-tertiary-state  (C212 (5))
bg-warning-transparent              →  bg-warning-state  (C212 (5))
border-surface                      →  border-surface-area  (C212 (5))
drop-shadow-surface                 →  drop-shadow-surface-area  (C212 (5))
fill-error-transparent              →  fill-error-state  (C212 (5))
fill-primary-transparent            →  fill-primary-state  (C212 (5))
fill-secondary-transparent          →  fill-secondary-state  (C212 (5))
fill-success-transparent            →  fill-success-state  (C212 (5))
fill-surface                        →  fill-surface-area  (C212 (5))
fill-surface-transparent            →  fill-surface-state  (C212 (5))
fill-tertiary-transparent           →  fill-tertiary-state  (C212 (5))
fill-warning-transparent            →  fill-warning-state  (C212 (5))
ring-offset-surface                 →  ring-offset-surface-area  (C212 (5))
ring-surface                        →  ring-surface-area  (C212 (5))
color-white                         →  color-on-surface-inverse  (C212 (5))
color-black                         →  color-on-surface  (C212 (5))
color-gray                          →  color-on-surface-variant  (C212 (5))
color-gray-0                        →  color-on-surface-inverse  (C212 (5))
color-gray-1                        →  color-on-surface-inverse  (C212 (5))
color-gray-2                        →  color-on-surface-inverse  (C212 (5))
color-gray-3                        →  color-on-surface-inverse  (C212 (5))
color-gray-4                        →  color-on-surface-variant  (C212 (5))
color-gray-5                        →  color-on-surface-variant  (C212 (5))
color-gray-6                        →  color-on-surface-variant  (C212 (5))
color-gray-7                        →  color-on-surface-variant  (C212 (5))
color-gray-8                        →  color-on-surface  (C212 (5))
color-gray-9                        →  color-on-surface  (C212 (5))
color-red                           →  color-error  (C212 (5))
color-red-0                         →  color-on-error  (C212 (5))
color-red-1                         →  color-on-error  (C212 (5))
color-red-2                         →  color-on-error  (C212 (5))
color-red-3                         →  color-error  (C212 (5))
color-red-4                         →  color-error  (C212 (5))
color-red-5                         →  color-error  (C212 (5))
color-red-6                         →  color-error  (C212 (5))
color-red-7                         →  color-error  (C212 (5))
color-red-8                         →  color-error  (C212 (5))
color-red-9                         →  color-error  (C212 (5))
color-orange                        →  color-warning  (C212 (5))
color-orange-0                      →  color-on-warning  (C212 (5))
color-orange-1                      →  color-on-warning  (C212 (5))
color-orange-2                      →  color-on-warning  (C212 (5))
color-orange-3                      →  color-on-warning  (C212 (5))
color-orange-4                      →  color-warning  (C212 (5))
color-orange-5                      →  color-warning  (C212 (5))
color-orange-6                      →  color-warning  (C212 (5))
color-orange-7                      →  color-warning  (C212 (5))
color-orange-8                      →  color-warning  (C212 (5))
color-orange-9                      →  color-warning  (C212 (5))
color-yellow                        →  color-on-warning  (C212 (5))
color-yellow-0                      →  color-on-warning  (C212 (5))
color-yellow-1                      →  color-on-warning  (C212 (5))
color-yellow-2                      →  color-on-warning  (C212 (5))
color-yellow-3                      →  color-on-warning  (C212 (5))
color-yellow-4                      →  color-on-warning  (C212 (5))
color-yellow-5                      →  color-on-warning  (C212 (5))
color-yellow-6                      →  color-on-warning  (C212 (5))
color-yellow-7                      →  color-warning  (C212 (5))
color-yellow-8                      →  color-warning  (C212 (5))
color-yellow-9                      →  color-warning  (C212 (5))
color-green                         →  color-success  (C212 (5))
color-green-0                       →  color-on-success  (C212 (5))
color-green-1                       →  color-on-success  (C212 (5))
color-green-2                       →  color-on-success  (C212 (5))
color-green-3                       →  color-on-success  (C212 (5))
color-green-4                       →  color-success  (C212 (5))
color-green-5                       →  color-success  (C212 (5))
color-green-6                       →  color-success  (C212 (5))
color-green-7                       →  color-success  (C212 (5))
color-green-8                       →  color-success  (C212 (5))
color-green-9                       →  color-on-success-container  (C212 (5))
color-blue                          →  color-primary  (C212 (5))
color-blue-0                        →  color-on-primary  (C212 (5))
color-blue-1                        →  color-on-primary  (C212 (5))
color-blue-2                        →  color-on-primary  (C212 (5))
color-blue-3                        →  color-primary  (C212 (5))
color-blue-4                        →  color-primary  (C212 (5))
color-blue-5                        →  color-primary  (C212 (5))
color-blue-6                        →  color-primary  (C212 (5))
color-blue-7                        →  color-primary  (C212 (5))
color-blue-8                        →  color-on-primary-container  (C212 (5))
color-blue-9                        →  color-on-primary-container  (C212 (5))
color-purple                        →  color-tertiary  (C212 (5))
color-purple-0                      →  color-on-tertiary  (C212 (5))
color-purple-1                      →  color-on-tertiary  (C212 (5))
color-purple-2                      →  color-on-tertiary  (C212 (5))
color-purple-3                      →  color-tertiary  (C212 (5))
color-purple-4                      →  color-tertiary  (C212 (5))
color-purple-5                      →  color-tertiary  (C212 (5))
color-purple-6                      →  color-tertiary  (C212 (5))
color-purple-7                      →  color-tertiary  (C212 (5))
color-purple-8                      →  color-on-tertiary-container  (C212 (5))
color-purple-9                      →  color-on-tertiary-container  (C212 (5))
color-pink                          →  color-tertiary  (C212 (5))
color-pink-0                        →  color-on-tertiary  (C212 (5))
color-pink-1                        →  color-on-tertiary  (C212 (5))
color-pink-2                        →  color-on-tertiary  (C212 (5))
color-pink-3                        →  color-tertiary  (C212 (5))
color-pink-4                        →  color-tertiary  (C212 (5))
color-pink-5                        →  color-tertiary  (C212 (5))
color-pink-6                        →  color-tertiary  (C212 (5))
color-pink-7                        →  color-tertiary  (C212 (5))
color-pink-8                        →  color-tertiary  (C212 (5))
color-pink-9                        →  color-tertiary  (C212 (5))
bg-white                            →  bg-surface-page  (C212 (5))
bg-black                            →  bg-surface-inverse  (C212 (5))
bg-gray                             →  bg-surface-inverse  (C212 (5))
bg-gray-0                           →  bg-surface-area  (C212 (5))
bg-gray-1                           →  bg-surface-area  (C212 (5))
bg-gray-2                           →  bg-surface-container-strong  (C212 (5))
bg-gray-3                           →  bg-surface-container-strong  (C212 (5))
bg-gray-4                           →  bg-surface-container-strong  (C212 (5))
bg-gray-5                           →  bg-surface-inverse  (C212 (5))
bg-gray-6                           →  bg-surface-inverse  (C212 (5))
bg-gray-7                           →  bg-surface-inverse  (C212 (5))
bg-gray-8                           →  bg-surface-inverse  (C212 (5))
bg-gray-9                           →  bg-surface-inverse  (C212 (5))
bg-red                              →  bg-error  (C212 (5))
bg-red-0                            →  bg-error-container  (C212 (5))
bg-red-1                            →  bg-error-container-strong  (C212 (5))
bg-red-2                            →  bg-error-container-strong  (C212 (5))
bg-red-3                            →  bg-error-container-strong  (C212 (5))
bg-red-4                            →  bg-error  (C212 (5))
bg-red-5                            →  bg-error  (C212 (5))
bg-red-6                            →  bg-error  (C212 (5))
bg-red-7                            →  bg-error  (C212 (5))
bg-red-8                            →  bg-error  (C212 (5))
bg-red-9                            →  bg-error  (C212 (5))
bg-orange                           →  bg-warning  (C212 (5))
bg-orange-0                         →  bg-warning-container  (C212 (5))
bg-orange-1                         →  bg-warning-container  (C212 (5))
bg-orange-2                         →  bg-warning-container-strong  (C212 (5))
bg-orange-3                         →  bg-warning-container-strong  (C212 (5))
bg-orange-4                         →  bg-warning-container-strong  (C212 (5))
bg-orange-5                         →  bg-warning  (C212 (5))
bg-orange-6                         →  bg-warning  (C212 (5))
bg-orange-7                         →  bg-warning  (C212 (5))
bg-orange-8                         →  bg-warning  (C212 (5))
bg-orange-9                         →  bg-warning  (C212 (5))
bg-yellow                           →  bg-warning-container-strong  (C212 (5))
bg-yellow-0                         →  bg-warning-container  (C212 (5))
bg-yellow-1                         →  bg-warning-container  (C212 (5))
bg-yellow-2                         →  bg-warning-container  (C212 (5))
bg-yellow-3                         →  bg-warning-container-strong  (C212 (5))
bg-yellow-4                         →  bg-warning-container-strong  (C212 (5))
bg-yellow-5                         →  bg-warning-container-strong  (C212 (5))
bg-yellow-6                         →  bg-warning-container-strong  (C212 (5))
bg-yellow-7                         →  bg-warning-container-strong  (C212 (5))
bg-yellow-8                         →  bg-warning  (C212 (5))
bg-yellow-9                         →  bg-warning  (C212 (5))
bg-green                            →  bg-success  (C212 (5))
bg-green-0                          →  bg-success-container  (C212 (5))
bg-green-1                          →  bg-success-container  (C212 (5))
bg-green-2                          →  bg-success-container-strong  (C212 (5))
bg-green-3                          →  bg-success-container-strong  (C212 (5))
bg-green-4                          →  bg-success-container-strong  (C212 (5))
bg-green-5                          →  bg-success  (C212 (5))
bg-green-6                          →  bg-success  (C212 (5))
bg-green-7                          →  bg-success  (C212 (5))
bg-green-8                          →  bg-success  (C212 (5))
bg-green-9                          →  bg-success  (C212 (5))
bg-blue                             →  bg-primary  (C212 (5))
bg-blue-0                           →  bg-primary-container  (C212 (5))
bg-blue-1                           →  bg-primary-container  (C212 (5))
bg-blue-2                           →  bg-primary-container-strong  (C212 (5))
bg-blue-3                           →  bg-primary-container-strong  (C212 (5))
bg-blue-4                           →  bg-primary  (C212 (5))
bg-blue-5                           →  bg-primary  (C212 (5))
bg-blue-6                           →  bg-primary  (C212 (5))
bg-blue-7                           →  bg-primary  (C212 (5))
bg-blue-8                           →  bg-primary  (C212 (5))
bg-blue-9                           →  bg-primary  (C212 (5))
bg-purple                           →  bg-tertiary  (C212 (5))
bg-purple-0                         →  bg-tertiary-container  (C212 (5))
bg-purple-1                         →  bg-tertiary-container-strong  (C212 (5))
bg-purple-2                         →  bg-tertiary-container-strong  (C212 (5))
bg-purple-3                         →  bg-tertiary-container-strong  (C212 (5))
bg-purple-4                         →  bg-tertiary  (C212 (5))
bg-purple-5                         →  bg-tertiary  (C212 (5))
bg-purple-6                         →  bg-tertiary  (C212 (5))
bg-purple-7                         →  bg-tertiary  (C212 (5))
bg-purple-8                         →  bg-tertiary  (C212 (5))
bg-purple-9                         →  bg-tertiary  (C212 (5))
bg-pink                             →  bg-tertiary  (C212 (5))
bg-pink-0                           →  bg-tertiary-container  (C212 (5))
bg-pink-1                           →  bg-tertiary-container-strong  (C212 (5))
bg-pink-2                           →  bg-tertiary-container-strong  (C212 (5))
bg-pink-3                           →  bg-tertiary-container-strong  (C212 (5))
bg-pink-4                           →  bg-tertiary  (C212 (5))
bg-pink-5                           →  bg-tertiary  (C212 (5))
bg-pink-6                           →  bg-tertiary  (C212 (5))
bg-pink-7                           →  bg-tertiary  (C212 (5))
bg-pink-8                           →  bg-tertiary  (C212 (5))
bg-pink-9                           →  bg-tertiary  (C212 (5))
border-white                        →  border-surface-page  (C212 (5))
border-black                        →  border-on-surface  (C212 (5))
border-gray                         →  border-on-surface-variant  (C212 (5))
border-gray-0                       →  border-surface-page  (C212 (5))
border-gray-1                       →  border-surface-page  (C212 (5))
border-gray-2                       →  border-outline-variant  (C212 (5))
border-gray-3                       →  border-outline-variant  (C212 (5))
border-gray-4                       →  border-outline  (C212 (5))
border-gray-5                       →  border-on-surface-variant  (C212 (5))
border-gray-6                       →  border-on-surface-variant  (C212 (5))
border-gray-7                       →  border-on-surface-variant  (C212 (5))
border-gray-8                       →  border-on-surface  (C212 (5))
border-gray-9                       →  border-on-surface  (C212 (5))
border-red                          →  border-error  (C212 (5))
border-red-0                        →  border-error-container  (C212 (5))
border-red-1                        →  border-error-container-strong  (C212 (5))
border-red-2                        →  border-error-container-strong  (C212 (5))
border-red-3                        →  border-error-container-strong  (C212 (5))
border-red-4                        →  border-error  (C212 (5))
border-red-5                        →  border-error  (C212 (5))
border-red-6                        →  border-error  (C212 (5))
border-red-7                        →  border-error  (C212 (5))
border-red-8                        →  border-error  (C212 (5))
border-red-9                        →  border-error  (C212 (5))
border-orange                       →  border-warning  (C212 (5))
border-orange-0                     →  border-warning-container  (C212 (5))
border-orange-1                     →  border-warning-container  (C212 (5))
border-orange-2                     →  border-warning-container-strong  (C212 (5))
border-orange-3                     →  border-warning-container-strong  (C212 (5))
border-orange-4                     →  border-warning  (C212 (5))
border-orange-5                     →  border-warning  (C212 (5))
border-orange-6                     →  border-warning  (C212 (5))
border-orange-7                     →  border-warning  (C212 (5))
border-orange-8                     →  border-warning  (C212 (5))
border-orange-9                     →  border-warning  (C212 (5))
border-yellow                       →  border-warning-container-strong  (C212 (5))
border-yellow-0                     →  border-warning-container  (C212 (5))
border-yellow-1                     →  border-warning-container  (C212 (5))
border-yellow-2                     →  border-warning-container  (C212 (5))
border-yellow-3                     →  border-warning-container-strong  (C212 (5))
border-yellow-4                     →  border-warning-container-strong  (C212 (5))
border-yellow-5                     →  border-warning-container-strong  (C212 (5))
border-yellow-6                     →  border-warning-container-strong  (C212 (5))
border-yellow-7                     →  border-warning  (C212 (5))
border-yellow-8                     →  border-warning  (C212 (5))
border-yellow-9                     →  border-warning  (C212 (5))
border-green                        →  border-success  (C212 (5))
border-green-0                      →  border-success-container  (C212 (5))
border-green-1                      →  border-success-container  (C212 (5))
border-green-2                      →  border-success-container-strong  (C212 (5))
border-green-3                      →  border-success-container-strong  (C212 (5))
border-green-4                      →  border-success  (C212 (5))
border-green-5                      →  border-success  (C212 (5))
border-green-6                      →  border-success  (C212 (5))
border-green-7                      →  border-success  (C212 (5))
border-green-8                      →  border-success  (C212 (5))
border-green-9                      →  border-success  (C212 (5))
border-blue                         →  border-primary  (C212 (5))
border-blue-0                       →  border-primary-container  (C212 (5))
border-blue-1                       →  border-primary-container  (C212 (5))
border-blue-2                       →  border-primary-container-strong  (C212 (5))
border-blue-3                       →  border-primary-container-strong  (C212 (5))
border-blue-4                       →  border-primary  (C212 (5))
border-blue-5                       →  border-primary  (C212 (5))
border-blue-6                       →  border-primary  (C212 (5))
border-blue-7                       →  border-primary  (C212 (5))
border-blue-8                       →  border-primary  (C212 (5))
border-blue-9                       →  border-primary  (C212 (5))
border-purple                       →  border-tertiary  (C212 (5))
border-purple-0                     →  border-tertiary-container  (C212 (5))
border-purple-1                     →  border-tertiary-container-strong  (C212 (5))
border-purple-2                     →  border-tertiary-container-strong  (C212 (5))
border-purple-3                     →  border-tertiary  (C212 (5))
border-purple-4                     →  border-tertiary  (C212 (5))
border-purple-5                     →  border-tertiary  (C212 (5))
border-purple-6                     →  border-tertiary  (C212 (5))
border-purple-7                     →  border-tertiary  (C212 (5))
border-purple-8                     →  border-tertiary  (C212 (5))
border-purple-9                     →  border-tertiary  (C212 (5))
border-pink                         →  border-tertiary  (C212 (5))
border-pink-0                       →  border-tertiary-container  (C212 (5))
border-pink-1                       →  border-tertiary-container-strong  (C212 (5))
border-pink-2                       →  border-tertiary-container-strong  (C212 (5))
border-pink-3                       →  border-tertiary-container-strong  (C212 (5))
border-pink-4                       →  border-tertiary  (C212 (5))
border-pink-5                       →  border-tertiary  (C212 (5))
border-pink-6                       →  border-tertiary  (C212 (5))
border-pink-7                       →  border-tertiary  (C212 (5))
border-pink-8                       →  border-tertiary  (C212 (5))
border-pink-9                       →  border-tertiary  (C212 (5))
placeholder-disable                 →  placeholder-on-surface-disabled  (C212 (5))
color-disable                       →  color-on-surface-disabled  (C212 (5))
该模块的所有类 mix-blend-mode    →  无替代项  (C187 (5))
该模块的所有类 filter-brightness  →  无替代项  (C187 (5))
该模块的所有类 filter-contrast   →  无替代项  (C187 (5))
该模块的所有类 filter-grayscale  →  无替代项  (C187 (5))
该模块的所有类 filter-hue-rotate  →  无替代项  (C187 (5))
该模块的所有类 filter-invert     →  无替代项  (C187 (5))
该模块的所有类 filter-opacity    →  无替代项  (C187 (5))
该模块的所有类 filter-saturate   →  无替代项  (C187 (5))
该模块的所有类 filter-sepia      →  无替代项  (C187 (5))
该模块的所有类 backdrop-filer-hue-rotate  →  无替代项  (C187 (5))
该模块的所有类 backdrop-filter-brightness  →  无替代项  (C187 (5))
该模块的所有类 backdrop-filter-contrast  →  无替代项  (C187 (5))
该模块的所有类 backdrop-filter-grayscale  →  无替代项  (C187 (5))
该模块的所有类 backdrop-filter-invert  →  无替代项  (C187 (5))
该模块的所有类 backdrop-filter-opacity  →  无替代项  (C187 (5))
该模块的所有类 backdrop-filter-saturate  →  无替代项  (C187 (5))
该模块的所有类 backdrop-filter-sepia  →  无替代项  (C187 (5))
该模块的所有类 mask-clip         →  无替代项  (C187 (5))
该模块的所有类 mask-composite    →  无替代项  (C187 (5))
该模块的所有类 mask-mode         →  无替代项  (C187 (5))
该模块的所有类 mask-origin       →  无替代项  (C187 (5))
该模块的所有类 mask-position     →  无替代项  (C187 (5))
该模块的所有类 mask-repeat       →  无替代项  (C187 (5))
该模块的所有类 mask-size         →  无替代项  (C187 (5))
该模块的所有类 mask-type         →  无替代项  (C187 (5))
gr1-transparent                     →  from-transparent  (C212 (1))
gr1-current                         →  from-current  (C212 (1))
gr1-inherit                         →  from-inherit  (C212 (1))
gr1-surface-0                       →  from-surface-page  (C212 (1))
gr1-surface-page                    →  from-surface-page  (C212 (1))
gr1-surface-1                       →  from-surface-area  (C212 (1))
gr1-surface-area                    →  from-surface-area  (C212 (1))
gr1-on-surface                      →  from-on-surface  (C212 (1))
gr1-primary                         →  from-primary  (C212 (1))
gr1-primary-container               →  from-primary-container  (C212 (1))
gr1-secondary                       →  from-secondary  (C212 (1))
gr1-secondary-container             →  from-secondary-container  (C212 (1))
gr1-tertiary                        →  from-tertiary  (C212 (1))
gr1-tertiary-container              →  from-tertiary-container  (C212 (1))
gr1-success                         →  from-success  (C212 (1))
gr1-warning                         →  from-warning  (C212 (1))
gr1-info                            →  from-info  (C212 (1))
gr2-transparent                     →  via-transparent  (C212 (1))
gr2-current                         →  via-current  (C212 (1))
gr2-inherit                         →  via-inherit  (C212 (1))
gr2-surface-0                       →  via-surface-page  (C212 (1))
gr2-surface-page                    →  via-surface-page  (C212 (1))
gr2-surface-1                       →  via-surface-area  (C212 (1))
gr2-surface-area                    →  via-surface-area  (C212 (1))
gr2-on-surface                      →  via-on-surface  (C212 (1))
gr2-primary                         →  via-primary  (C212 (1))
gr2-primary-container               →  via-primary-container  (C212 (1))
gr2-secondary                       →  via-secondary  (C212 (1))
gr2-secondary-container             →  via-secondary-container  (C212 (1))
gr2-tertiary                        →  via-tertiary  (C212 (1))
gr2-tertiary-container              →  via-tertiary-container  (C212 (1))
gr2-success                         →  via-success  (C212 (1))
gr2-warning                         →  via-warning  (C212 (1))
gr2-info                            →  via-info  (C212 (1))
gr3-transparent                     →  to-transparent  (C212 (1))
gr3-current                         →  to-current  (C212 (1))
gr3-inherit                         →  to-inherit  (C212 (1))
gr3-surface-0                       →  to-surface-page  (C212 (1))
gr3-surface-page                    →  to-surface-page  (C212 (1))
gr3-surface-1                       →  to-surface-area  (C212 (1))
gr3-surface-area                    →  to-surface-area  (C212 (1))
gr3-on-surface                      →  to-on-surface  (C212 (1))
gr3-primary                         →  to-primary  (C212 (1))
gr3-primary-container               →  to-primary-container  (C212 (1))
gr3-secondary                       →  to-secondary  (C212 (1))
gr3-secondary-container             →  to-secondary-container  (C212 (1))
gr3-tertiary                        →  to-tertiary  (C212 (1))
gr3-tertiary-container              →  to-tertiary-container  (C212 (1))
gr3-success                         →  to-success  (C212 (1))
gr3-warning                         →  to-warning  (C212 (1))
gr3-info                            →  to-info  (C212 (1))
from-surface-0                      →  from-surface-page  (C212 (1))
from-surface-1                      →  from-surface-area  (C212 (1))
via-surface-0                       →  via-surface-page  (C212 (1))
via-surface-1                       →  via-surface-area  (C212 (1))
to-surface-0                        →  to-surface-page  (C212 (1))
to-surface-1                        →  to-surface-area  (C212 (1))
gr1-surface-2                       →  from-surface-area  (C212 (1))
gr2-surface-2                       →  via-surface-area  (C212 (1))
gr3-surface-2                       →  to-surface-area  (C212 (1))
from-surface-2                      →  from-surface-area  (C212 (1))
via-surface-2                       →  via-surface-area  (C212 (1))
to-surface-2                        →  to-surface-area  (C212 (1))
gr-line-2                           →  bg-gradient-to-r  (C212 (1))
gr-line-3                           →  bg-gradient-to-r  (C212 (1))
gr-radial-2                         →  gradient-glow  (C212 (1))
gr-radial-3                         →  gradient-glow  (C212 (1))
gr-conic-2                          →  无替代项  (C212 (1))
gr-conic-3                          →  无替代项  (C212 (1))
from-, via-, to-<role>-<tone> (整个系列)  →  …-… (同一等级)  (C212 (1))
from-, via-<hue>-<tone> (整个系列)  →  gradient-color-… (同一等级)  (C212 (1))
to-<hue>-<tone> (整个系列)         →  gradient-to-… (同一等级)  (C212 (1))
from-, via-neutral-<tone> (整个系列)  →  gradient-color-gray  (C212 (1))
to-neutral-<tone> (整个系列)       →  gradient-to-gray  (C212 (1))
ease-in                             →  ease-exit  (C187 (6))
ease-out                            →  ease-enter  (C187 (6))
ease-in-out                         →  ease-move  (C187 (6))
animation-from-bottom               →  无替代项  (C187 (6))
animation-from-left                 →  无替代项  (C187 (6))
animation-from-right                →  无替代项  (C187 (6))
该模块的所有类 transition-delay  →  无替代项  (C187 (6))
该模块的所有类 will-change       →  无替代项  (C187 (6))
sf-tab                              →  sf-tabs  (C187 (8))
sf-emoji                            →  无替代项  (C187 (8))
sf-outline                          →  无替代项  (C187 (8))
sf-hide-show                        →  无替代项  (C187 (8))
justify-start                       →  content-main-start  (C212 (2))
justify-end                         →  content-main-end  (C212 (2))
justify-center                      →  content-main-center  (C212 (2))
justify-between                     →  content-main-between  (C212 (2))
justify-around                      →  content-main-around  (C212 (2))
justify-evenly                      →  content-main-evenly  (C212 (2))
start-start                         →  content-main-start items-cross-start  (C212 (2))
start-center                        →  content-main-start items-cross-center  (C212 (2))
start-end                           →  content-main-start items-cross-end  (C212 (2))
center-start                        →  content-main-center items-cross-start  (C212 (2))
center-center                       →  content-main-center items-cross-center  (C212 (2))
center-end                          →  content-main-center items-cross-end  (C212 (2))
end-start                           →  content-main-end items-cross-start  (C212 (2))
end-center                          →  content-main-end items-cross-center  (C212 (2))
end-end                             →  content-main-end items-cross-end  (C212 (2))
sf-doc-example                      →  无替代项  (C187 (8))
sf-doc-pair                         →  无替代项  (C187 (8))
sf-doc-source                       →  无替代项  (C187 (8))
sf-doc-lead                         →  无替代项  (C187 (8))
sf-doc-code                         →  无替代项  (C187 (8))
sf-doc-checkerboard                 →  无替代项  (C187 (8))
sf-doc-stripes                      →  无替代项  (C187 (8))
editor--default                     →  sf-editor-overlay  (C170)
sf-tabs--full                       →  sf-tabs  (C96 (1))
sf-step--stage-default              →  sf-step--state-ahead  (C187 (1), C134, C101)
sf-step--stage-completed            →  sf-step--state-done  (C187 (1), C134, C101)
sf-step--stage-error                →  sf-step--state-error  (C187 (1), C134, C101)
sf-steps-separator--directional     →  无替代项  (C187 (1), C134, C101)
sf-page-number--circle              →  sf-page-number--square  (C237)
sf-menu--framed                     →  sf-menu  (C238)
sf-online-indicator--offline        →  无替代项  (C152 (5), C185 (8))
sf-avatar-group--size-1/4           →  sf-avatar-group  (C152 (6))
sf-avatar-group--size-1/3           →  sf-avatar-group  (C152 (6))
sf-avatar-group--size-1/2           →  sf-avatar-group  (C152 (6))
sf-avatar-card--portrait-9x16       →  sf-avatar-card--portrait  (C230)
print-block                         →  print-only  (C212 (6))
print-inline                        →  print-only  (C212 (6))
print-inline-block                  →  print-only  (C212 (6))
print-flex                          →  print-only  (C212 (6))
print-inline-flex                   →  print-only  (C212 (6))
print-table                         →  print-only  (C212 (6))
print-visible-none                  →  print-invisible  (C212 (6))
layout-col-auto                     →  无替代项  (C212)
grid-row-auto                       →  row-auto  (C212)
grid-row-span-1                     →  row-span-1  (C212)
grid-row-span-2                     →  row-span-2  (C212)
grid-row-span-3                     →  row-span-3  (C212)
grid-row-span-4                     →  row-span-4  (C212)
grid-row-span-5                     →  row-span-5  (C212)
grid-row-span-6                     →  row-span-6  (C212)
grid-row-span-full                  →  row-span-full  (C212)
-m-auto                             →  无替代项  (IN-4 (RG-UT-L))
-m-top-auto                         →  无替代项  (IN-4 (RG-UT-L))
-m-bottom-auto                      →  无替代项  (IN-4 (RG-UT-L))
-m-inline-start-auto                →  无替代项  (IN-4 (RG-UT-L))
-m-inline-end-auto                  →  无替代项  (IN-4 (RG-UT-L))
-m-inline-auto                      →  无替代项  (IN-4 (RG-UT-L))
-m-block-auto                       →  无替代项  (IN-4 (RG-UT-L))
bg-left                             →  bg-inline-start  (C212)
bg-left-top                         →  bg-inline-start-top  (C212)
bg-left-bottom                      →  bg-inline-start-bottom  (C212)
bg-right                            →  bg-inline-end  (C212)
bg-right-top                        →  bg-inline-end-top  (C212)
bg-right-bottom                     →  bg-inline-end-bottom  (C212)
blur                                →  blur-medium  (C212)
backdrop-blur                       →  backdrop-blur-medium  (C212)
radius-square                       →  radius-0  (C212)
radius-top-square                   →  radius-top-0  (C212)
radius-bottom-square                →  radius-bottom-0  (C212)
radius-inline-start-square          →  radius-inline-start-0  (C212)
radius-inline-end-square            →  radius-inline-end-0  (C212)
radius-top-inline-start-square      →  radius-top-inline-start-0  (C212)
radius-top-inline-end-square        →  radius-top-inline-end-0  (C212)
radius-bottom-inline-start-square   →  radius-bottom-inline-start-0  (C212)
radius-bottom-inline-end-square     →  radius-bottom-inline-end-0  (C212)
tracking-no-tracking                →  tracking-normal  (C212)
aspect-9x16                         →  aspect-3x4  (C264)
aspect-1x2                          →  aspect-3x4  (C264)
aspect-2x3                          →  aspect-3x4  (C264)
aspect-2x1                          →  aspect-16x9  (C264)
aspect-3x1                          →  aspect-21x9  (C264)
aspect-4x1                          →  aspect-21x9  (C264)
scroll-mt-* (整个系列)             →  scroll-m-top-… (同一等级)  (C266)
scroll-mb-* (整个系列)             →  scroll-m-bottom-… (同一等级)  (C266)
scroll-my-* (整个系列)             →  scroll-m-block-… (同一等级)  (C266)
scroll-pt-* (整个系列)             →  scroll-p-top-… (同一等级)  (C266)
scroll-pb-* (整个系列)             →  scroll-p-bottom-… (同一等级)  (C266)
scroll-pl-* (整个系列)             →  scroll-p-inline-start-… (同一等级)  (C266)
scroll-pr-* (整个系列)             →  scroll-p-inline-end-… (同一等级)  (C266)
scroll-px-* (整个系列)             →  scroll-p-x-… (同一等级)  (C266)
scroll-py-* (整个系列)             →  scroll-p-y-… (同一等级)  (C266)
pointer-event-* (整个系列)         →  pointer-events-… (同一等级)  (C268)
scale-1/4                           →  scale-80  (C271)
scale-1/3                           →  scale-90  (C271)
scale-1/2                           →  scale-95  (C271)
scale-1                             →  scale-100  (C271)
scale-2                             →  scale-105  (C271)
scale-3                             →  scale-110  (C271)
scale-4                             →  scale-120  (C271)
scale-x-1/4                         →  scale-x-80  (C271)
scale-x-1/3                         →  scale-x-90  (C271)
scale-x-1/2                         →  scale-x-95  (C271)
scale-x-1                           →  scale-x-100  (C271)
scale-x-2                           →  scale-x-105  (C271)
scale-x-3                           →  scale-x-110  (C271)
scale-x-4                           →  scale-x-120  (C271)
scale-y-1/4                         →  scale-y-80  (C271)
scale-y-1/3                         →  scale-y-90  (C271)
scale-y-1/2                         →  scale-y-95  (C271)
scale-y-1                           →  scale-y-100  (C271)
scale-y-2                           →  scale-y-105  (C271)
scale-y-3                           →  scale-y-110  (C271)
scale-y-4                           →  scale-y-120  (C271)
该模块的所有类 transform-skew    →  无替代项  (C272)
d1                                  →  sf-display-1  (C274)
display1                            →  sf-display-1  (C274)
d2                                  →  sf-display-2  (C274)
display2                            →  sf-display-2  (C274)
d3                                  →  sf-display-3  (C274)
display3                            →  sf-display-3  (C274)
d4                                  →  sf-display-4  (C274)
display4                            →  sf-display-4  (C274)
d5                                  →  sf-display-5  (C274)
display5                            →  sf-display-5  (C274)
d6                                  →  sf-display-6  (C274)
display6                            →  sf-display-6  (C274)
text                                →  text-1  (C274)
text-medium                         →  text-1  (C274)
text-small                          →  text-1/2  (C274)
text-large                          →  text-2  (C274)
label                               →  text-1/3  (C274)
label-medium                        →  text-1/3  (C274)
label-small                         →  text-1/4  (C274)
label-large                         →  sf-label-large  (C274)
body-text                           →  text-1  (C274)
body-text-medium                    →  text-1  (C274)
body-text-small                     →  text-1/2  (C274)
body-text-large                     →  text-2  (C274)
该模块的所有类 scroll-slider-color  →  无替代项  (C208 (2), (3))
该模块的所有类 scroll-slider-width  →  无替代项  (C208 (2), (3))
该模块的所有类 scroll-backdrop-width  →  无替代项  (C208 (2), (3))
该模块的所有类 scroll-hover      →  无替代项  (C210 (5))
该模块的所有类 scroll-subtle     →  无替代项  (C210 (5))
该模块的所有类 scroll-backdrop-color  →  无替代项  (C210 (5))
该模块的所有类 scroll-backdrop-radius  →  无替代项  (C210 (5))
该模块的所有类 scroll-slider-radius  →  无替代项  (C210 (5))
scrollbar                           →  无替代项  (C210 (5))
```

## 相关章节

- 分发包的核心、实用类和组件见 [Framework 层级](/zh-hans/guide/introduction/levels/#框架层级)及 [Framework 的组成](/zh-hans/guide/introduction/structure/)。
- 产品包的位置、构建、版本锁定和许可证见[产品组件包](/zh-hans/guide/introduction/structure/#产品组件包)。
- `<html>` 上的主题见[主题](/zh-hans/guide/colour/themes/#主题)，`core.css` 提供的令牌见[设计令牌](/zh-hans/guide/colour/design-tokens/)。
- 尺寸刻度与响应式排版见[响应式尺寸](/zh-hans/guide/size-and-type/adaptive-sizing/)、[统一尺寸刻度](/zh-hans/guide/size-and-type/size-ladder/)和[排版](/zh-hans/guide/size-and-type/typography/)。
- Loader 选择模块时使用的类与条件见[实用类命名](/zh-hans/guide/utilities/naming/)、[生效条件](/zh-hans/guide/utilities/conditions/)和[实用类的加载方式](/zh-hans/guide/utilities/loading/)。
- Smart 组件、基类、模板和事件见 [Smart 组件](/zh-hans/guide/smart-components/)、[组件目录与清单](/zh-hans/guide/smart-components/folder/)、[标记与模板](/zh-hans/guide/smart-components/markup/)和[页面中的组件](/zh-hans/guide/smart-components/page/)。
- 质量检查和 AI 协作见 [Framework 的自检方式](/zh-hans/guide/standards/framework-checks/)和[与 AI 协作](/zh-hans/guide/standards/ai/#使用-ai)。
