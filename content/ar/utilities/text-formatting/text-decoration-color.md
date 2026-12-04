---
title: "لون زخرفة النصّ"
description: "الألوان تؤكد وغيرها من خطوط الديكور النص مع دور السمة."
---

# لون زخرفة النصّ

`decoration-*` فئات تعيين لون الخط بشكل مستقل عن لون النص. استخدامها لتسليط الضوء على خط مع لهجة أو دور الحالة مع الحفاظ على لون النص العادي.

## مثال

### الأدوار

التمييز وأدوار الحالة على النص تحتها خط.

:::example {id="utilities/text-formatting/text-decoration-color" label="أدوار التمييز والحالات"}
:::

### القيم الخاصة

يستخدم `decoration-current` لون النص للخط. يخفي `decoration-transparent` الخط دون تغيير التخطيط.

:::example {id="utilities/text-formatting/text-decoration-color-keywords" label="decoration-current, decoration-transparent"}
:::

### الحالات

A بادئة تغيير سطر اللّون بوصة حالة مرّر فوق الأوّل وصلة تركيز مع لسان ثم اضغط و عقد الثالث.

:::example {id="utilities/text-formatting/text-decoration-color-states" label="hover:, focus:، وactive:"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `decoration-inherit` | `text-decoration-color: var(--sf-inherit)` | — |
| `decoration-current` | `text-decoration-color: var(--sf-current)` | — |
| `decoration-transparent` | `text-decoration-color: var(--sf-transparent)` | — |
| `decoration-primary` | `text-decoration-color: var(--sf-primary)` | — |
| `decoration-secondary` | `text-decoration-color: var(--sf-secondary)` | — |
| `decoration-tertiary` | `text-decoration-color: var(--sf-tertiary)` | — |
| `decoration-error` | `text-decoration-color: var(--sf-error)` | — |
| `decoration-warning` | `text-decoration-color: var(--sf-warning)` | — |
| `decoration-success` | `text-decoration-color: var(--sf-success)` | — |
| `decoration-info` | `text-decoration-color: var(--sf-info)` | — |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ بادئات الحالات: `active:`، `focus:`، `hover:`. مثال: `active:decoration-inherit`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-inherit` | `inherit` |
| `--sf-current` | `currentColor` |
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |

## الاستخدام

قم بتطبيق صنف الألوان على خط موجود، مثل رابط تحته خط أو عنصر به `underline`. هذه الأدوار تأتي من مجموعة `outline` للخطوط والرسومات.

```html
<a class="underline decoration-primary hover:decoration-current" href="/en/">التوثيق</a>
<span class="underline decoration-wavy decoration-error">خطأ إملائي</span>
```

زوج `decoration-transparent` مع `hover:decoration-*` للكشف عن الخط فقط عند التحويم.

## القيود

- يستخدم `decoration-inherit` لون النص. المتغير `--sf-inherit` بقيمة `inherit` لا يمرر لون الخط الأصلي إلى الخاصية.
- `decoration-current` يقرأ `--sf-currentColor`، الذي لا يعلن السمة. السطر لا يزال يستخدم لون النص، الخاصية الافتراضية.
- استخدم نصًا أو رمزًا بجانب لون السطر للإشارة إلى وجود خطأ.

## انظر أيضًا

- [خطوط زخرفة النصّ](/ar/utilities/text-formatting/text-decoration/)
- [لون النصّ](/ar/utilities/text-formatting/text-color/)
- [أدوار الألوان](/ar/guide/colour/colour-roles/)
