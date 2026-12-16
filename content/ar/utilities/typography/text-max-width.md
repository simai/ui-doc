---
title: "طول السطر"
description: "يقصر كتلة النص على طول سطر قابل للقراءة مقاسًا بالأحرف."
---

# طول السطر

تحدد فئات `measure-*` عرض الكتلة إلى 52 أو 80 أو 96 وحدة أحرف على مقياس العرض. استخدمها لفقرات المقالة والأوصاف والنماذج للحفاظ على الخطوط من التمدد عبر الشاشات العريضة.

## مثال

### القيم

الخلفية تظهر عرض الكتلة.

:::example {id="utilities/typography/text-max-width" label="measure-narrow, measure, measure-wide"}
:::

### عرض الشاشة

تغيير حجم منفذ العرض. في `lg` وأوسع، خطوط تنمو لفترة أطول.

:::example {id="utilities/typography/text-max-width-responsive" label="measure-narrow lg:measure-wide"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `measure` | `max-width: var(--sf-measure-80)` | — |
| `measure-wide` | `max-width: var(--sf-measure-96)` | — |
| `measure-narrow` | `max-width: var(--sf-measure-52)` | — |
| `measure-20` | `max-width: var(--sf-measure-20)` | — |
| `measure-28` | `max-width: var(--sf-measure-28)` | — |
| `measure-36` | `max-width: var(--sf-measure-36)` | — |
| `measure-44` | `max-width: var(--sf-measure-44)` | — |
| `measure-52` | `max-width: var(--sf-measure-52)` | — |
| `measure-64` | `max-width: var(--sf-measure-64)` | — |
| `measure-80` | `max-width: var(--sf-measure-80)` | — |
| `measure-96` | `max-width: var(--sf-measure-96)` | — |

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:measure`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-measure-80` | `calc(80 * var(--sf-measure--char))` |
| `--sf-measure-96` | `calc(96 * var(--sf-measure--char))` |
| `--sf-measure-52` | `calc(52 * var(--sf-measure--char))` |
| `--sf-measure-20` | `calc(20 * var(--sf-measure--char))` |
| `--sf-measure-28` | `calc(28 * var(--sf-measure--char))` |
| `--sf-measure-36` | `calc(36 * var(--sf-measure--char))` |
| `--sf-measure-44` | `calc(44 * var(--sf-measure--char))` |
| `--sf-measure-64` | `calc(64 * var(--sf-measure--char))` |

## الاستخدام

تأتي العروض من مقياس `--sf-measure-*`. كل وحدة أحرف هي نصف حجم النص الأساسي (`--sf-measure--char`)، وتمتد كل خطوة على عدد محدد من الوحدات. المقاييس الحدية مع حجم النص والكثافة وحجم خط المتصفح للحفاظ على عدد الأحرف ثابتًا.

| الصنف | العرض | في حجم نص 16 | حالة الاستخدام |
|:---|:---|:---|:---|
| `measure-narrow` | `--sf-measure-52` | 416 بكسل | أعمدة ضيقة، التسميات التوضيحية، والنص بجانب صورة |
| `measure` | `--sf-measure-80` | 640 بكسل | نص الجسم |
| `measure-wide` | `--sf-measure-96` | 768 بكسل | نص مرجعي وجداول مدمجة في نص الجسم |

بالنسبة للخطوات الأخرى (20 و 28 و 36 و 44 و 64 وحدة أحرف)، قم بتعيين عرض الكتلة مع [`w-measure-*` أو `max-w-measure-*` أو `min-w-measure-*`](/ar/utilities/sizes/width/).

```html
<article class="measure">
  <p>فقرة من مقالة…</p>
</article>
```

## القيود

- الصنف تحدد `max-width` فقط. لوسط الكتلة، أضف هوامش `m-inline-auto` أو استخدم التخطيط الأصلي.
- يمكن أن يختلف عدد الأحرف الفعلي في النص بأحرف عريضة أو في خط أحادي الفراغ.

## انظر أيضًا

- [حجم النصّ](/ar/utilities/typography/text-size/)
- [العرض الأقصى](/ar/utilities/sizes/max-width/)
