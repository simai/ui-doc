---
title: "الخاصية التي يسري عليها الانتقال"
description: "نقل مجموعة من الخصائص مثل الألوان والظلال والتحولات أو الأبعاد باستخدام مدة السمة والتيسير."
---

# الخاصية التي يسري عليها الانتقال

تختار فئات `transition-*` أي الخصائص التي تنتقل وتحدد مدة السمة وتخفيفها. استخدمها للون أو الظل أو التحويل أو تغييرات الحجم عند التمرير أو التركيز أو تغيير الفصل.

## مثال

### مجموعات الخصائص

مرر فوق العينات. يتغير لون النص والحدود والظل والحجم. التسمية تحدد الصنف. فقط الخصائص التي تتضمنها الانتقال بسلاسة. الآخرين يتغيرون على الفور.

:::example {id="utilities/animation/animation-transition-property" label="الخصائص التي تشملها الانتقالات"}
:::

### الأبعاد

مرر فوق الشريط أو ركزه باستخدام علامة التبويب لزيادة عرضه وارتفاعه. فقط البعد المسمى من قبل الانتقالات الطبقة بسلاسة.

:::example {id="utilities/animation/animation-transition-property-size" label="انتقالات العرض والارتفاع"}
:::

### عرض النافذة

بادئة منفذ العرض تطبق الصنف في العرض المحدد وما فوق. تغيير حجم منفذ العرض: يتغير اللون على الفور على الشاشات الضيقة والانتقال بسلاسة من `md` إلى الأعلى.

:::example {id="utilities/animation/animation-transition-property-responsive" label="انتقال يتغيّر بحسب عرض النافذة"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `transition-none` | `transition-property: none` | — |
| `transition-all` | `transition-property: all; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition` | `transition-property: color, background-color, border-color, fill, stroke, opacity, box-shadow, -webkit-text-decoration-color, -webkit-transform, -webkit-filter, -webkit-backdrop-filter; transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter; transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter, -webkit-text-decoration-color, -webkit-transform, -webkit-filter, -webkit-backdrop-filter; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-colors` | `transition-property: color, background-color, border-color, fill, stroke, -webkit-text-decoration-color; transition-property: color, background-color, border-color, text-decoration-color, fill, stroke; transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, -webkit-text-decoration-color; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-opacity` | `transition-property: opacity; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-shadow` | `transition-property: box-shadow; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-transform` | `transition-property: -webkit-transform; transition-property: transform; transition-property: transform, -webkit-transform; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-width` | `transition-property: width; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-height` | `transition-property: height; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-size` | `transition-property: width, height; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-max-width` | `transition-property: max-width; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-max-height` | `transition-property: max-height; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-max-size` | `transition-property: max-width, max-height; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-flex` | `transition-property: flex, flex-basis; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-flex-basis` | `transition-property: flex-basis; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-layout` | `transition-property: flex-grow, flex-shrink, flex-basis, width, min-width, max-width; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:transition-none`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-ease-move` | `cubic-bezier(.65, 0, .35, 1)` |
| `--sf-duration-normal` | `0.3S` |

## الاستخدام

### اختيار مجموعة الخصائص

باستثناء `transition-none`، تستخدم كل صنف `--sf-duration-normal` (0.3 ثانية) ومنحنى `--sf-ease-move`.

| الصنف | خصائص هذا الانتقال |
|:--- |:--- |
| `transition` | الألوان، والعتامة، والظل، والتحول، والفلاتر |
| `transition-colors` | النص والخلفية والحدود والتسطير وملء والألوان السكتة الدماغية |
| `transition-opacity` | العتامة |
| `transition-shadow` | الظل |
| `transition-transform` | تحويل |
| `transition-all` | جميع العقارات |
| `transition-none` | لا ممتلكات. تعطيل الانتقال. |

تقلل المجموعة الضيقة من عمل المتصفح وتجعل النتيجة أكثر قابلية للتنبؤ من `transition-all`. فقط الخصائص المقصودة هي التي تحرك.

```html
<button type="button" class="transition-colors hover:color-primary">زرّ</button>
<div class="transition hover:shadow-overlay hover:scale-105">بطاقة</div>
```

### الأبعاد وFlexbox

| الصنف | خصائص هذا الانتقال |
|:--- |:--- |
| `transition-width`, `transition-height`, `transition-size` | العرض أو الارتفاع أو كليهما |
| `transition-max-width`, `transition-max-height`, `transition-max-size` | قيود `max-*` |
| `transition-flex`, `transition-flex-basis` | `flex` و `flex-basis` |
| `transition-layout` | `flex-grow`, `flex-shrink`, `flex-basis`, `width`, `min-width`, `max-width` |

استخدم `transition-layout` للألواح التي تنتقل بين العرض الثابت و `flex-1`.

### تغيير المدّة

تعيين الرموز مدة الفصل وتخفيف. تجاوزها على كتلة فردية لتخصيص انتقالها:

```css
.my-panel {
  --sf-duration-normal: var(--sf-duration-slow);
}
```

## القيود

- `duration-*` و `ease-*` تعيين نفس الخصائص كما `transition-*` مع نفس الخصوصية. ترتيب ورقة الأنماط يحدد النتيجة. استخدام الرموز لتخصيص مدة وتخفيف عنصر مع `transition-*`.
- يتطلب الانتقال السلس نقاط نهاية رقمية. الانتقال من أو إلى `auto` أو `fit-content` أو `max-content` يقفز إلى القيمة النهائية.
- هذه الأصناف لا تستجيب لتفضيل الحركة المخفض للنظام (`prefers-reduced-motion`).
- هذه العائلة ليس لديها بادئات الدولة.

## انظر أيضًا

- [مدة الانتقال](/ar/utilities/animation/animation-transition-duration/)
- [دالة توقيت الانتقال](/ar/utilities/animation/animation-transition-timing-function/)
- [تأخير الانتقال](/ar/utilities/animation/animation-transition-delay/)
- [التحجيم](/ar/utilities/transform/transform-scale/)
