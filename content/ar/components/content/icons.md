---
title: "الأيقونات"
description: "أضف أيقونات الواجهة واضبط حجمها ومظهرها واسمها المتاح."
profile: reference
---

# الأيقونات

:badge[sf-icon]{variant=outline scheme=on-surface size=1/2} :badge[1.4.2]{variant=outline scheme=on-surface size=1/2}

يساعد الرمز المستخدمين على التعرف على إجراء أو قسم، مثل سلة المهملات لحذف أو ترس للإعدادات. ضعه بجانب ملصق أو في زر برمز مألوف. استخدم [أيقونة مميزة](/ar/components/content/featured-icon/) لإضافة خلفية ملونة.

## مثال

:::example {id="components/icons/overview" label="معنى الأيقونة"}
:::

## بنية HTML

يظهر المثال أعلاه الحد الأدنى من الترميز: `<i class="sf-icon" aria-hidden="true">favorite</i>` هو عنصر يحتوي على اسم رمزي في الصنف `sf-icon`.

- استخدم اسمًا من كتالوج الرموز المادية، المكتوب بالحروف اللاتينية مع `_`، مثل `arrow_upward` أو `check_circle`.
- بدون صنف حجم، يستخدم الرمز الحجم `3`. داخل الأزرار والحقول والمكونات الأخرى، يحدد المكوّن حجم الرمز.
- يرث الرمز لون النص (`currentColor`). تطبيق أداة لون إلى رمز أو الأم لتغييره.
- يضيف محمل الأيقونات Framework `sf-icon-loaded` عندما يكون الخط جاهزًا. حتى ذلك الحين يبقى الرمز مخفيًا لمنع ظهور اسمه على الشاشة. احذف هذه الصنف من الترميز المكتوب بخط اليد.

## الأشكال المتاحة

### العائلة

`sf-icon--rounded`, `sf-icon--sharp` • [المرجع](#الأصناف)

يتم تحديد العائلة الافتراضية. استخدم `sf-icon--rounded` لـ Rounded، مع نهايات السكتة الدماغية المستديرة، أو `sf-icon--sharp` لـ Sharp، مع زوايا حادة. احتفظ بنفس العائلة في جميع أنحاء الواجهة.

:::example {id="components/icons/families" label="عائلات الأيقونات"}
:::

### السماكة

`sf-icon--weight-thin` • [المرجع](#الأصناف)

استخدم `sf-icon--weight-thin` أو `-extra-light` أو `-light` أو `-regular` (افتراضي) أو `-medium` أو `-semi-bold` أو `-bold` لتعيين وزن السكتة الدماغية. اختر وزنًا قريبًا من وزن النص المجاور.

:::example {id="components/icons/weights" label="سماكات الأيقونات"}
:::

### التعبئة

`sf-icon--filled` • [المرجع](#الأصناف)

استخدم `sf-icon--filled` لرمز مملوء. يمكن أن يشير الرمز المملوء إلى حالة محددة إلى جانب مخطط غير محدد، مثل المفضلة المحفوظة.

:::example {id="components/icons/fill" label="أيقونات خطّية وأخرى مصمتة"}
:::

### الحجم

بدون صنف حجم، يطابق الرمز رمزًا بحجم زر 1: 24 بكسل، أو 20 على الهواتف. تستخدم الأصناف `sf-icon--size-1/4` من خلال `sf-icon--size-7` مقياس أيقونة الإرث. الأحجام `1` من خلال `4` أحجام زر المطابقة 1/3 و 1/2 و 1 و 2 (16 و 20 و 24 و 28 بكسل على سطح المكتب). أحجام أخرى قطرة خطوة واحدة على الهواتف. يبقى هذا الترقيم الافتراضي حتى 2027-01-01.

:::example {id="components/icons/sizes" label="أحجام الأيقونات القديمة"}
:::

أحجام أيقونة جديدة تتبع حجم حجم التحكم. تعيين `data-sf-icon-scale="ladder"` على منطقة أو على `<html>`. فئات `sf-icon--size-1/3`، `1/2`، `1`، `2`، و`3` تعطي 16، 20، 24، 28، و36 بكسل. الهواتف والمناطق المدمجة قطرة كل حجم بخطوة واحدة (12، 16، 20، 24، و28)، مع الحفاظ على كل خطوة متميزة. حجم البصرية يتبع حجم رمز.

:::example {id="components/icons/ladder" label="سلّم الأحجام"}
:::

أيقونة مضمنة تقع في وسط الخط دون زيادة ارتفاعها. الفجوة بين رمز وعلامتها هي 12 بكسل (`gap-1/2`)، أو 8 بكسل على الهواتف وفي المناطق المدمجة. داخل النص الجاري، تكون الفجوة بين الرمز والكلمة 4 بكسل.

### اللون

استخدام أدوات الألوان: `color-on-surface` للنص الأساسي، `color-on-surface-variant` للنص الثانوي، `color-primary` لللكنة، و`color-success`، `color-warning`، و`color-error` للحالات.

:::example {id="components/icons/color" label="ألوان الأيقونات"}
:::

### الدوران

`sf-icon--rotate-315` • [المرجع](#الأصناف)

`sf-icon--rotate-45` من خلال `sf-icon--rotate-315` تدوير الرمز حول مركزها في 45 —  الزيادات، لذلك سهم واحد يمكن أن تشير في أي اتجاه.

:::example {id="components/icons/rotation" label="تدوير الأيقونات"}
:::

## إمكانية الوصول

- إخفاء رمز بجانب النص مع `aria-hidden="true"`.
- امنح أيقونة ذات معنى بدون تسمية `role="img"` و `aria-label` قصيرة. أخفِ أيقونة داخل زر وامنح الزر الاسم الذي يمكن الوصول إليه.
- التواصل مع الحالة مع النص المجاور أو اسم متاح لقارئات الشاشة وكذلك لون الرمز.
- على الصفحات من اليمين إلى اليسار، يعكس Framework الرموز الاتجاهية مثل الأسهم والشفرات وإرسال و التراجع. تجاوز هذا السلوك باستخدام `data-mirror="off"` أو `"on"` أو `"auto"` على الرمز.
- في السمات المظلمة الرموز استخدام السكتات الدماغية أرق قليلا (GRAD محور  — 25) للتعويض عن السكتات الدماغية الخفيفة التي تظهر أثقل على خلفية مظلمة.

## JavaScript

يجد Loader الرموز على الصفحة ويطلب خطًا يحتوي فقط على الرموز المطلوبة من خدمة الأيقونة. يعيد كل طلب خطًا واحدًا يغطي كل أيقونة موجودة حتى الآن. يتطلب الرمز الذي يصل مع البيانات اللاحقة، مثل رمز عقدة الشجرة أو عنصر القائمة المقدم من الخادم، طلبًا آخر. أعلن الرموز المتوقعة مسبقًا لتضمينها في الطلب الأول.

```html
<script>
  window.SF_BOOT_CONFIG = {
    icons: {preload: ['article', 'library_books', {icon: 'star', filled: true}]},
  };
</script>
```

كل إدخال هو اسم رمز أو كائن `{icon, weight, filled, grade, opticalSize, type}`. المكوّنات التي تكتشف الرموز في وقت التشغيل تمر بنفس أنواع الإدخالات إلى `SF.Loader.preloadIcons([...])`.

أثناء تحميل الخط، يحتوي جذر الصفحة على `data-sf-icons="subset-pending"` وتظل الرموز مخفية. يدير Loader كل من هذه السمة و `sf-icon-loaded`. لا تقم بتعيينها يدويًا.

### من دون خدمة الأيقونات

تسرع خدمة الأيقونة التحميل. لاستخدام تكوين بديل، قم بتعيين أحد الخيارات التالية قبل `core.js` حتى يقرأها Loader عند بدء التشغيل.

```html
<script>
  window.sfPath = '/fw/';
  window.SF_BOOT_CONFIG = {icons: {enabled: false}};
</script>
```

- `icons.enabled = false` يعطل الإيقاف المؤقت ويتخطى كل من الطلب والانتظار لـ `subset-pending`. تقوم ورقة أنماط الأيقونة بتحميل خط رموز المواد الكامل المجمعة في `<sfPath>/component/icons/fonts/`. يعمل هذا التكوين دون اتصال بالإنترنت. الخط الكامل حوالي 409 كيلوبايت. يتلقى الرمز `sf-icon-loaded` ويظهر بمجرد تحميل الخط، لذلك لا تومض النصوص المربوطة مثل `error` أو `upload_file` أبدًا. تنطبق نفس العلامة على الرموز المضافة لاحقًا و `<sf-icon>`.
- يستخدم `icons.subsetHost = 'https://icons.example.com'` نفس الآلية مع خدمة subsetting الخاصة بك.
- `icons.fallbackFonts = {outlined, rounded, sharp}` (أو `icons.fallbackFontUrl` لخط واحد) يحدد موقع الخطوط الكاملة المخزنة خارج `<sfPath>/component/icons/fonts/`.
- يوفر `icons.staticSubset = {icons: [...], weights, fill, grade, optical_size, type}` قائمة رموز وقت البناء. يقدم Loader طلبًا واحدًا لتلك الرموز بالضبط دون مسح الصفحة. لا يزال هذا الخيار يتطلب الوصول إلى الخدمة.

يحتوي التوزيع على الخطوط المشار إليها بواسطة المسارات المحلية: `component/icons/fonts/MaterialSymbols-Outlined.woff2` واثنين من ملفات OTF لـ `rounded` و `sharp`.

## الأصناف

| البند | الأصناف |
|:---|:---|
| بلوك | `sf-icon` |
| أجزاء | `sf-icon-bold`, `sf-icon-extra-light`, `sf-icon-filled`, `sf-icon-light`, `sf-icon-loaded`, `sf-icon-medium`, `sf-icon-regular`, `sf-icon-rounded`, `sf-icon-semi-bold`, `sf-icon-shape`, `sf-icon-solid`, `sf-icon-thin` |
| المعدّلات | `sf-icon--filled`, `sf-icon--rotate-135`, `sf-icon--rotate-180`, `sf-icon--rotate-225`, `sf-icon--rotate-270`, `sf-icon--rotate-315`, `sf-icon--rotate-90`, `sf-icon--rounded`, `sf-icon--sharp`, `sf-icon--weight-bold`, `sf-icon--weight-extra-light`, `sf-icon--weight-light`, `sf-icon--weight-medium`, `sf-icon--weight-regular`, `sf-icon--weight-semi-bold`, `sf-icon--weight-thin` |
| الأحجام والأحجام | `sf-icon--size-1`, `sf-icon--size-1/2`, `sf-icon--size-1/3`, `sf-icon--size-1/4`, `sf-icon--size-2`, `sf-icon--size-3`, `sf-icon--size-4`, `sf-icon--size-5`, `sf-icon--size-6`, `sf-icon--size-7` |

هذه الأصناف والمتغيرات تأتي من الإصدار CSS ويتم تحديثها مع كل إصدار.

## المتغيّرات

### التخصيص

هذه المتغيرات هي واجهة التصميم العامة للمكون. تتطلب إعادة التسمية والإزالة إشعارًا مسبقًا في سجل التغيير، تمامًا مثل تغييرات السمة. يتركها Framework غير محددة، حتى تتمكن من تحديدها على المكوّن (`.sf-icon`) أو أي سلف. أنها نمط حالة الراحة. تحوم، والتركيز، والضغط، والمعاقين، وأنماط الخطأ الأسبقية للحفاظ على تلك الحالات مرئية.

| المتغيّر | الوصف | افتراضي |
|:---|:---|:---|
| `--sf-icon-color` | لون الرمز ما لم يمد المكوّن المحيط به نفسه. تحدد الأزرار والحقول والقوائم ألوانًا لأيقوناتها. خلاف ذلك، ينطبق `currentColor`. | `currentColor` |
| `--sf-icon-glyph-size` | حجم الخط وعرضه وارتفاع الرمز. | `var(--sf-icon-size-3)`، اعتمادا على حجم |
| `--sf-icon-weight` | محور وزن الخط (wght)، من 100 إلى 700. | `var(--sf-weight--regular)`، اعتمادا على الوزن |
| `--sf-icon-fill` | محور ملء الخط (FILL): 0 للمخطط، 1 للصلب. | `0`، اعتمادا على شغل |
| `--sf-icon-line-height` | كتلة مضمنة للرمز. | `1` |

```css
.sf-icon {
  --sf-icon-color: currentColor;
}
```

### الأجزاء الداخلية

المتغيرات المتبقية داخلية. المُعدِّلات تحددها والأجزاء المكوّنة تقرأها. قد تتغير أسماءها وتنفيذها مع أي إصدار، لذا اتركها غير محددة في رمز المشروع. تأتي الإعدادات الافتراضية من قاعدة الكتلة الأساسية (`.sf-icon`). فقط المُعدِّلات تحدد المتغيرات التي ليس لها افتراضي.

| المتغيّر | افتراضي | الضوابط. |
|:---|:---|:---|
| `--sf-icon--fill` | `0` | `font-variation-settings` |
| `--sf-icon--font-family` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `:root[data-sf-icons=subset-pending] .sf-icon`: `"Material Symbols Outlined Subset"` | `font-family` |
| `--sf-icon--font-size` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-icon--size-1/4`: `var(--sf-icon-size-1/4)` | `font-size`, `width`, `inline-size` |
| `--sf-icon--grade` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.theme-dark`: `-25` | `font-variation-settings` |
| `--sf-icon--height` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-icon--size-1/4`: `var(--sf-icon-size-1/4)` | `height`, `vertical-align` |
| `--sf-icon--ladder-1` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `[data-sf-icon-scale=ladder]`: `var(--sf-c0)` | `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height` |
| `--sf-icon--ladder-2` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `[data-sf-icon-scale=ladder]`: `var(--sf-c2)` | `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height` |
| `--sf-icon--ladder-3` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `[data-sf-icon-scale=ladder]`: `var(--sf-c4)` | `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height` |
| `--sf-icon--line-height` | `1` | `line-height` |
| `--sf-icon--optical-size` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-icon--size-1/4`: `20` | `font-variation-settings` |
| `--sf-icon--text-middle` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `:where(:has(> .sf-icon))`: `var(--sf-text--middle)` | `vertical-align` |
| `--sf-icon--weight` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-icon--weight-thin`: `var(--sf-weight--thin)` | `font-weight` |
| `--sf-icon--width` | لا توجد قيمة افتراضية. يحدّدها الصنف المعدِّل، مثل `.sf-icon--size-1/4`: `var(--sf-icon-size-1/4)` | `width` |

## انظر أيضًا

- [الأيقونة البارزة](/ar/components/content/featured-icon/)
- [أزرار الأيقونات](/ar/components/actions/icon-buttons/)
- [أيقونات مكون الذكية](/ar/smart/content/icons/)
