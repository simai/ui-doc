---
title: "属性类型示例集"
description: "在同一页中比较 SF.fieldRenderers 支持的各种属性类型及其变体，查看它们在只读和编辑状态下的呈现方式。"
---

# 属性类型示例集

记录详情卡、表格、Larena 的站点设置以及其他产品中的表单都使用同一套[按属性类型渲染字段的工具](/zh-hans/guide/smart-components/field-renderers/)。本页并排展示每种类型及其变体的只读视图和编辑控件。示例列表从注册表 `SF.fieldRenderers.registry` 生成，因此新版本增加的类型会自动出现在这里。

## 所有类型

打开“只读”开关可以查看字段禁止修改时的外观。字段通过 `setFieldValue` 将修改提交给宿主页面，表格下方会显示宿主收到的内容。

:::example {id="guide/property-types/gallery" label="所有类型"}
:::

## 如何阅读示例

- **类型**列显示名称和 `propertyType` 代码，点号后是变体 `variant`。
- **查看**列通过 `renderViewField` 显示记录卡片中的值。空值使用页面指定的占位横线。
- **编辑**列通过 `renderEditField` 生成尺寸档位为 `1/2` 的字段控件。选择记录的字段（`user`、`record`、`relation`）从宿主取得候选项短列表，`lookup` 则从 `options` 读取选项。
- 示例中的文件仅供查看。宿主可以通过 `startFieldUpload` 和 `getFieldUploads` 启用上传。

各类型接受的输入和返回的结果见[各类型的值](/zh-hans/guide/smart-components/field-renderers/#各类型的值)和[宿主与修改](/zh-hans/guide/smart-components/field-renderers/#宿主与修改)。
