---
title: "عرض الفاصل"
description: "ارسم خطوطًا بين العناصر المجاورة في قائمة أو صف واضبط عرضها."
---

# عرض الفاصل

تطبيق `divider-y-{n}` أو `divider-x-{n}` على حاوية لرسم خطوط بين العناصر الأبناء المجاورين. استخدم `divider-y-*` بين العناصر في عمود و `divider-x-*` بين العناصر في صف واحد. في القوائم أو القوائم أو مجموعات الأزرار، يحفظ هذا إضافة حدود إلى العناصر الفردية.

## مثال

### بين عناصر العمود

تعرض كل قائمة صنف عرض الحاوية الخاصة بها أسفلها. تحدد صنف `divider-outline` اللون.

:::example {id="utilities/divider/divider-width" label="divider-y-1 … divider-y-4"}
:::

### بين عناصر الصفّ

:::example {id="utilities/divider/divider-width-x" label="divider-x-1 … divider-x-4"}
:::

### عكس الترتيب

في حاوية ذات ترتيب معكوس (`flex-col-reverse`)، يظهر الخط على الجانب الخطأ، تاركًا خطًا إضافيًا فوق العنصر العلوي. استخدم `divider-y-reverse` لتحريك الخطوط إلى الجانب الآخر.

:::example {id="utilities/divider/divider-width-reverse" label="divider-y-reverse"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `divide-x-1` (`.divide-x-1 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-line--border) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-line--border) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-1` (`.divide-y-1 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-line--border) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-line--border) * var(--sf-divide-y-reverse))` | — |
| `divide-x-2` (`.divide-x-2 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-line--indicator) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-line--indicator) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-2` (`.divide-y-2 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-line--indicator) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-line--indicator) * var(--sf-divide-y-reverse))` | — |
| `divide-x-3` (`.divide-x-3 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-a4) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-a4) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-3` (`.divide-y-3 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-a4) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-a4) * var(--sf-divide-y-reverse))` | — |
| `divide-x-4` (`.divide-x-4 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-a8) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-a8) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-4` (`.divide-y-4 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-a8) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-a8) * var(--sf-divide-y-reverse))` | — |
| `divide-x-0` (`.divide-x-0 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse:0; border-inline-end-width: calc(var(--sf-0) * var(--sf-divide-x-reverse)); border-inline-start-width: calc(var(--sf-0) * (1 - var(--sf-divide-x-reverse)))` | — |
| `divide-y-0` (`.divide-y-0 > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse:0; border-top-width: calc(var(--sf-0) * (1 - var(--sf-divide-y-reverse))); border-bottom-width: calc(var(--sf-0) * var(--sf-divide-y-reverse))` | — |
| `divide-y-reverse` (`.divide-y-reverse > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-y-reverse: 1` | — |
| `divide-x-reverse` (`.divide-x-reverse > :not([hidden]) ~ :not([hidden])`) | `--sf-divide-x-reverse: 1` | — |

للاطّلاع على الأسماء القديمة وبدائلها، انظر [أسماء الأصناف السابقة](/ar/guide/connection/updating/#أسماء-الأصناف-السابقة).

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ لا توجد بادئات للحالات.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a4` | `0.25rem` |
| `--sf-a8` | `0.5rem` |
| `--sf-0` | `0` |

## الاستخدام

### المقياس

| الصنف | العرض في `1rem = 16px` |
|:--- |:--- |
| `divider-y-1`, `divider-x-1` | 1px |
| `divider-y-2`, `divider-x-2` | 2px و |
| `divider-y-3`, `divider-x-3` | 4px و |
| `divider-y-4`, `divider-x-4` | 8px 8 بكسل |

### موضع الخطّ

كل طفل مرئي بعد الأول يحصل على حدود في الجزء العلوي ل `divider-y-*` أو في بداية مضمنة ل `divider-x-*`. يتم تخطي العناصر الأبناء مع السمة `hidden`. استخدم `divider-y-reverse` أو `divider-x-reverse` لوضع الحدود في أسفل أو نهاية مضمنة، على التوالي.

```html
<ul class="flex flex-col divider-y-1 divider-outline-variant">
  <li class="p-y-2">الملف الشخصي</li>
  <li class="p-y-2">الإشعارات</li>
  <li class="p-y-2">الأمان</li>
</ul>
```

### اللون والنمط

افتراضياً السطر يستخدم لون النص. استخدم فئات [لون مقسم](/ar/utilities/divider/divider-color/) للون و [نمط المفرق](/ar/utilities/divider/divider-style/) لنمط السطر.

كل صنف لديها أيضا اسم مستعار `divide-`. على سبيل المثال، `divide-y-1` يعادل `divider-y-1`. استخدم `divider-` في الترميز.

### صنفا divider وdivider-none في Core

فئتين تشغيل أو إيقاف تشغيل فواصل دون عرض منفصل وفئات اللون. مثل فئات المقياس، يذهبون على الحاوية وتؤثر على كل طفل مرئي بعد الأول.

| الصنف | CSS للعناصر بعد الأول |
|:--- |:--- |
| `divider` | `border: var(--sf-px) var(--sf-outline-variant) solid` |
| `divider-none` | `border-width: var(--sf-0)` |

`divider` يرسم خط بكسل واحد في لون حافة السطح. `divider-none` يزيل عرض الحدود العنصر، وإزالة الفواصل. لا تحتوي هذه الأصناف على بادئات أو بادئات عرض.

```html
<ul class="flex flex-col divider">
  <li class="p-y-2">الملف الشخصي</li>
  <li class="p-y-2">الإشعارات</li>
</ul>
```

## القيود

- في هذا الإصدار، `divider-y-0` و `divider-x-0` رسم خط في عرض المتصفح المتوسط (حوالي 3px) لأن قيمة unitless ولدت غير صالحة. استخدام `divider-none` لإزالة الخطوط.
- ترسم الصنف الأساسية `divider` حدودًا 1px على كل جانب من كل عنصر بعد الأول. للخط فقط بين العناصر، استخدم `divider-y-1` أو `divider-x-1` مع صنف ألوان.
- يتم حساب المقسم حسب حجم العنصر.
- هذه العائلة ليس لديها نقطة توقف أو بادئات الدولة.

## انظر أيضًا

- [لون الفاصل](/ar/utilities/divider/divider-color/)
- [نمط الفاصل](/ar/utilities/divider/divider-style/)
- [عتامة الفاصل](/ar/utilities/divider/divider-opacity/)
- [عرض الحدود](/ar/utilities/border/border-width/)
