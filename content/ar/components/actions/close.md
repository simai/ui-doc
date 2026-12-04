---
title: "زرّ الإغلاق"
description: "أغلق نافذة أو لوحة أو تنبيهًا بزرّ يحمل اسمًا واضحًا لقارئات الشاشة."
profile: reference
---

# زرّ الإغلاق

:badge[sf-button-close]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

استخدم زر إغلاق لرفض مربع حوار أو لوحة أو تنبيه أو لإزالة علامة. تصف هذه الصفحة الأصناف للعلامات المخصصة. بالنسبة لمعظم الاستخدامات، يقوم [زر إغلاق مكون الذكية](/ar/smart/actions/close/) بإنشاء نفس الترميز ويوفر الاسم الذي يمكن الوصول إليه "إغلاق".

## مثال

:::example {id="components/close/overview" label="زرّ الإغلاق"}
:::

## بنية HTML

المثال أعشاش هذه العناصر في الترتيب: `button.sf-icon-button.sf-icon-button--close`  —  `span.sf-close`  —  `span.sf-close-icon`.

- استخدم `<button type="button">` الأصلي مع `sf-icon-button sf-icon-button--size-* sf-icon-button--close` لمربع وحجم زر الرمز. أضف `sf-button-close` وفئات مظهره ولونه، مثل `sf-button-close--ghost sf-button-close--on-surface`.
- يوفر غلاف `sf-close` الحشو ويأخذ `aria-hidden="true"`. العنصر `sf-close-icon` داخله يوجه  —.
- تطابق حجم glyph `sf-close--size-*` لحجم زر `sf-icon-button--size-*`.
- المكوّن الخاص، مثل الحوار أو التنبيه، أو البرنامج النصي الخاص بك يعالج الفصل ويعيد التركيز. لا يحتوي مكون `sf-close` على JavaScript من تلقاء نفسه.

## الأشكال المتاحة

### الحجم

أزرار إغلاق استخدام رمز زر أحجام `1/3`، `1/2`، `1`، `2`، و`3`. تطابق عناصر التحكم المجاورة. في رأس الحوار، استخدم نفس حجم أزرار الحوار الأخرى. في علامة، استخدم حجم أصغر.

:::example {id="components/close/sizes" label="أحجام زرّ الإغلاق"}
:::

### المظهر

اختر من بين ثلاثة أنماط. الافتراضي، `sf-button-close--ghost`، يظهر  —  بسيط في اللون المحيط. عند التمرير، يكتسب خلفية شفافة بنفس شكل أزرار الرموز القريبة. إضافة `sf-button-close--radius-rounded` للحصول على خلفية دائرية. مع `sf-button-close--plain`فقط  —  يغمق على تحوم، ويظهر حلقة التركيز. استخدم هذا النمط لإزالة علامة أو صف. لمسح حقل، استخدم a [زر رمز عادي](/ar/components/actions/icon-buttons/#مظهر-بسيط). الاستخدام `sf-button-close--media` عبر الصور أو مقاطع الفيديو ل  —  أبيض على دائرة مظلمة شفافة في كلا السمتين. تعيين لون غليفي مع `sf-button-close--on-surface` أو `sf-button-close--on-surface-variant`. على سطح ملون، أضف `sf-button-close--backdrop-color` لاستخدام لون النص الخاص به للخلفية الخيطية والخلفية. عند تعطيله، يستخدم الخيط هذا اللون بنصف القوة.

استخدم المتغير العام `--sf-close-color` لتجاوز لون الـ glyph. يتم افتراضيًا وضع gliff مستقل إلى `--sf-on-surface-variant`. داخل الزر، يحدد أسلوبه اللون (`--on-surface` أو `--on-surface-variant` أو لون النص السطحي) ما لم يتم تعيين المتغير.

:::example {id="components/close/appearance" label="أنماط زرّ الإغلاق"}
:::

### حجم الرمز

يدعم الرسم البياني الأحجام من `1/4` إلى `7`. تناسب الرسومات الكبيرة تخطيطات خاصة، مثل المشاهد الكبير. لا يزال الزر يحدد منطقة الضرب.

:::example {id="components/close/glyph-sizes" label="أحجام رمز الإغلاق"}
:::

## الحالات

يستجيب الزر للمرور ويضغط تلقائيًا.

### معطّل

السمة الأصلية `disabled` تحجب الزر والشكل وتمنع تركيز لوحة المفاتيح وتفعيلها.

:::example {id="components/close/state-disabled" label="معطّل"}
:::

### التركيز

يظهر التبويب على الزر حلقة `:focus-visible`. يستخدم المثال صنف `focus-visible`، التي تتعامل معها CSS بنفس طريقة `:focus-visible`.

:::example {id="components/close/state-focus" label="أزرار الإغلاق عند التركيز عليها"}
:::

## إمكانية الوصول

- استخدم `aria-label` لتسمية الهدف، مثل "الحوار المقرب" أو "تنبيه الرفض"، حتى يتمكن المستخدمون من تمييز أزرار إغلاق متعددة في صفحة واحدة.
- إخفاء الرمز من التقنيات المساعدة مع `aria-hidden="true"`. الزر يملك التركيز، والدولة، والعمل.
- بعد الفصل، قم باستعادة التركيز إلى العنصر الذي فتح مربع الحوار أو اللوحة.
- في وضع التباين العالي، يستخدم الرمز اللوني لون نص النظام أو `GrayText` عند تعطيله.

## الأصناف

**`sf-close`**

| الصنف | الأصناف |
|:---|:---|
| بلوك | `sf-close` |
| أجزاء | `sf-close-icon` |
| الأحجام والأحجام | `sf-close--size-1`, `sf-close--size-1/2`, `sf-close--size-1/3`, `sf-close--size-1/4`, `sf-close--size-2`, `sf-close--size-3`, `sf-close--size-4`, `sf-close--size-5`, `sf-close--size-6`, `sf-close--size-7` |

**`sf-button-close`**

| الصنف | الأصناف |
|:---|:---|
| بلوك | `sf-button-close` |
| المعدّلات | `sf-button-close--backdrop-color`, `sf-button-close--ghost`, `sf-button-close--media`, `sf-button-close--on-surface-variant`, `sf-button-close--plain`, `sf-button-close--radius-rounded` |

الأصناف والمتغيرات تأتي من الإصدار CSS ويتم تحديثها مع كل إصدار.

## المتغيّرات

### التخصيص

هذه المتغيرات العامة لها أسماء مستقرة. إعادة تسمية أو إزالة واحدة يتبع نفس مجلة التغيير وعملية إشعار مسبق كسمة. Framework يتركها غير محددة، حتى تتمكن من تعيينها على المكوّن (`.sf-close`) أو سلف. أنها تتحكم في مظهر الراحة. تحوم، والتركيز، والضغط، وتعطيل، وأنماط الخطأ الأسبقية بحيث تبقى كل حالة مرئية.

| المتغيّر | الضوابط. | افتراضي |
|:---|:---|:---|
| `--sf-close-color` | ملء لون قناع غليفي. وضع الألوان القسري لوازم لونها الخاص. | `var(--sf-on-surface)` |
| `--sf-close-background-color` | املأ خلف الصورة. افتراضيا يحتوي الزر على خلفية خاصة به. | `transparent` |
| `--sf-close-glyph-size` | عرض وارتفاع من glyph. | `var(--sf-text-size-1/3)`، يختلف حسب الحجم |
| `--sf-close-padding-inline` | الحشو في بداية مضمنة ونهاية الرسم البياني. | `var(--sf-a4)`، يختلف حسب الحجم |
| `--sf-close-padding-block` | الحشو فوق وتحت الرسم البياني. | `var(--sf-a4)`، يختلف حسب الحجم |

```css
.sf-close {
  --sf-close-color: var(--sf-on-surface);
}
```

### الأجزاء الداخلية

تحدد المُعدِّلات المتغيرات الداخلية المتبقية وتقرأها أجزاء المكوّن. يمكن أن تتغير أسماءها وتنفيذها في أي إصدار. تجنب تعيينها في مشروعك. تأتي الإعدادات الافتراضية من القواعد الأساسية (`.sf-close`، `.sf-button-close`). حيث لا يتم عرض أي افتراضي، فقط المُعدِّلات هي التي تحدد القيمة.

| المتغيّر | افتراضي | الضوابط. |
|:---|:---|:---|
| `--sf-close--padding-bottom` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-close--size-1`: `var(--sf-a4)` | `padding-bottom` |
| `--sf-close--padding-inline-end` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-close--size-1`: `var(--sf-a4)` | `padding-inline-end` |
| `--sf-close--padding-inline-start` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-close--size-1`: `var(--sf-a4)` | `padding-inline-start` |
| `--sf-close--padding-top` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-close--size-1`: `var(--sf-a4)` | `padding-top` |
| `--sf-close-icon---webkit-mask-image` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-close.sf-close--size-1 .sf-close-icon`: `url("data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cdefs%3E%3Cmask%20id=%27m%27%3E%3Crect%20width=%27100%25%27%20height=%27100%25%27%20fill=%27white%27/%3E%3Cpolygon%20points=%270,0%201.4142,0%200,1.4142%27/%3E%3Csvg%20x=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%20-1.4142,0%200,1.4142%27/%3E%3C/svg%3E%3Csvg%20y=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%201.4142,0%200,-1.4142%27/%3E%3C/svg%3E%3Csvg%20x=%27100%25%27%20y=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%20-1.4142,0%200,-1.4142%27/%3E%3C/svg%3E%3C/mask%3E%3C/defs%3E%3Cg%20mask=%27url%28%23m%29%27%20stroke=%27black%27%20stroke-width=%272%27%3E%3Cline%20x1=%270%27%20y1=%270%27%20x2=%27100%25%27%20y2=%27100%25%27/%3E%3Cline%20x1=%27100%25%27%20y1=%270%27%20x2=%270%27%20y2=%27100%25%27/%3E%3C/g%3E%3C/svg%3E")` | — |
| `--sf-close-icon---webkit-mask-repeat` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-close .sf-close-icon`: `no-repeat` | — |
| `--sf-close-icon---webkit-mask-size` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-close .sf-close-icon`: `contain` | — |
| `--sf-close-icon--background-color` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-close .sf-close-icon`: `var(--sf-close-color, var(--sf-on-surface-variant))` | `background-color` |
| `--sf-close-icon--font-size` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-close.sf-close--size-1 .sf-close-icon`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-close-icon--height` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-close.sf-close--size-1 .sf-close-icon`: `var(--sf-text-size-1)` | `height` |
| `--sf-close-icon--mask-image` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-close.sf-close--size-1 .sf-close-icon`: `url("data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cdefs%3E%3Cmask%20id=%27m%27%3E%3Crect%20width=%27100%25%27%20height=%27100%25%27%20fill=%27white%27/%3E%3Cpolygon%20points=%270,0%201.4142,0%200,1.4142%27/%3E%3Csvg%20x=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%20-1.4142,0%200,1.4142%27/%3E%3C/svg%3E%3Csvg%20y=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%201.4142,0%200,-1.4142%27/%3E%3C/svg%3E%3Csvg%20x=%27100%25%27%20y=%27100%25%27%20overflow=%27visible%27%3E%3Cpolygon%20points=%270,0%20-1.4142,0%200,-1.4142%27/%3E%3C/svg%3E%3C/mask%3E%3C/defs%3E%3Cg%20mask=%27url%28%23m%29%27%20stroke=%27black%27%20stroke-width=%272%27%3E%3Cline%20x1=%270%27%20y1=%270%27%20x2=%27100%25%27%20y2=%27100%25%27/%3E%3Cline%20x1=%27100%25%27%20y1=%270%27%20x2=%270%27%20y2=%27100%25%27/%3E%3C/g%3E%3C/svg%3E")` | `mask-image` |
| `--sf-close-icon--mask-repeat` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-close .sf-close-icon`: `no-repeat` | `mask-repeat` |
| `--sf-close-icon--mask-size` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-close .sf-close-icon`: `contain` | `mask-size` |
| `--sf-close-icon--width` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-close.sf-close--size-1 .sf-close-icon`: `var(--sf-text-size-1)` | `width` |
| `--sf-button-close--base` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-icon-button.sf-button-close.sf-button-close--plain`: `var(--sf-on-surface)` | `--sf-button-close--ink` |
| `--sf-button-close--ink` | غير محدد. مجموعة من قبل المعدلات مثل `.sf-icon-button.sf-button-close`: `var(--sf-on-surface)` | `--sf-close-icon--background-color` |

## انظر أيضًا

- [أزرار الأيقونات](/ar/components/actions/icon-buttons/)
- [زر إغلاق مكون الذكية](/ar/smart/actions/close/)
