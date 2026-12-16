---
title: "إخفاء المحتوى بصريًا"
description: "إخفاء النص بصريا مع الاحتفاظ به متاحًا لقارئات الشاشة، أو استعادته للعرض."
---

# إخفاء المحتوى بصريًا

يخفي `sr-only` عنصرًا بصريًا مع الاحتفاظ به في شجرة إمكانية الوصول حتى تتمكن قارئات الشاشة من قراءته. `not-sr-only` يستعيد عرضه العادي. استخدم هذه الأصناف لعلامات زر الأيقونة، وعناوين الأقسام المتميزة بصريًا، والتعليمات لمستخدمي قارئ الشاشة.

## مثال

يعرض الزر الأول فقط " — ". النص "إغلاق النافذة" مخفي بصريًا باستخدام `sr-only`. الزر الثاني يستعيد نفس النص مع `not-sr-only`.

:::example {id="utilities/interactivity/sr-only" label="sr-only وnot-sr-only"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `sr-only` | `position: absolute !important; width: var(--sf-px) !important; height: var(--sf-px) !important; padding: 0 !important; margin: calc(-1 * var(--sf-px)) !important; overflow: hidden !important; clip-path: inset(50%) !important; white-space: nowrap !important; border-width: 0 !important` | — |
| `not-sr-only` | `position: static !important; width: auto !important; height: auto !important; padding: 0 !important; margin: 0 !important; overflow: visible !important; clip-path: none !important; white-space: normal !important` | — |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ لا توجد بادئات للحالات.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-px` | `1px` |

## الاستخدام

`sr-only` يتقلص العنصر إلى بكسل واحد، مقاطع محتوياته، ويزيلها من التدفق بحيث يستغرق أي مساحة. يبقى العنصر في DOM وترتيب القراءة.

```html
<button type="button">
  <span aria-hidden="true">×</span>
  <span class="sr-only">إغلاق النافذة</span>
</button>
```

`not-sr-only` يعكس `sr-only` على نفس العنصر، بما في ذلك عندما ينطبق قالب مشترك `sr-only`.

| مهمة | الصنف |
|:--- |:--- |
| إخفاء النص بصريا وإبقائه متاحا لقارئات الشاشة | `sr-only` |
| إخفاء المحتوى من الجميع | [`hidden`](/ar/utilities/layout/display/) أو السمة `hidden` |
| إبقاء المحتوى مرئيًا ولكن إخفائه عن قارئات الشاشة | السمة `aria-hidden="true"` |

## القيود

- لا تحتوي هذه العائلة على بادئات نقطة توقف أو حالة، بما في ذلك `focus:not-sr-only`. استخدم قاعدة `:focus` مخصصة لرابط "تخطي إلى المحتوى" الذي يظهر عند التركيز.
- تجنب إخفاء العناصر التي يمكن للمستخدمين الوصول إليها باستخدام علامة التبويب. سينتقل التركيز إلى عنصر غير مرئي.
- تظل التسمية مع `sr-only` مخفية بصريًا داخل `sf-button`. إعلانها `position: absolute !important` له الأسبقية على إعلان `position: relative` العادي في `.sf-button > *`. لا يزال الملصق يسمي الزر لقارئات الشاشة. إذا لم يكن للزر تسمية نصية، فامنحه اسمًا يمكن الوصول إليه باستخدام `aria-label`.

## انظر أيضًا

- [عرض العنصر](/ar/utilities/layout/display/)
- [رؤية العنصر](/ar/utilities/layout/visibility/)
- [التركيز](/ar/guide/size-and-type/focus/)
