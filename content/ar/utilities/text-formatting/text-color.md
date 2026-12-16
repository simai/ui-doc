---
title: "لون النصّ"
description: "يعيّن لون النص باستخدام دور سمة يتكيف مع السمات الفاتحة والظلام."
---

# لون النصّ

تحدد فئات `color-*` ألوان النص من خلال أدوار السمات. استخدم `color-on-surface` للنص على سطح، لكنة وأدوار الحالة مثل `color-primary` و `color-error` للتأكيد، واللون المقابل للنص على الملء. تتكيف الأدوار مع السمات الفاتحة والداكنة. بالنسبة للظلال الفردية خارج الأدوار، استخدم [لوحة ثابتة](/ar/guide/colour/palettes/#اللوحة-الثابتة).

## مثال

### النصّ فوق سطح

قارن ثلاثة مستويات نصية على سطح عادي، ونص على سطح معكوس، ولونين ثابتين. قم بتبديل سمة الموقع لرؤية ألوان الأدوار تتغير بينما تظل ألوان `-fixed` كما هي.

:::example {id="utilities/text-formatting/text-color" label="أدوار النصّ فوق السطح"}
:::

### التمييز والحالة

التمييز وأدوار الحالة على سطح منتظم.

:::example {id="utilities/text-formatting/text-color-accent" label="أدوار التمييز والحالات"}
:::

### النصّ فوق تعبئة لونية

يوفر دور `color-on-*` لون نص قابل للقراءة على ملء `bg-*` المطابق.

:::example {id="utilities/text-formatting/text-color-on-fill" label="color-on-* فوق تعبئة لونية"}
:::

### النصّ والأيقونات فوق حاوية

على خلفية `bg-*-container`، استخدم `color-on-*-container` للنص و`color-on-*-container-graphic` للرموز.

:::example {id="utilities/text-formatting/text-color-on-container" label="color-on-*-container و-graphic"}
:::

### الحالات

البادئة تنطبق اللون فقط في تلك الحالة. مرر على المثال الأول، وركز الثاني باستخدام علامة التبويب أو النقر، ثم اضغط مع الاستمرار على الثالث.

:::example {id="utilities/text-formatting/text-color-states" label="hover:, focus:، وactive:"}
:::

### القيم الخاصة

`color-inherit` و `color-current` تأخذ اللون الأصل عندما يكون العنصر له لون خاص به، كما يفعل الزر. `color-transparent` يجعل النص غير مرئي.

:::example {id="utilities/text-formatting/text-color-keywords" label="color-inherit, color-current, color-transparent"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `color-{value}` | `color: var(--sf-{value})` | `transparent`, `current`, `inherit`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |
| `color-on-{value}` | `color: var(--sf-on-{value})` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |
| `color-on-surface-{value}` | `color: var(--sf-on-surface-{value})` | `fixed`, `variant`, `inverse`, `disabled` |
| `color-on-surface-inverse-fixed` | `color: var(--sf-on-surface-inverse-fixed)` | — |
| `color-on-{value}-container` | `color: var(--sf-on-{value}-container)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |
| `color-on-{value}-container-graphic` | `color: var(--sf-on-{value}-container-graphic)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |

للاطّلاع على الأسماء القديمة وبدائلها، انظر [أسماء الأصناف السابقة](/ar/guide/connection/updating/#أسماء-الأصناف-السابقة).

الأصناف الأخرى المدرجة في خانة سجل التغيير `utility-c17-legacy-palette-classes` مهجورة وتظل متاحة حتى 2027-01-01. في الترميز الجديد، استخدم الدور الأقرب في النغمة، مثل `color-on-surface`. انظر [تحديث مشروع](/ar/guide/connection/updating/).

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ بادئات الحالات: `active:`، `focus:`، `hover:`. مثال: `active:color-transparent`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-on-surface-fixed` | `var(--sf-neutral-10)` |
| `--sf-on-surface-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-on-surface-inverse` | `light-dark(var(--sf-neutral-90), var(--sf-neutral-10))` |
| `--sf-on-surface-inverse-fixed` | `var(--sf-neutral-90)` |
| `--sf-on-surface-disabled` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-on-primary` | `light-dark(var(--sf-white), var(--sf-primary-20))` |
| `--sf-on-primary-container` | `light-dark(var(--sf-primary-10), var(--sf-primary-90))` |
| `--sf-on-primary-container-graphic` | `light-dark(var(--sf-primary-50), var(--sf-primary-70))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-on-secondary` | `light-dark(var(--sf-white), var(--sf-secondary-20))` |
| `--sf-on-secondary-container` | `light-dark(var(--sf-secondary-10), var(--sf-secondary-90))` |
| `--sf-on-secondary-container-graphic` | `light-dark(var(--sf-secondary-50), var(--sf-secondary-70))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-on-tertiary` | `light-dark(var(--sf-white), var(--sf-tertiary-20))` |
| `--sf-on-tertiary-container` | `light-dark(var(--sf-tertiary-10), var(--sf-tertiary-90))` |
| `--sf-on-tertiary-container-graphic` | `light-dark(var(--sf-tertiary-50), var(--sf-tertiary-70))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-on-error` | `light-dark(var(--sf-white), var(--sf-error-20))` |
| `--sf-on-error-container` | `light-dark(var(--sf-error-10), var(--sf-error-90))` |
| `--sf-on-error-container-graphic` | `light-dark(var(--sf-error-50), var(--sf-error-70))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-on-warning` | `light-dark(var(--sf-white), var(--sf-warning-20))` |
| `--sf-on-warning-container` | `light-dark(var(--sf-warning-10), var(--sf-warning-90))` |
| `--sf-on-warning-container-graphic` | `light-dark(var(--sf-warning-50), var(--sf-warning-70))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-on-success` | `light-dark(var(--sf-white), var(--sf-success-20))` |
| `--sf-on-success-container` | `light-dark(var(--sf-success-10), var(--sf-success-90))` |
| `--sf-on-success-container-graphic` | `light-dark(var(--sf-success-50), var(--sf-success-70))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |
| `--sf-on-info` | `light-dark(var(--sf-white), var(--sf-info-20))` |
| `--sf-on-info-container` | `light-dark(var(--sf-info-10), var(--sf-info-90))` |
| `--sf-on-info-container-graphic` | `light-dark(var(--sf-info-50), var(--sf-info-70))` |
| `--sf-current` | `currentColor` |
| `--sf-inherit` | `inherit` |
| `--sf-surface-disabled` | `light-dark(var(--sf-neutral-50--alfa-8), var(--sf-neutral-90--alfa-8))` |
| `--sf-hue` | السمة المحدد في السمة |
| `--sf-on-hue` | السمة المحدد في السمة |
| `--sf-on-hue-container` | السمة المحدد في السمة |
| `--sf-on-hue-container-graphic` | السمة المحدد في السمة |

## الاستخدام

### النصّ فوق سطح

نص الجسم العادي على سطح له ثلاثة مستويات:

| الصنف | الغرض |
|:---|:---|
| `color-on-surface` | نص الجسم |
| `color-on-surface-variant` | النص الداعم، مثل التفسيرات والتعليقات التوضيحية والبيانات الوصفية |
| `color-on-surface-inverse` | نص على سطح معكوس (`bg-surface-inverse`) |

```html
<article class="bg-surface-page">
  <h2 class="color-on-surface">عنوان ونصّ الفقرة</h2>
  <p class="color-on-surface-variant">وصف توضيحي أو بيانات وصفية</p>
</article>
```

يبقى `color-on-surface-fixed` و `color-on-surface-inverse-fixed` كما هو عند تغيير السمة. استخدمهما على خلفية تبقى كما هي أيضًا، مثل صورة.

### ألوان التمييز والحالات

`color-primary` و `color-secondary` و `color-tertiary` تطبق أدوار التمييز. `color-success` و `color-warning` و `color-error` تطبق أدوار الحالة. `color-on-surface-disabled` نص الألوان في عنصر معطل. استخدم `color-info` للرسائل الإعلامية.

إقران دور النص مع خلفيته. استخدم `color-on-primary` على `bg-primary` و `color-on-primary-container` على `bg-primary-container`. يعمل هذا أيضًا عندما يحمل عنصر العنصر الابن `color-on-primary`. على ملء قوي `bg-<role>`، فإنه يأخذ لون المقدمة لهذا التعبئة. يستمد مضمن `code` على شارة ملونة تلقائيًا ألوان النص والخلفية من الشارة. استخدم متغير `-graphic` للرموز والرسومات على الحاوية والمتغير البسيط للنص.

```html
<div class="bg-error-container p-2">
  <i class="sf-icon color-on-error-container-graphic" aria-hidden="true">error</i>
  <span class="color-on-error-container">تعذّر الحفظ</span>
</div>
```

### الحالات

`hover:` و `focus:` و `active:` يغيرون اللون عند التمرير والتركيز والصحافة. ينطبق `focus:` كلما كان العنصر يركز، بما في ذلك بعد النقر.

```html
<a class="color-on-surface hover:color-primary" href="/en/">التوثيق</a>
```

## القيود

- `color-secondary` هو دور لهجة. استخدم `color-on-surface-variant` لدعم النص.
- `--sf-surface-disabled` هو لون تعبئة شفاف تقريبًا لعنصر معطل. النص الذي يستخدمه غير مقروء. لون النص المعطل هو `color-on-surface-disabled`.
- لا يوجد فصل مدمج في `--sf-on-surface-muted`. إنه أكثر هدوءًا من `--sf-on-surface-variant`. لاستخدام هذا المستوى، حدد صنف مشروع وتحقق من تباينها في كلا السمةين:

  ```css
  .color-on-surface-muted {
    color: var(--sf-on-surface-muted);
  }
  ```

- هذه العائلة ليس لها بادئات عرض شاشة. لون النص يبقى كما هو عبر العرض.
- إقران اللون مع النص أو رمز لنقل الأخطاء والنجاح.

## انظر أيضًا

- [أدوار الألوان](/ar/guide/colour/colour-roles/)
- [الألوان والسمات](/ar/guide/colour/palettes/)
- [لون الخلفية](/ar/utilities/background/background-color/)
