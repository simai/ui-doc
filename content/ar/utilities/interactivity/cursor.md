---
title: "مؤشّر الفأرة"
description: "اضبط مؤشر الماوس على عنصر للإشارة إلى إجراءات مثل النقر أو الانتظار أو السحب أو تغيير الحجم أو للإشارة إلى إجراء غير متوفر."
---

# مؤشّر الفأرة

`cursor-*` فئات تعيين الخاصية `cursor`، التي تتحكم في مؤشر الماوس على عنصر. استخدمها عندما لا تشير العلامة وحدها إلى أن العنصر قابل للنقر أو قابل للسحب أو قابل للتحجيم أو غير متوفر مؤقتًا.

## مثال

### الإجراءات والحالات

مرر فوق بلاطة لرؤية المؤشر الذي تحدده فئته.

:::example {id="utilities/interactivity/cursor" label="مؤشّرات الإجراءات والحالات"}
:::

### تغيير الحجم

استخدم هذه المؤشرات على الحواف القابلة للسحب والزوايا والفواصل بين الأعمدة أو الصفوف.

:::example {id="utilities/interactivity/cursor-resize" label="مؤشّرات تغيير الحجم"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `cursor-{value}` | `cursor: {value}` | `auto`, `default`, `pointer`, `wait`, `text`, `move`, `help`, `progress`, `crosshair`, `cell`, `alias`, `copy` |
| `cursor-grab` | `cursor: -webkit-grab; cursor: grab` | — |
| `cursor-grabbing` | `cursor: -webkit-grabbing; cursor: grabbing` | — |
| `cursor-not-allowed` | `cursor: not-allowed` | — |
| `cursor-no-drop` | `cursor: no-drop` | — |
| `cursor-context-menu` | `cursor: context-menu` | — |
| `cursor-zoom-in` | `cursor: -webkit-zoom-in; cursor: zoom-in` | — |
| `cursor-zoom-out` | `cursor: -webkit-zoom-out; cursor: zoom-out` | — |
| `cursor-all-scroll` | `cursor: all-scroll` | — |
| `cursor-{value}-resize` | `cursor: {value}-resize` | `w`, `n`, `ew`, `ns`, `ne`, `nw`, `se`, `sw`, `nesw`, `nwse`, `col`, `row` |
| `cursor-e-resize` | `cursor: e-resize` | — |
| `cursor-s-resize` | `cursor: s-resize` | — |
| `cursor-vertical-text` | `cursor: vertical-text` | — |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ لا توجد بادئات للحالات.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

| الصنف | متى |
|:--- |:--- |
| `cursor-pointer` | عنصر قابل للنقر بخلاف رابط أو زر |
| `cursor-not-allowed` | الإجراء غير متوفر حاليا |
| `cursor-wait`, `cursor-progress` | جاري التحميل. مع `progress`، تظل الواجهة تفاعلية. |
| `cursor-grab`, `cursor-grabbing` | يمكن سحب عنصر. استخدم المؤشر الثاني أثناء السحب. |
| `cursor-move` | يمكن أن يتحرك العنصر في أي اتجاه |
| `cursor-text` | يمكن اختيار النص أو تحريره |
| `cursor-help` | المساعدة متاحة للعنصر |
| `cursor-zoom-in`, `cursor-zoom-out` | انقر لتكبير الصورة أو إخراجها |
| `cursor-col-resize`, `cursor-row-resize` | مقسم عمود أو صف |
| `cursor-{direction}-resize` | حافة قابلة للسحب أو الزاوية: `n`، `e`، `s`، `w`، `ne`، `nw`، `se`، `sw`، `ew`، `ns`، `nesw`، أو `nwse` |

```html
<div role="button" tabindex="0" class="cursor-pointer">فتح البطاقة</div>
<img src="photo.jpg" alt="صورة المنتج" class="cursor-zoom-in">
```

الطبقة الأساسية Framework تحدد بالفعل مؤشر اليد للروابط مع `href` والأزرار الممكّنة. الزر مع صنف `cursor-*` يستخدم المؤشر من تلك الصنف.

## القيود

- يعرض الماوس أو القلم فقط مؤشر. على شاشة تعمل باللمس، لا تقدم الصنف أي ملاحظات مرئية. تقديم إشارة أخرى للمعلومات التي يحتاجها جميع المستخدمين.
- `cursor-not-allowed` يغير المؤشر ولكن لا يزال يسمح بالنقرات. أضف `disabled` أو معالج لا يتخذ أي إجراء.
- العنصر الذي يتجاهل [أحداث المؤشّر](/ar/utilities/forms/pointer-events/) لا يعرض المؤشر الخاص به.
- هذه العائلة ليس لديها نقطة توقف أو بادئات الدولة.

## انظر أيضًا

- [أحداث المؤشّر](/ar/utilities/forms/pointer-events/)
- [تحديد النصّ](/ar/utilities/interactivity/user-select/)
- [تغيير الحجم](/ar/utilities/forms/resize/)
