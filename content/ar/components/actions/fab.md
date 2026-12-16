---
title: "زرّ الإجراء العائم"
description: "أبرز الإجراء الرئيسي بزرّ عائم فوق محتوى الصفحة."
profile: reference
---

# زرّ الإجراء العائم

:badge[sf-fab]{variant=outline scheme=on-surface size=1/2} :badge[1.3.2]{variant=outline scheme=on-surface size=1/2}

استخدم زر الإجراء العائم (FAB) لأهم إجراء متكرر على الشاشة، مثل إنشاء سجل أو إنشاء رسالة. بالنسبة إلى الإجراءات الأخرى غير المسماة، استخدم [زر أيقونة](/ar/components/actions/icon-buttons/).

## مثال

:::example {id="components/fab/overview" label="زرّ الإجراء العائم"}
:::

## بنية HTML

المثال يستخدم `<button type="button">` الأصلي مع صنف كتلة `sf-fab`، فئات نظام المظهر والألوان (`sf-fab--default sf-fab--primary`)، وصنف الحجم (`sf-fab--size-1`). ضع رمز داخل باستخدام `<i class="sf-icon" aria-hidden="true">`.

- إعطاء زر `aria-label` غير المسمى الذي أسماء عملها.
- استخدم أدوات تخطيط لوضعها فوق المحتوى، بما في ذلك تحديد المواقع `fixed` وإزاحة الحافة. تتحكم صنف `sf-fab` في المظهر فقط.
- استخدم على الأكثر زر عمل عائم واحد لكل شاشة.

## الأشكال المتاحة

### المظهر ومخطّط الألوان

إقران صنف مظهر مع صنف مخطط. CSS يدعم أربع مجموعات. استخدم `default primary` لملء لهجة التي تمثل الإجراء الرئيسي. استخدم `default on-surface` لزر عالي التباين يكون داكنًا في سمة فاتحة وخفيفة في سمة مظلمة. استخدم `tonal primary` أو `tonal on-surface` لملء أكثر ليونة يحافظ على التركيز على المحتوى.

:::example {id="components/fab/variants" label="المظهر ومخطّط الألوان"}
:::

### الحجم

مقاسات `1` و `2` و `3` مقياس الحشو وأيقونة معا. حجم `1` يناسب معظم الشاشات. استخدم `2` و `3` للواجهات التي تعمل باللمس الأكبر.

:::example {id="components/fab/sizes" label="أحجام زرّ الإجراء العائم"}
:::

## الحالات

يستجيب الزر للمرور والضغط تلقائيًا. لا تدعم أزرار الحركة العائمة المملوءة حالة الضغط المستمرة. لا تنتج صنف `active` ولا `aria-pressed` تغييرًا مرئيًا، ويسجل Framework رسالة في وحدة التحكم. للتبديل، استخدم [زر](/ar/components/actions/buttons/) أو [زر أيقونة](/ar/components/actions/icon-buttons/) مع تصميم `outline` أو `ghost`.

### معطّل

تعطي السمة `disabled` الأصلية كل متغير ملء رمادي ويمنع التركيز والتنشيط. تقوم صنف `disabled` فقط بقمع تأثيرات التمرير والضغط.

:::example {id="components/fab/state-disabled" label="معطّل"}
:::

### التركيز

يعرض التبويب على الزر حلقة `:focus-visible`. النقر بالماوس لا يفعل ذلك. يستخدم المثال صنف `focus-visible`، التي تتعامل معها CSS بنفس طريقة `:focus-visible`.

:::example {id="components/fab/state-focus" label="أزرار إجراءات عائمة عند التركيز عليها"}
:::

## إمكانية الوصول

- استخدم `aria-label` لتسمية الإجراء، مثل "إنشاء مهمة" لأيقونة زائد.
- علامة رمز الزخرفية مع `aria-hidden="true"`.
- اترك مساحة على حافة الصفحة بحيث لا يغطي الزر الثابت النص أو الحقول.
- ترتيب علامة التبويب يتبع الترميز. ضع الزر بالقرب من المحتوى الذي يؤثر عليه الإجراء.

## JavaScript

الـ `sf-fab` علامات يعمل بدون JavaScript. للحصول على زر العودة إلى أعلى، يقوم المكوّن بتسجيل `Fab` الطبقة. فإنه يخلق زر ثابت في أسفل الزاوية مضمنة نهاية، يظهر ذلك بعد أن تم تمرير الصفحة أكثر من 200 بكسل، ويعود إلى الأعلى عند تفعيلها. فإنه يتخطى الرسوم المتحركة عندما يطلب النظام انخفاض الحركة. وتشمل الخيارات `icon` (الافتراضي إلى السهم حتى `arrow_upward`), `size`, `type`—  و `scheme`. الزر يتلقى الصفات في `attrs`. بدون `aria-label`، اسمها الذي يمكن الوصول إليه هو "العودة إلى الأعلى" في لغة الصفحة. لا يصدر المكوّن أي أحداث.

يتوفر `SF.Loader` عندما يطلق `window` `sf-loader-init`. بمجرد تسجيل الصنف، يمرر `SF.Loader.ready('Fab', callback)` إلى رد الاتصال. مرر النص في المثال للكشف عن الزر في الزاوية السفلية. تحتوي علامة التبويب JavaScript على الرمز. الجزء الأول خاص بإطار التوثيق، والذي يستخدم كتلة نصية قابلة للتمرير بدلاً من الصفحة.

:::example {id="components/fab/back-to-top" label="زرّ العودة إلى أعلى الصفحة"}
:::

## الأصناف

| الصنف | الأصناف |
|:---|:---|
| بلوك | `sf-fab` |
| المعدّلات | `sf-fab--default`, `sf-fab--on-surface`, `sf-fab--primary`, `sf-fab--tonal` |
| الأحجام والأحجام | `sf-fab--size-1`, `sf-fab--size-2`, `sf-fab--size-3` |

الأصناف والمتغيرات تأتي من الإصدار CSS ويتم تحديثها مع كل إصدار.

## المتغيّرات

يقرأ المكوّن متغيراته الخاصة، وتحدد المُعدِّلات قيمها. هذه المتغيرات داخلية وقد تتغير. تخصيص المشروع مع الرموز المشتركة. لمزيد من التغييرات في المكوّنات الذكية، قم بتحرير قالبه (انظر [متغيرات المكوّن](/ar/guide/components/what-is/#متغيرات-المكوّن)). الافتراضي يأتي من القاعدة الأساسية (`.sf-fab`). حيث لا يظهر أي افتراضي، فقط المُعدِّلات تحدد المتغير.

| المتغيّر | افتراضي | الضوابط. |
|:---|:---|:---|
| `--sf-fab--background-color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-fab.sf-fab--default.sf-fab--primary`: `var(--sf-primary)` | `background-color` |
| `--sf-fab--box-shadow` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-fab:not(:disabled):not(.disabled).focus-visible`: `none` | `box-shadow` |
| `--sf-fab--focus-ink` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-fab.sf-fab--default.sf-fab--primary`: `var(--sf-on-primary)` | `--sf-fab--focus-inset` |
| `--sf-fab--focus-inset` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-fab:not(:disabled):not(.disabled).focus-visible`: `inset 0 0 0 var(--sf-focus--offset) var(--sf-fab--focus-ink, transparent)` | `box-shadow` |
| `--sf-fab--padding-bottom` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-fab--size-1`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-bottom` |
| `--sf-fab--padding-inline-end` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-fab--size-1`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-inline-end` |
| `--sf-fab--padding-inline-start` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-fab--size-1`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-inline-start` |
| `--sf-fab--padding-top` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-fab--size-1`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-top` |

## انظر أيضًا

- [أزرار الأيقونات](/ar/components/actions/icon-buttons/)
