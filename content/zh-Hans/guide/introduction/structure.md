---
title: "框架的组成"
description: "SIMAI Framework 集中开发，以构建好的发行包交付给项目使用。"
---

# 框架的组成

框架包括源码、构建好的发行包、发布版本、产品组件包、加载器和文档。下面介绍每一部分的组成及其相互关系。

## 源码与发行包

框架集中开发，项目使用构建好的发行包。

| 仓库 | 用途 | 是否手动编辑 |
|:---|:---|:---|
| [`simai/ui-source`](https://github.com/simai/ui-source) | Core、加载器、工具类、组件、智能组件、宿主端口，以及相关契约和测试的源码 | 是，框架修改只在此处进行 |
| [`simai/ui-builder`](https://github.com/simai/ui-builder) | 从源码可复现地构建发行包和组件包，提供 `sf-build` 工具（见[构建组件包：`sf-build`](#构建组件包-sf-build)） | 是 |
| [`simai/ui`](https://github.com/simai/ui) | 框架发行包：核心、加载器、工具类、组件、智能组件和加载规则（`distr/` 目录） | 否，由构建生成 |
| [`@simai-studio/ui`](https://www.npmjs.com/package/@simai-studio/ui)（npm） | 同一版本的 npm 包，可通过 CDN 引入。包含完整核心和压缩版模块（见 [npm 包](/zh-hans/guide/connection/delivery/)） | 否，从 `ui` 发布 |
| [`simai/ui-doc`](https://github.com/simai/ui-doc) | 公开文档 | 是 |

`ui` 发行包包含页面运行所需的一切。**Core**（`distr/core`）包括核心样式、令牌、主题、加载器和智能组件公共基础（`core/js/smart-base.js`，每个页面只加载一次，供所有智能组件共用）。其他目录分别存放工具类（`distr/utility`）、组件（`distr/component`）、加载规则（`distr/rule`）和智能组件（`distr/smart`）。智能组件必须依赖 Core 运行。

`ui` 发行包只能从源码构建。不要手动编辑发行文件，下一次构建会覆盖这些修改。

每个 `ui` 版本也会作为 npm 包 `@simai-studio/ui` 发布。包版本根据发布提交的时间生成，具体发布版本由提交确定（见 [npm 包](/zh-hans/guide/connection/delivery/)）。

特定产品专用的智能组件由产品自行维护和交付，不在上述仓库中。见[产品组件包](#产品组件包)。

## 发布版本

`ui` 发行包按**发布版本**交付。每个版本对应一次经过整体验证的构建，覆盖核心、工具类、组件和智能组件。版本标识为 `ui-<revision>`，其中 revision 是 `ui` 构建提交的前 12 个字符。发布记录位于 `contracts/releases/ui-<revision>.lock.json`。标识并不是 Git 标签，地址和项目锁定配置应使用发布记录中的完整提交哈希，见[版本与发布记录](/zh-hans/guide/connection/delivery/)。

项目锁定整个发布版本。`main` 分支和 `latest` 随时可能变化，无法标识固定版本。详见[发行包简介](/zh-hans/guide/connection/delivery/)、[如何锁定发布版本](/zh-hans/guide/connection/versions/)及[如何更新项目](/zh-hans/guide/connection/updating/)。

## 产品组件包

**组件归其所有者维护。** 框架提供适用于各种项目的通用组件。多个 SIMAI 产品共用的高级智能组件（如后台管理和会话组件）存放在公开仓库 `simai/ui-pro`（SIMAI Pro），构建后交付给产品。这种集合称为**产品包**。现有的 `pro` 包包括管理组件 `sf-table`、`sf-data-view`、`sf-property-view`、`sf-admin-menu`，会话组件 `sf-chat-window`、`sf-thread-list`、`sf-message-log`、`sf-chat-message`、`sf-chat-composer`、`sf-chat-interlocutor`，以及邮件编辑器的 `sf-mail-*` 和 `sf-content-editor`，均在智能组件参考文档中说明。用于确认更改的 `sf-confirm-change` 属于框架本身。包源码位于公开仓库 `simai/ui-pro` 的 `components` 目录。包许可可选 PolyForm Small Business 1.0.0 或 PolyForm Noncommercial 1.0.0，也可申请 SIMAI 商业许可；随 Larena 使用时遵循 Larena 许可。产品包符合 `simai.component-package` 标准（见[组件包（`simai.component-package`）](/zh-hans/guide/standards/map/)），仅通过已声明的扩展点扩展框架（见[设计原则](/zh-hans/guide/introduction/principles/)第 8 条）。当前标准版本 1.1.1 锁定清单模式 2.5.0。历史版本 1.0.0 锁定模式 2.2.0，要求相同。

该包以前名为 `larena`。到 2027-01-01 为止，加载器会将 `SF_BOOT_CONFIG.packages.larena` 视作 `pro` 的声明，使用相同的基路径和规则，并把每次旧名称的声明记入 `SF.deprecations`。相同的构建也可从 `simai/larena-ui` 仓库以前名称发布的 `larena-<12>` 版本中获取。

产品包的组成如下：

- **源码位置。** 包可以位于产品 UI 仓库根目录或任意子目录中。目录结构与框架源码一致：每个组件使用一个 `src/smart/<folder>/` 目录，包含入口 `index.js`、加载规则 `rule.js`、清单 `smart.manifest.json`，以及与框架组件结构相同的模板和样式（见[组件目录](/zh-hans/guide/smart-components/folder/)）。包测试放在 `tests/`。构建只从包目录读取 `src/`、`tests/` 和 `docs/`。以下是仅含一个组件的完整结构：

  ```text
  acme-ui/
    framework.lock.json              组件包锁定的框架修订版本
    sf-build.config.json             构建配置
    src/smart/acme-counter/
      index.js                       组件类
      rule.js                        加载规则
      smart.manifest.json            清单
      js/templates/default.js        内置模板
      js/templates/default.css       模板样式
    tests/acme-counter.test.mjs      组件包测试
  ```

  各文件的内容见本页下文及[组件目录与清单](/zh-hans/guide/smart-components/folder/)和[组件目录与清单](/zh-hans/guide/smart-components/folder/)。
- **导入与样式。** 组件与框架自带组件一样，通过相对路径导入框架模块。基类是 `smart-base` 模块的默认导出，其余使用命名导出：

  ```js
  import SfBaseElement from '../../core/js/smart-base';
  import {pageText} from '../../core/js/page-language';
  import {html} from 'lit';
  ```

  写成 `import {SfBaseElement} from '../../core/js/smart-base'` 不会生效：构建可以通过，但模块中没有该命名导出，元素无法注册。构建会将包与框架源码叠加，因此相对路径可以解析。共享基础中的 `lit` 及其指令、`smart-base`、`page-language`、`position` 和 `control-spacing` 不会打入组件文件。组件在页面上从[智能组件公共基础](/zh-hans/guide/connection/loader/)取得这些模块。其他导入则会包含在组件文件中。

  样式放在模板旁的 `js/templates/default.css` 中。模板通过 `import './default.css'` 引入，规则声明 `css: true`。构建输出 `<folder>/css/<folder>.css`。样式使用与框架智能组件相同的级联层：外观写入 `@layer sf.components`，状态写入 `@layer sf.states`（见[级联层](/zh-hans/guide/colour/cascade-layers/)）。
- **依赖的修订版本。** 包根目录中的 `framework.lock.json` 锁定框架源码的确切修订版本。包内组件依赖该版本的基类、辅助模块和字段渲染器。组件包只能添加文件，不能替换框架文件。

  ```json
  {
    "schema": "simai.framework.product-package-source-lock.v1",
    "package": "shop",
    "source": {
      "repository": "simai/ui-source",
      "revision": "39688984276b8cce34ef32fbf382f658c6909503"
    }
  }
  ```

  `schema` 必须与示例字符串完全相同，`source.repository` 始终为 `simai/ui-source`，`source.revision` 是构建所选 Framework 发行版的完整源码提交，对应发行记录中的 `build_inputs.source.commit` 字段（见[发行版与发行记录](/zh-hans/guide/connection/delivery/#发行版本与发行记录)；示例中为发行版 `ui-87018fb0417e` 的修订版本）。`package` 可省略；如提供，必须与构建中的包名相同。构建不会读取其他字段。
- **组件规则。** `src/smart/<folder>/rule.js` 只用纯数据声明一条规则 `cl-<folder>`，不包含正则表达式、函数和 `package` 字段：

  ```js
  SF.RuleLoader['cl-catalog'] = {
    tags: ['shop-catalog'],
    type: 'smart',
    mode: 'smart',
    js: true,
    css: true,
    relation: [{name: 'cl-icons'}, {name: 'cl-pagination'}],
  };
  ```

  在 `relation` 中列出组件渲染时用到的所有框架构件：智能组件（例如 `<sf-icon>` 标签对应 `cl-icons`），以及模板中使用其类名的普通组件（例如 `sf-button` 对应 `buttons`，`sf-icon` 类对应 `icons`）。每条规则的名称是发行包 `distr/rule/rule.json` 中的 `name` 字段。若缺少关联，只有页面上已存在相应普通组件时才会加载其样式。在空页面上，包中的按钮将没有样式。

  `sf-build package` 和 `sf-build verify package` 能发现遗漏的关联。对模板中的标签、通过 `createElement` 或 `SF.create` 创建的元素及 `component: {type: …}` 描述，命令会逐项报告缺失的加载规则关联，并给出应添加的关联。如果组件已通过 `SF.Loader.ensureSmartElementLoaded` 自行加载该元素，就不会警告。警告不阻止构建。

  构建会从这些文件生成包的统一规则文件，见[组件包](/zh-hans/guide/connection/loader/)。
- **元素命名。** 新元素使用所有者的前缀，例如 `shop-catalog`，不使用 `sf-catalog`。加载器能够加载包规则中列出的任何标签。只有包规则可以注册不以 `sf-` 开头的标签，框架名称由框架保留。由框架迁移到包中的组件保留 `sf-` 名称（见[组件包（`simai.component-package`）](/zh-hans/guide/standards/map/)），例如 `pro` 中的 `sf-table`、`sf-data-view`、`sf-property-view` 和 `sf-admin-menu`。组件目录与带有所有者前缀的标签同名（如 `acme-counter`），规则以目录命名（`cl-acme-counter`），从而避免与框架规则重名。
- **测试。** `sf-build` 不运行包测试。包在使用前需要在锁定的修订版本和自己的构建产物上运行测试及浏览器验证。构建工作目录中的 `wave-1/overlay`（可用 `--workspace` 和 `--keep-workspace` 保留，见[构建组件包：`sf-build`](#构建组件包-sf-build)）包含框架源码和叠加的包目录 `src/`、`tests/`、`docs/`，包测试与框架测试使用同一套路径。将测试写为 `tests/*.test.mjs` 文件，由 Node.js 内置测试运行器执行。由于 `wave-1/overlay` 的 `tests/` 也包含框架测试，应按通用文件名前缀显式选择包测试：`node --test tests/acme-*.test.mjs`。在同一工作目录运行 `node scripts/sf-contract.mjs build` 检查清单；退出码 0 表示所有清单均符合模式。构建过程中已经为 `wave-1/overlay` 安装依赖，运行测试和 `sf-contract` 时无需再安装。最小的包测试可以只检查清单：

  ```js
  // tests/acme-counter.test.mjs
  import test from 'node:test';
  import assert from 'node:assert/strict';
  import {readFileSync} from 'node:fs';

  test('acme-counter declares its tag', () => {
    const manifest = JSON.parse(readFileSync('src/smart/acme-counter/smart.manifest.json', 'utf8'));
    assert.equal(manifest.custom_element, 'acme-counter');
  });
  ```
- **构建方式。** 框架的 `sf-build` 工具（来自 `ui-builder` 仓库，见[构建组件包：`sf-build`](#构建组件包-sf-build)）将包目录叠加到锁定版本的框架源码上，连续构建两次，两次输出必须逐字节一致。产物位于 `smart/` 目录，包含规则文件 `rule.js`，以及每个组件的 `<folder>/js/<folder>.js` 和可选样式 `<folder>/css/<folder>.css`。相邻的 `.min.js` 和 `.min.css` 是加载器默认使用的压缩版本。构建文件只能通过构建生成，不应手动修改。
- **交付方式。** 产品将构建好的 `smart/` 目录纳入自身发行包，与构建该包所用的框架版本一同交付。没有单独存放构建的仓库，生成文件也不提交到 Git。`pro` 构建随 Larena 发行包交付，也可从同时存放包源码的 `simai/ui-pro` 仓库取得。构建凭据注明它需要的框架版本（见[`pro` 组件包的预构建版本](#pro-组件包的预构建版本)）。在页面上按产品名声明：`SF_BOOT_CONFIG.packages.<name> = {base: '<path>/smart'}`。加载器自动获取 `<base>/rule.js`（见[组件包](/zh-hans/guide/connection/loader/)）。部署脚本根据凭据中的 `package_source.revision`，将 `smart/` 放在带有该修订版本的路径下，再把路径写入页面配置或输出 `SF_BOOT_CONFIG` 的模板，使路径和凭据同步更新。
- **组件包构建凭据。** 每次构建都会提供凭据，项目据此锁定包。格式见下文。
- **许可。** 包组件遵循产品自身的许可证。框架（`ui`）采用 Apache 2.0 许可证（见[设计原则](/zh-hans/guide/introduction/principles/)）。

**组件包构建凭据**是 `package-receipt.json` 文件。标识格式的 `simai.framework.product-package-receipt` 存在 `schema_id` 字段中（不是 `schema`），主版本号存于 `schema_version`。凭据记录构建了什么、基于哪个版本、使用哪些工具，以及构建结果：

| 字段 | 记录内容 |
|:---|:---|
| `package` | 包名称 |
| `loader` | 页面声明方式：`SF_BOOT_CONFIG.packages.<name>.base`、目录 `smart` 和规则文件 `smart/rule.js` |
| `package_source` | 包仓库、修订版本、包目录路径及其 Git 树 |
| `licence` | 包许可 `{ref}` 取自构建修订版本的包目录 `package.json` 中的 `license` 字段，可使用 SPDX 标识符、`LicenseRef-…` 或 SPDX 表达式。`pro` 的值为 `{"ref": "PolyForm-Small-Business-1.0.0 OR PolyForm-Noncommercial-1.0.0 OR LicenseRef-SIMAI-Commercial"}`。包缺少 `package.json`、缺少 `license` 或标为 `UNLICENSED` 时，无法获得凭据 |
| `framework` | 框架源码修订版本及据其构建的 `ui-<revision>` 版本。如果没有对应发布版本，则为 `null` |
| `builder` | 构建工具的修订版本，以及工作树是否干净 |
| `node` | 构建时使用的 Node.js 版本 |
| `output` | 文件总数、文件清单的校验和（`manifest_sha256`）、归档 `package-<name>.tar` 的名称及校验和（`archive_sha256`） |
| `required_files` | 必需文件：规则文件、每个组件的脚本，以及规则声明的样式。各文件均记录 SHA-256 和大小 |
| `inventory` | 组件和规则的数量，以及每个标签对应的规则、目录、JS/CSS 是否存在和关联关系 |
| `package_reference` | 与框架发布版本中包参考资料的核对结果，格式为 `{path, release, status}`。`status` 可为 `agrees`、`absent`、`no-release` 或 `not-checked`。新包尚未被列入框架版本时，`absent` 属于正常情况，构建只会发出警告 |
| `files` | 包中每个文件的 SHA-256 和大小 |
| `claims` | `production_ready: false` 表示凭据并未声明该包已可投入生产 |

只需运行一次 `sf-build package` 即可完成构建并生成凭据：命令构建两次，将生成的 `smart/` 目录、`package-receipt.json` 和确定性归档 `package-<name>.tar` 放入输出目录（见[构建组件包：`sf-build`](#构建组件包-sf-build)）。

注意以下几点：

- 只有通过验证且两次构建逐字节一致时才会生成凭据。
- 使用 `--ui` 时，还会将包与框架发行包核对：每条关联必须指向包或发行包中的规则，包标签不能与框架标签重名。如果存在包参考文件（`distr/core/contracts/packages/<name>.package.json`），它必须与包规则一致。缺少参考文件只会产生警告。
- 项目将框架和包版本一起锁定（见[如何锁定发布版本](/zh-hans/guide/connection/versions/)）。项目记录从凭据中保存的 `package`、`package_source.revision`、`framework.release`、`output.manifest_sha256`（或 `output.archive_sha256`），以及 `required_files` 的校验和。项目检查根据这些值验证服务器提供的文件。
- 要迁移到新框架版本，先发布框架，再将包的 `framework.lock.json` 指向该版本的源码修订。包通过自身测试、重新构建并获得新凭据。

宿主端口及其检查套件、字段渲染器和组合编辑器的基础部分仍归框架维护。产品组件通过框架的公共端口使用数据（见[端口](/zh-hans/guide/smart-components/data/)及[端口与检查套件](/zh-hans/guide/standards/ports/)），因此应用可以按照公开契约实现并验证自己的宿主。

### 构建组件包：`sf-build`

**`sf-build`** 用于构建框架和组件包，位于 `ui-builder` 仓库，包括命令行工具（`bin/sf-build.js`）和 Node API（`libs/api.js`）。命令行只解析参数并调用相同的 API 函数，因此两种调用方式产生相同的结果。

**访问条件。** `ui-builder`、`ui-source` 和 `ui` 发行包均公开并采用 Apache 2.0 许可证。构建包需要前两个仓库的工作副本（见下方“运行条件”）。从 `ui-82fc0ba882ba` 开始，各版本的源码修订均位于 `simai/ui-source`，可使用公开源码构建。更早版本的源码修订保存在私有历史归档中，只有获得框架团队授予的归档访问权限后，才能为这些版本构建包。

`sf-build` 检查包结构、规则、可复现性及构建凭据。组件清单由包自己的测试验证，须符合包标准锁定的 2.5.0 模式，即 `manifest-conforms` 要求，见[组件包（`simai.component-package`）](/zh-hans/guide/standards/map/)。

**命令**

| 命令 | 操作 | 写入 `--out` 的内容 |
|:---|:---|:---|
| `sf-build package` | 基于 `framework.lock.json` 锁定的框架源码修订构建两次，比较产物并生成凭据 | `smart/…`、`package-receipt.json`、`package-<name>.tar` |
| `sf-build framework` | 从 `ui-source` 工作副本构建两次 Core、组件、工具类和智能组件，并比较两次产物 | `core/`、`component/`、`utility/`、`smart/` 和报告 `build-report.json` |
| `sf-build verify package`、`sf-build verify framework` | 仅进行两次构建并比较结果 | 无；可使用 `--workspace` 保留两次构建 |
| `sf-build receipt --report <report.json>` | 根据报告为已经验证的包构建生成凭据 | 指定 `--out` 时与 `sf-build package` 相同 |

`sf-build --help` 列出所有参数。常用参数有 `--config`、`--name`、`--package-root`、`--package-revision`、`--package-repository`、`--ui-source`、`--ui`、`--out`、`--replace-out`、`--workspace`、`--keep-workspace` 和 `--json`。

**配置文件 `sf-build.config.json`**

产品可以在包目录旁或仓库根目录存放 `sf-build.config.json`。配置格式为 `simai.sf-build.config`，模式位于 `ui-builder` 的 `schemas/sf-build.config.v1.schema.json`。下面的示例从 `resources/ui` 目录构建 `acme` 包：

```json
{
  "schema": "simai.sf-build.config.v1",
  "package": { "name": "acme", "kind": "components", "path": "resources/ui" },
  "framework": { "source": "../ui-source" },
  "out": "public/vendor/acme-ui"
}
```

| 字段 | 必填 | 作用 |
|:---|:---|:---|
| `schema` | 是 | 带版本标记的格式名 `simai.sf-build.config`，如示例所示（见[名称与版本](/zh-hans/guide/standards/map/)） |
| `package.name` | 是 | `SF_BOOT_CONFIG.packages` 中的键和规则文件注册的名称。使用小写拉丁字母、数字和连字符，以字母开头 |
| `package.kind` | 是 | 包类型，`components` 表示组件包 |
| `package.path` | 否 | 包目录，内含 `framework.lock.json` 和 `src/smart/<folder>/`。默认为配置文件所在目录 |
| `package.revision` | 否 | 要构建的包仓库提交，默认为 `HEAD`。构建仅读取已提交的文件 |
| `package.repository` | 否 | 写入凭据的仓库标识，例如 `simai/acme`。默认从 GitHub 上的 `origin` 远端推导 |
| `framework.source` | 否 | 包含包的 `framework.lock.json` 所锁定修订版本的 `ui-source` 工作副本 |
| `framework.ui` | 否 | `ui` 工作副本。凭据会注明从锁定源码修订构建的框架版本，并据此检查包。构建通过工作树中的发布记录查找版本，因此副本应位于已包含该记录的提交，即当前 `main` 分支（见[版本与发布记录](/zh-hans/guide/connection/delivery/)） |
| `out` | 否 | 输出目录 |
| `workspace` | 否 | 两次构建使用的全新目录，每次运行都须使用新路径。它必须位于 `ui-builder`、包仓库和 `ui-source` 之外。默认使用临时目录 |

配置文件遵循以下规则：

- 模式只接受规定的字段。包含多余字段的配置文件会被拒绝。
- 相对路径以配置文件所在目录为基准。
- 命令行或 API 参数优先于环境变量（`SF_BUILD_UI_SOURCE`、`SF_BUILD_UI`），环境变量优先于文件。因此构建服务器可以指定本机工作副本而无需修改配置文件。
- 如果省略 `--config`，`package` 和 `verify package` 会使用当前目录中已有的 `sf-build.config.json`。

**输出目录 `--out`**

`--out`（或配置字段 `out`）指定产物的输出目录。构建组件包时会写入：

- `smart/`：已构建的组件（`smart/<folder>/js/<folder>.js`、`smart/<folder>/css/<folder>.css`）和规则文件 `smart/rule.js`。页面将此目录声明为 `SF_BOOT_CONFIG.packages.<name>.base`，见[组件包](/zh-hans/guide/connection/loader/)。
- `package-receipt.json`：组件包构建凭据，见[产品组件包](#产品组件包)。
- `package-<name>.tar`：同一构建的确定性归档。

输出目录规则：

- 先在相邻的临时目录生成产物，再根据凭据中的校验和复核。验证通过后，产物才会替换 `--out`。
- 只有显式使用 `--replace-out`，且非空的 `--out` 中存在 `sf-build` 自行生成的文件（`package-receipt.json` 或 `build-report.json`），才会替换该目录。工具不会删除并非由自身创建的目录。
- `--out` 不能包含构建工具、包目录或 `ui-source` 工作副本，也不能位于构建工作目录内。
- `--workspace` 必须是尚不存在的目录，位于 `ui-builder`、整个包仓库和 `ui-source` 之外。指定包仓库内的路径（例如源码旁的 `build/`）会得到退出码 `2`（`USAGE`）和错误消息 `workspace root must be outside the builder, the package repository and ui-source`。
- `sf-build package` 要求提供 `--out` 或 `--workspace`。省略 `--out` 时，构建和凭据保留在工作目录中。
- 成功将结果写入 `--out` 后，临时工作目录会被删除。发生错误时则会保留，供排查问题。

**`--json` 输出**

指定 `--json` 时，命令向标准输出写入一个格式为 `simai.sf-build.result` 的 JSON 文档。Node API 返回相同对象。省略 `--json` 时，命令将进度写入标准错误，并在结束时输出简短结果。

| 字段 | 对调用方的含义 |
|:---|:---|
| `status` | `PASS` 或 `FAIL`，是判断是否成功的唯一依据 |
| `exit_code` | 退出码（见下表） |
| `error` | 成功时为 `null`，失败时为包含原因的 `{code, message}` |
| `out.runtime` | `<out>/smart` 的路径，产品将其作为 `SF_BOOT_CONFIG.packages.<name>.base` 提供 |
| `out.receipt` | `<out>/package-receipt.json` 的路径，产品据此锁定版本 |
| `out.archive` | `package-<name>.tar` 的路径 |
| `output.manifest_sha256`、`output.archive_sha256` | 文件清单和归档的校验和，与凭据一致 |
| `framework.release` | 从锁定修订构建的框架发布版本；无法确定时为 `null` |
| `package_reference` | 与发行包中组件包参考资料的核对结果，见[组件包](/zh-hans/guide/connection/loader/) |
| `warnings` | 未阻止构建的警告 |

**退出码**

| 代码 | 结果 | `error.code` |
|:---|:---|:---|
| `0` | 构建成功，两次产物一致，已生成凭据并写入结果 | — |
| `1` | 构建失败，或两次构建结果不同 | `BUILD_FAILED`、`NOT_REPRODUCIBLE`、`OUTPUT_MISMATCH` |
| `2` | 参数、配置文件或输出目录有误 | `USAGE`、`CONFIG_INVALID`、`KIND_NOT_SUPPORTED`、`OUT_CONFLICT`、`WORKSPACE_CONFLICT` |
| `3` | 包与框架版本不一致，拒绝生成凭据 | `RECEIPT_REFUSED` |
| `4` | 环境不满足要求 | `UNSUPPORTED_NODE`、`TOOL_MISSING`、`BUILDER_NOT_A_CHECKOUT` |

**Node API**

模块 `<ui-builder>/libs/api.js` 导出 `buildPackage`、`verifyPackage`、`buildFramework`、`verifyFramework`、`writeReceipt`、`loadConfig`、`validateConfig`，以及 `EXIT_CODES`、`RESULT_SCHEMA` 和 `SfBuildError`。参数名使用命令行选项的驼峰写法：`packageRoot`、`packageRevision`、`packageRepository`、`uiSource`、`ui`、`out`、`replaceOut`、`workspace`、`keepWorkspace`。另有 `config`、`cwd`（相对路径的基准目录）、`env` 和 `onProgress(message)`。下面的示例从产品的 Node.js 构建脚本（ES 模块 `build-ui.mjs`）中构建包：

```js
import sfBuild from '/path/to/ui-builder/libs/api.js';

const result = await sfBuild.buildPackage({
  config: 'sf-build.config.json',
  out: 'public/vendor/acme-ui',
  replaceOut: true,
  onProgress: (message) => console.error(message),
});

if (result.status !== 'PASS') {
  throw new Error(`${result.error.code}: ${result.error.message}`);
}
```

遇到预期中的失败（构建失败、凭据被拒绝或参数无效）时，函数不会抛出异常。它返回 `status: "FAIL"` 的对象，因此产品的构建脚本需要检查 `status`。

**从产品构建流程调用 `sf-build`**

可以通过两种方式调用 `sf-build`：

- 从构建脚本进入含有 `sf-build.config.json` 的目录，运行 `node <ui-builder>/bin/sf-build.js package --replace-out --json`，再将标准输出解析为 JSON。
- 从 Node.js 代码调用 `buildPackage`，如上例所示。

构建成功后，产品将 `out.runtime` 目录与凭据指定的框架版本一起提供给页面，作为 `SF_BOOT_CONFIG.packages.<name>.base`，同时锁定凭据 `out.receipt` 和框架版本（见[如何锁定发布版本](/zh-hans/guide/connection/versions/)）。

**运行条件**

- 从 `ui-builder` 仓库的工作副本运行 `sf-build`。可以使用 `git clone` 获取或使用已有的本地副本，并先通过 `yarn install --frozen-lockfile` 安装依赖。工具会将构建器的提交写入每份报告；副本缺少 `.git` 时会返回 `BUILDER_NOT_A_CHECKOUT`。
- 构建器也要像框架一样锁定版本。框架发布记录的 `build_inputs.builder.commit` 给出所用的 `ui-builder` 提交（见[版本与发布记录](/zh-hans/guide/connection/delivery/)）。为该框架版本构建包时，应使用同一提交或更新的提交。凭据的 `builder` 字段记录具体提交。
- 需要 Node.js 20.19.0 或更高版本，以及 `git`。
- `package` 和 `receipt` 命令依靠 `python3` 生成凭据。
- 构建包需要包含 `framework.lock.json` 所锁定修订版本的 `ui-source` 工作副本，可使用 `--ui-source`、`SF_BUILD_UI_SOURCE` 或 `framework.source` 指定。
- 两次构建都会重新安装构建器锁定的依赖，因此需要 Yarn 缓存或网络连接。

#### 主题包

除了组件包，`sf-build` 还能为站点或产品构建自定义配色的主题包，使用与框架自身相同的计算方式。主题包目录包含两个文件：

- `framework.lock.json`：锁定提供主题规则的 `ui-source` 修订版本，方式与组件包相同。
- `theme.json`：包含 `{"schema": "simai.framework.theme-source", "schema_version": 1}`，以及 `color`（`#rgb` 或 `#rrggbb`）或一对 `hue`、`chroma`。可选的 `selector` 默认为 `:root`，`palettes` 则为特定调色板（`primary`、`secondary`、`tertiary`、`neutral`、`error`、`warning`、`success`、`info`）指定自定义 `{hue, chroma}`。

```json
{"schema": "simai.framework.theme-source", "schema_version": 1, "color": "#2e7d32", "selector": ":root"}
```

构建调用锁定版本的 `src/core/js/theme-palette.js`，与[品牌颜色字段](/zh-hans/smart/forms/color/)使用相同的算法。运行两次并逐字节比较，向 `--out` 写入：

| 文件 | 内容 |
|:---|:---|
| `theme/theme.css` | 位于 `selector` 下的一条主题变量规则 |
| `theme/theme.json` | 完整主题，包含所有调色板及其色调 |
| `theme-receipt.json` | `simai.framework.theme-receipt` 格式的凭据，记录构建输入及文件哈希 |

```bash
node <ui-builder>/bin/sf-build.js package --kind theme \
  --package-root brand-theme --package-revision <commit> \
  --ui-source <ui-source> --out build/brand-theme --json
```

通过 `--kind theme` 或 `sf-build.config.json` 中的 `package.kind: "theme"` 指定包类型。项目在 `core.css` 之后引入 `theme/theme.css`。

#### `pro` 组件包的预构建版本

`pro` 的每次构建都会作为公开仓库 [`simai/ui-pro`](https://github.com/simai/ui-pro/releases) 的发布版本交付，名称由 `pro-` 加包提交的前 12 个字符组成。每个版本有三个文件：归档 `package-pro.tar`、其 SHA-256 文件 `package-pro.tar.sha256` 和凭据 `package-receipt.json`。凭据指定兼容的框架版本。应选择凭据中 `framework.release` 与项目版本一致的构建，并从该版本获取包：

```bash
commit=cfaab360bb397013e3eadec139b60b9d9b9f14e4
tag="pro-${commit:0:12}"
gh release download "$tag" --repo simai/ui-pro \
  --pattern 'package-pro.tar*' --pattern package-receipt.json
shasum -a 256 -c package-pro.tar.sha256
mkdir -p "public/assets/pro/$commit"
tar -xf package-pro.tar -C "public/assets/pro/$commit"
```

未安装 `gh` 时，可通过 `https://github.com/simai/ui-pro/releases/download/<release>/<file>` 下载相同文件。归档解压为 `smart/` 目录，在页面上声明其地址：`SF_BOOT_CONFIG.packages.pro = {base: '/assets/pro/<package-commit>/smart'}`。如果 SHA-256 不匹配，不应解压归档。

在相同运行条件下，通过 `sf-build package` 可以从源码复现相同的构建：归档逐字节相同，其 SHA-256 与已发布的一致。需要三个锁定在指定修订版本的公开仓库：`simai/ui-builder`（构建器，依赖安装和命令见其 [README](https://github.com/simai/ui-builder#using-sf-build-in-a-product)）、`simai/ui-source`（Framework 源码，修订版本由包的 `components/framework.lock.json` 锁定，本发行版为 `39688984276b8cce34ef32fbf382f658c6909503`）和 `simai/ui-pro`（包源码）。
以下复现示例针对发行版 `ui-87018fb0417e`；`<ui-builder>`、`<ui-source>` 和 `<ui>` 为工作副本路径，`<ui>` 位于当前 `main` 分支。

1. **构建。** 包目录是 `simai/ui-pro` 仓库的 `components`。修订版本是为该框架版本构建的包提交，即最后一次修改 `components` 目录的提交，见凭据字段 `package_source.revision`（参见[版本与发布记录](/zh-hans/guide/connection/delivery/)）：

   将构建器切换到构建该包的提交（见包凭据中的构建器字段）；它可能比构建 Framework 发行版的构建器更新。对于本包，运行 `git -C <ui-builder> checkout 3a4debeb5d0aed2d64b2f7821e8b8f5c522e76bc`。

   ```bash
   git clone https://github.com/simai/ui-pro.git
   git -C ui-pro checkout cfaab360bb397013e3eadec139b60b9d9b9f14e4
   node <ui-builder>/bin/sf-build.js package --name pro \
     --package-root ui-pro/components \
     --package-revision cfaab360bb397013e3eadec139b60b9d9b9f14e4 \
     --package-repository simai/ui-pro \
     --ui-source <ui-source> --ui <ui> --out build/pro --json
   ```

2. **检查凭据。** 命令应返回退出码 `0` 和 `status: "PASS"`。
   在 `build/pro/package-receipt.json` 中，`framework.release` 应为 `ui-87018fb0417e`，`package_source.revision` 应等于第 1 步的提交，`package_reference.status` 应为 `agrees`。
3. **引入。** 将 `build/pro/smart` 放入项目的公开目录，路径包含包提交，例如 `public/assets/pro/cfaab360bb397013e3eadec139b60b9d9b9f14e4/smart/`。在 `core.js` 之前声明：

   ```js
   window.SF_BOOT_CONFIG = {
     packages: {pro: {base: '/assets/pro/cfaab360bb397013e3eadec139b60b9d9b9f14e4/smart'}},
   };
   ```

   将此次构建凭据的 `output.manifest_sha256` 写入项目锁文件（见[版本](/zh-hans/guide/connection/versions/)）。

## Loader

**加载器（Loader）**是随 `core.js` 引入的 Core 模块，无需单独引入加载器脚本。启动后通过 `SF.Loader` 访问，负责三个任务：

- 按发行包的加载规则在页面上查找工具类、组件类和智能组件标签。
- 只加载所需模块，默认使用压缩版本。`sf-button` 类会加载按钮组件；`<sf-button>` 标签会加载智能按钮、依赖及智能组件公共基础。
- 监控页面，加载后来出现的内容，例如服务端响应后添加的组件。

加载器从 `core.js` 之前设置的全局变量 `window.sfPath` 取得文件路径（发行包中的 `distr/` 目录）；未设置时根据核心脚本地址推导。智能组件取自 `<sfPath>/smart/`。通过 `window.SF_BOOT_CONFIG` 配置加载行为并声明组件包，例如[产品组件包](#产品组件包)。全部设置和默认值见[全局设置](/zh-hans/guide/connection/project-setup/)，模块发现与加载过程见[加载器的工作方式](/zh-hans/guide/connection/loader/)，包声明见[组件包](/zh-hans/guide/connection/loader/)。

## 文档

**文档站点**（`ui-doc`）提供指南和三套参考文档：工具类、组件及智能组件。指南讲解原理，参考文档列出准确的类名、配置项和事件。文档与特定发行版本绑定，并检查页面与代码是否保持同步。站点为 AI 提供机器可读索引 `ai.json` 和各页的 Markdown 版本。
