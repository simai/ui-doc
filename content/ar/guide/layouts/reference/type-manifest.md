---
title: "بيان النوع"
description: "يحدد نوع البيان العقد المشترك من خلال التحقق من الصحة والتقديم والتحرير والتوثيق وأدوات الذكاء الاصطناعي."
---

# بيان النوع

يحدد نوع البيان (`simai.composition.type-manifest`) العقد المستخدم من قبل المدقق، والعارض، والمحرر، والوثائق، وأدوات الذكاء الاصطناعي.

```json
{
  "schema": "simai.composition.type-manifest",
  "schema_version": 1,
  "type": "project.product-grid",
  "version": "1.0.0",
  "category": "component",
  "mode": "composite",
  "profiles": ["ui-layout"],
  "data_schema": {"type": "object"},
  "props_schema": {"type": "object"},
  "presentation": {"views": ["default"], "presets": ["cards"], "modifiers": []},
  "slots": {"items": {"min": 0, "max": 100}},
  "renderer": {"kind": "registered", "name": "project.product-grid"},
  "assets": ["project/product-grid"],
  "capabilities": []
}
```

- `schema` هو `simai.composition.type-manifest` مع `"schema_version": 1`. يقبل نوع التسجيل أيضًا المعرف القديم `simai.composition.type-manifest.v1`.
- `category` هو `layout` أو `content` أو `component` أو `smart`. تستخدم الفتحات الصنف لتحديد الأطفال الذين يقبلونهم.
- `mode` هو `leaf` أو `composite`.
- يسرد `profiles` ملفات تعريف المستند التي تسمح بالنوع.
- `data_schema` و `props_schema` هي مخططات مغلقة للبيانات والإعدادات.
- يسرد `presentation` وجهات النظر المسموح بها والإعدادات المسبقة والمعدّلات.
- `renderer.kind` هو `builtin` لمقدم العرض المضمن في الإطار، أو `registered` لمقدم العرض المزود من خلال السجل، أو `custom-element` لعلامة المكوّن الذكي.
- `assets` يسرد الموارد لتحميل مع نوع.

المثال مختصر. يحدد البيان الكامل البيانات الكاملة ومخططات الإعدادات والقيود المفروضة على أنواع الأطفال.
