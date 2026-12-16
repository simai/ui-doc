---
title: "工具类如何加载"
description: "Loader 自动识别标记中的类，只加载页面需要的工具模块。"
---

# 工具类如何加载

Loader 会自动识别标记中的工具类，并加载相应模块。本节介绍与工具类有关的机制；Loader 的完整工作流程见[Loader 的工作原理](/zh-hans/guide/connection/loader/)。

## 按需加载

各工具类家族按生效条件拆分成**模块**。通常，无条件的类、各个断点和各个状态都有独立模块。例如，内边距包含 `padding/default`、`padding/sm` 到 `padding/xxl`。发行包中的模块路径类似 `utility/padding/md/css/md.css`，同一目录下还有压缩版 `md.min.css`。Loader 默认使用压缩版。设置 `SF_BOOT_CONFIG.minified = false`、在网址中添加 `?sf-debug` 或在 `<html>` 上设置 `data-sf-debug`，即可在调试时使用可读版本。详见[Loader 的工作原理](/zh-hans/guide/connection/loader/)。

Loader 将 `class` 属性拆成单个类名，逐一匹配模块规则。例如，发现 `md:p-x-4` 就加载 `padding/md`；没有匹配项就不加载。页面载入后，Loader 会继续监测标记，因此脚本随后添加的类也能被识别。

模块按固定顺序加载：无条件、`sm`、`md`、`lg`、`xl`、`xxl`，再依次是 `hover`、`focus`、`focus-visible`、`active`。较宽断点的规则会覆盖较窄断点的规则，状态规则则覆盖基础值。

所有工具类都位于 `sf.utilities` 层叠层。它与组件规则的优先关系见[工具类与组件](/zh-hans/guide/utilities/utilities-and-components/#何时使用工具类或组件)。

## 精确匹配

每个模块只识别一个**有限的类名集合**。框架在构建时从样式表中提取实际存在的名称，无须根据前缀推测。拼写错误或不存在的取值（例如 `gap-999` 或 `flex-invalid`）不会触发无用的模块加载，相应的类也不会生效。

使用前请到参考手册中查找完整类名。即使一个名称符合常见命名模式，也不能据此认定它存在。

## 兼容性

框架为不再作为首选名称的类保留一段兼容期。有关弃用提示和移除流程，见[变更生命周期](/zh-hans/guide/connection/change-lifecycle/)。

Loader 为少数工具模块保留了别名。例如，旧模块 `column-gap/*`（从 `column-gap/default` 到 `column-gap/xxl`）现在会加载对应的 `gap/*` 模块。别名仅影响文件选择；可用的类名仍须以工具类参考页为准。生产构建使用固定资源清单时，Loader 直接按清单选取文件，不解析别名。

迁移旧名称时：

1. 在工具类参考页找到推荐的名称。
2. 替换旧名称，确认所需模块已加载。
3. 分别检查无条件样式、不同屏幕宽度以及两种书写方向下的效果。

## 完整工具类包

发行包还包含完整样式表 `core/css/utility.full.css`。它适用于 Loader 无法运行的环境，例如不支持 JavaScript 的页面。常规页面由 Loader 按需加载即可。

**另请参阅：** [Loader 的工作原理](/zh-hans/guide/connection/loader/)介绍 Loader 和发行包；[变更生命周期](/zh-hans/guide/connection/change-lifecycle/)说明兼容与升级；[工具类与组件](/zh-hans/guide/utilities/utilities-and-components/#何时使用工具类或组件)说明工具类所在的层叠层。
