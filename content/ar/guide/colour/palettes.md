---
title: "القيم الأولية للألوان ولوحاتها"
description: "تحدّد القيم الأولية للألوان ألوان اللوحات التي يستمدّ منها SIMAI Framework ألوانه."
---

# القيم الأولية للألوان ولوحاتها

تحدّد القيم الأولية ألوان كل لوحة. إذا غيّرت لون العلامة التجارية على هذا المستوى أخذت الأدوار والمكوّنات القيم الجديدة تلقائيًا.

## اللوحات والدرجات

تجمع **اللوحة** درجات لون واحد من الأفتح إلى الأغمق. يوفّر SIMAI Framework ثماني لوحات.

| المجموعة | اللوحات |
|:---|:---|
| محايدة | `neutral` |
| تمييز | `primary`, `secondary`, `tertiary` |
| حالة | تأخذ `info` و`success` و`warning` و`error` لونًا لكل منها من [اللوحة الثابتة](#ألوان-الحالات-في-اللوحة-الثابتة) |

توجد ثلاثة ألوان أساسية بلا مقياس درجات: `--sf-white` و`--sf-black` و`--sf-transparent`.

توفّر [اللوحة الثابتة](#اللوحة-الثابتة) ستة عشر لونًا آخر تحتفظ بقيمها بين السمات.

لكل لوحة ست عشرة درجة: **98، 95، 90، 85، 80، 70، 60، 50، 40، 35، 30، 25، 20، 15، 10، 5**. تعبّر **الدرجة** عن السطوع. الدرجة 98 قريبة من الأبيض و5 قريبة من الأسود. استخدم الأبيض والأسود للدرجتين 100 و0.

يعرض المخطط الدرجات الست عشرة لكل لوحة. مرّر المؤشر فوق عيّنة لمعرفة اسم القيمة الأولية.

:::example {label="اللوحات والدرجات"}
```html
<div class="sf-doc-ramp-grid">
    <span></span><span class="sf-doc-ramp-tone">98</span><span class="sf-doc-ramp-tone">95</span><span class="sf-doc-ramp-tone">90</span><span class="sf-doc-ramp-tone">85</span><span class="sf-doc-ramp-tone">80</span><span class="sf-doc-ramp-tone">70</span><span class="sf-doc-ramp-tone">60</span><span class="sf-doc-ramp-tone">50</span><span class="sf-doc-ramp-tone">40</span><span class="sf-doc-ramp-tone">35</span><span class="sf-doc-ramp-tone">30</span><span class="sf-doc-ramp-tone">25</span><span class="sf-doc-ramp-tone">20</span><span class="sf-doc-ramp-tone">15</span><span class="sf-doc-ramp-tone">10</span><span class="sf-doc-ramp-tone">5</span>
    <code>neutral</code><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-98)" title="--sf-neutral-98"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-95)" title="--sf-neutral-95"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-90)" title="--sf-neutral-90"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-85)" title="--sf-neutral-85"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-80)" title="--sf-neutral-80"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-70)" title="--sf-neutral-70"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-60)" title="--sf-neutral-60"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-50)" title="--sf-neutral-50"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-40)" title="--sf-neutral-40"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-35)" title="--sf-neutral-35"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-30)" title="--sf-neutral-30"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-25)" title="--sf-neutral-25"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-20)" title="--sf-neutral-20"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-15)" title="--sf-neutral-15"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-10)" title="--sf-neutral-10"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-neutral-5)" title="--sf-neutral-5"></span>
    <code>primary</code><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-98)" title="--sf-primary-98"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-95)" title="--sf-primary-95"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-90)" title="--sf-primary-90"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-85)" title="--sf-primary-85"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-80)" title="--sf-primary-80"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-70)" title="--sf-primary-70"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-60)" title="--sf-primary-60"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-50)" title="--sf-primary-50"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-40)" title="--sf-primary-40"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-35)" title="--sf-primary-35"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-30)" title="--sf-primary-30"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-25)" title="--sf-primary-25"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-20)" title="--sf-primary-20"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-15)" title="--sf-primary-15"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-10)" title="--sf-primary-10"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-primary-5)" title="--sf-primary-5"></span>
    <code>secondary</code><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-98)" title="--sf-secondary-98"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-95)" title="--sf-secondary-95"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-90)" title="--sf-secondary-90"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-85)" title="--sf-secondary-85"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-80)" title="--sf-secondary-80"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-70)" title="--sf-secondary-70"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-60)" title="--sf-secondary-60"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-50)" title="--sf-secondary-50"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-40)" title="--sf-secondary-40"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-35)" title="--sf-secondary-35"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-30)" title="--sf-secondary-30"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-25)" title="--sf-secondary-25"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-20)" title="--sf-secondary-20"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-15)" title="--sf-secondary-15"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-10)" title="--sf-secondary-10"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-secondary-5)" title="--sf-secondary-5"></span>
    <code>tertiary</code><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-98)" title="--sf-tertiary-98"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-95)" title="--sf-tertiary-95"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-90)" title="--sf-tertiary-90"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-85)" title="--sf-tertiary-85"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-80)" title="--sf-tertiary-80"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-70)" title="--sf-tertiary-70"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-60)" title="--sf-tertiary-60"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-50)" title="--sf-tertiary-50"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-40)" title="--sf-tertiary-40"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-35)" title="--sf-tertiary-35"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-30)" title="--sf-tertiary-30"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-25)" title="--sf-tertiary-25"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-20)" title="--sf-tertiary-20"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-15)" title="--sf-tertiary-15"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-10)" title="--sf-tertiary-10"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-tertiary-5)" title="--sf-tertiary-5"></span>
    <code>info</code><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-98)" title="--sf-info-98"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-95)" title="--sf-info-95"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-90)" title="--sf-info-90"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-85)" title="--sf-info-85"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-80)" title="--sf-info-80"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-70)" title="--sf-info-70"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-60)" title="--sf-info-60"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-50)" title="--sf-info-50"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-40)" title="--sf-info-40"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-35)" title="--sf-info-35"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-30)" title="--sf-info-30"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-25)" title="--sf-info-25"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-20)" title="--sf-info-20"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-15)" title="--sf-info-15"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-10)" title="--sf-info-10"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-info-5)" title="--sf-info-5"></span>
    <code>success</code><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-98)" title="--sf-success-98"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-95)" title="--sf-success-95"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-90)" title="--sf-success-90"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-85)" title="--sf-success-85"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-80)" title="--sf-success-80"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-70)" title="--sf-success-70"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-60)" title="--sf-success-60"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-50)" title="--sf-success-50"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-40)" title="--sf-success-40"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-35)" title="--sf-success-35"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-30)" title="--sf-success-30"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-25)" title="--sf-success-25"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-20)" title="--sf-success-20"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-15)" title="--sf-success-15"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-10)" title="--sf-success-10"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-success-5)" title="--sf-success-5"></span>
    <code>warning</code><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-98)" title="--sf-warning-98"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-95)" title="--sf-warning-95"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-90)" title="--sf-warning-90"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-85)" title="--sf-warning-85"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-80)" title="--sf-warning-80"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-70)" title="--sf-warning-70"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-60)" title="--sf-warning-60"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-50)" title="--sf-warning-50"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-40)" title="--sf-warning-40"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-35)" title="--sf-warning-35"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-30)" title="--sf-warning-30"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-25)" title="--sf-warning-25"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-20)" title="--sf-warning-20"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-15)" title="--sf-warning-15"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-10)" title="--sf-warning-10"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-warning-5)" title="--sf-warning-5"></span>
    <code>error</code><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-98)" title="--sf-error-98"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-95)" title="--sf-error-95"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-90)" title="--sf-error-90"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-85)" title="--sf-error-85"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-80)" title="--sf-error-80"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-70)" title="--sf-error-70"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-60)" title="--sf-error-60"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-50)" title="--sf-error-50"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-40)" title="--sf-error-40"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-35)" title="--sf-error-35"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-30)" title="--sf-error-30"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-25)" title="--sf-error-25"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-20)" title="--sf-error-20"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-15)" title="--sf-error-15"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-10)" title="--sf-error-10"></span><span class="sf-doc-ramp-swatch" style="background: var(--sf-error-5)" title="--sf-error-5"></span>
</div>
```
```css
.sf-doc-ramp-grid {
  display: grid;
  grid-template-columns: minmax(4.5rem, auto) repeat(16, minmax(0, 1fr));
  gap: var(--sf-space-1\/4);
  align-items: center;
}
.sf-doc-ramp-grid code {
  overflow-wrap: anywhere;
  padding-inline-end: var(--sf-space-1\/2);
}
.sf-doc-ramp-tone {
  text-align: center;
  font-size: var(--sf-text--size-1\/2);
  color: var(--sf-on-surface-variant);
}
.sf-doc-ramp-swatch {
  block-size: var(--sf-space-3);
  border-radius: var(--sf-radius--ui);
}
```
:::

تصغر الفواصل بين الدرجات إلى 5 عند طرفَي المقياس، حيث تحتاج الخلفيات الفاتحة والنصوص الداكنة إلى فروق أدقّ. وفي الوسط، حيث يقل الاستخدام، يكون الفاصل 10.

تعتمد اللوحات نموذج HCT (الصبغة والتشبّع اللوني والدرجة). للدرجة الواحدة السطوع المُدرَك نفسه في جميع اللوحات. مثلًا، يتساوى سطوع `--sf-primary-40` و`--sf-error-40`، لذا تعطي الدرجة 40 على الأبيض تباينًا متقاربًا في اللوحتين.

تستخدم كل لوحة حالة [صبغة ثابتة](#ألوان-الحالات-في-اللوحة-الثابتة). إذا تغيّر لون العلامة التجارية إلى الأحمر مثلًا تحتفظ رسائل المعلومات بلونها وتبقى متميّزة عن رسائل الخطر.

للاطلاع على القيم الأولية في إصدارك افتح `distr/core/css/core.css` في الحزمة. ويسرد [جميع المتغيرات](/ar/guide/colour/all-tokens/) الأدوار والرموز الأخرى.

## قاعدة تسمية القيم الأولية

```text
--sf-{palette}-{tone}                 solid color
--sf-{palette}-{tone}--alfa-{step}  the same color with opacity {step} %
--sf-{white|black}--alfa-{step}    translucent white and black
```

من الأمثلة `--sf-primary-40` و`--sf-neutral-95` و`--sf-primary-50--alfa-12` و`--sf-black--alfa-8`.

تأخذ درجات العتامة نسبًا مئوية صحيحة على [مقياس مشترك](/ar/guide/colour/transparency/). تخزّن القيم الأولية شبه الشفافة القيمة المحسوبة كي يستخدمها المتصفح مباشرة. تُقرَّب كل نسبة إلى أقرب قيمة بايت؛ فعتامة 12٪ تعادل 31 من 255. وفي مصدر الإطار تُمثَّل الدرجة الرئيسية 50 بعتامة 12٪ باللون السداسي ذي الخانات الثماني `#0073ed1f`، بينما يعبّر `core.css` الموزّع عن اللون نفسه بالصيغة `rgba(0,115,237,0.12157)`.

تتوفر درجات العتامة فقط للدرجات اللونية المستخدمة في رسم عناصر شبه شفافة. وأبرزها الدرجة **50** للتعبئة وطبقات الحالة في السمة الفاتحة، والدرجة **90** لطبقات الحالة في الداكنة. تخفق القيمة الأولية غير المستخدمة في اختبار عقد `alpha-scale`.

## اللوحة الثابتة

إلى جانب لوحات السمة الثماني، يوفّر الإطار ست عشرة صبغة ثابتة (القرار C17): `red` و`orange` و`amber` و`yellow` و`lime` و`green` و`teal` و`cyan` و`sky` و`blue` و`indigo` و`violet` و`purple` و`pink` و`brown` و`gray`. لها جميعًا الدرجات الست عشرة نفسها وتدعم درجات شبه شفافة مثل `--sf-green-50` و`--sf-green-50--alfa-12`. لا تتغيّر هذه الصبغات بتغيّر لون العلامة التجارية، وتستخدم كل حالة صبغة منها كما هو موضح أدناه.

:::example {label="الصبغات"}
```html
<div class="sf-doc-palette-grid">
    <span></span><span class="sf-doc-palette-tone">98</span><span class="sf-doc-palette-tone">95</span><span class="sf-doc-palette-tone">90</span><span class="sf-doc-palette-tone">85</span><span class="sf-doc-palette-tone">80</span><span class="sf-doc-palette-tone">70</span><span class="sf-doc-palette-tone">60</span><span class="sf-doc-palette-tone">50</span><span class="sf-doc-palette-tone">40</span><span class="sf-doc-palette-tone">35</span><span class="sf-doc-palette-tone">30</span><span class="sf-doc-palette-tone">25</span><span class="sf-doc-palette-tone">20</span><span class="sf-doc-palette-tone">15</span><span class="sf-doc-palette-tone">10</span><span class="sf-doc-palette-tone">5</span>
    <code>red</code><span class="sf-doc-palette-swatch" style="background: var(--sf-red-98)" title="--sf-red-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-95)" title="--sf-red-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-90)" title="--sf-red-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-85)" title="--sf-red-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-80)" title="--sf-red-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-70)" title="--sf-red-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-60)" title="--sf-red-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-50)" title="--sf-red-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-40)" title="--sf-red-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-35)" title="--sf-red-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-30)" title="--sf-red-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-25)" title="--sf-red-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-20)" title="--sf-red-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-15)" title="--sf-red-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-10)" title="--sf-red-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-red-5)" title="--sf-red-5"></span>
    <code>orange</code><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-98)" title="--sf-orange-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-95)" title="--sf-orange-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-90)" title="--sf-orange-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-85)" title="--sf-orange-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-80)" title="--sf-orange-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-70)" title="--sf-orange-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-60)" title="--sf-orange-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-50)" title="--sf-orange-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-40)" title="--sf-orange-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-35)" title="--sf-orange-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-30)" title="--sf-orange-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-25)" title="--sf-orange-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-20)" title="--sf-orange-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-15)" title="--sf-orange-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-10)" title="--sf-orange-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-orange-5)" title="--sf-orange-5"></span>
    <code>amber</code><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-98)" title="--sf-amber-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-95)" title="--sf-amber-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-90)" title="--sf-amber-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-85)" title="--sf-amber-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-80)" title="--sf-amber-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-70)" title="--sf-amber-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-60)" title="--sf-amber-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-50)" title="--sf-amber-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-40)" title="--sf-amber-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-35)" title="--sf-amber-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-30)" title="--sf-amber-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-25)" title="--sf-amber-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-20)" title="--sf-amber-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-15)" title="--sf-amber-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-10)" title="--sf-amber-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-amber-5)" title="--sf-amber-5"></span>
    <code>yellow</code><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-98)" title="--sf-yellow-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-95)" title="--sf-yellow-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-90)" title="--sf-yellow-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-85)" title="--sf-yellow-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-80)" title="--sf-yellow-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-70)" title="--sf-yellow-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-60)" title="--sf-yellow-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-50)" title="--sf-yellow-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-40)" title="--sf-yellow-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-35)" title="--sf-yellow-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-30)" title="--sf-yellow-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-25)" title="--sf-yellow-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-20)" title="--sf-yellow-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-15)" title="--sf-yellow-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-10)" title="--sf-yellow-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-yellow-5)" title="--sf-yellow-5"></span>
    <code>lime</code><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-98)" title="--sf-lime-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-95)" title="--sf-lime-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-90)" title="--sf-lime-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-85)" title="--sf-lime-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-80)" title="--sf-lime-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-70)" title="--sf-lime-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-60)" title="--sf-lime-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-50)" title="--sf-lime-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-40)" title="--sf-lime-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-35)" title="--sf-lime-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-30)" title="--sf-lime-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-25)" title="--sf-lime-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-20)" title="--sf-lime-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-15)" title="--sf-lime-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-10)" title="--sf-lime-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-lime-5)" title="--sf-lime-5"></span>
    <code>green</code><span class="sf-doc-palette-swatch" style="background: var(--sf-green-98)" title="--sf-green-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-95)" title="--sf-green-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-90)" title="--sf-green-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-85)" title="--sf-green-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-80)" title="--sf-green-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-70)" title="--sf-green-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-60)" title="--sf-green-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-50)" title="--sf-green-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-40)" title="--sf-green-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-35)" title="--sf-green-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-30)" title="--sf-green-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-25)" title="--sf-green-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-20)" title="--sf-green-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-15)" title="--sf-green-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-10)" title="--sf-green-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-green-5)" title="--sf-green-5"></span>
    <code>teal</code><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-98)" title="--sf-teal-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-95)" title="--sf-teal-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-90)" title="--sf-teal-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-85)" title="--sf-teal-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-80)" title="--sf-teal-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-70)" title="--sf-teal-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-60)" title="--sf-teal-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-50)" title="--sf-teal-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-40)" title="--sf-teal-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-35)" title="--sf-teal-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-30)" title="--sf-teal-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-25)" title="--sf-teal-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-20)" title="--sf-teal-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-15)" title="--sf-teal-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-10)" title="--sf-teal-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-teal-5)" title="--sf-teal-5"></span>
    <code>cyan</code><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-98)" title="--sf-cyan-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-95)" title="--sf-cyan-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-90)" title="--sf-cyan-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-85)" title="--sf-cyan-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-80)" title="--sf-cyan-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-70)" title="--sf-cyan-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-60)" title="--sf-cyan-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-50)" title="--sf-cyan-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-40)" title="--sf-cyan-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-35)" title="--sf-cyan-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-30)" title="--sf-cyan-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-25)" title="--sf-cyan-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-20)" title="--sf-cyan-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-15)" title="--sf-cyan-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-10)" title="--sf-cyan-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-cyan-5)" title="--sf-cyan-5"></span>
    <code>sky</code><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-98)" title="--sf-sky-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-95)" title="--sf-sky-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-90)" title="--sf-sky-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-85)" title="--sf-sky-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-80)" title="--sf-sky-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-70)" title="--sf-sky-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-60)" title="--sf-sky-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-50)" title="--sf-sky-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-40)" title="--sf-sky-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-35)" title="--sf-sky-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-30)" title="--sf-sky-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-25)" title="--sf-sky-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-20)" title="--sf-sky-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-15)" title="--sf-sky-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-10)" title="--sf-sky-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-sky-5)" title="--sf-sky-5"></span>
    <code>blue</code><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-98)" title="--sf-blue-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-95)" title="--sf-blue-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-90)" title="--sf-blue-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-85)" title="--sf-blue-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-80)" title="--sf-blue-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-70)" title="--sf-blue-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-60)" title="--sf-blue-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-50)" title="--sf-blue-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-40)" title="--sf-blue-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-35)" title="--sf-blue-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-30)" title="--sf-blue-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-25)" title="--sf-blue-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-20)" title="--sf-blue-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-15)" title="--sf-blue-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-10)" title="--sf-blue-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-blue-5)" title="--sf-blue-5"></span>
    <code>indigo</code><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-98)" title="--sf-indigo-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-95)" title="--sf-indigo-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-90)" title="--sf-indigo-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-85)" title="--sf-indigo-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-80)" title="--sf-indigo-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-70)" title="--sf-indigo-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-60)" title="--sf-indigo-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-50)" title="--sf-indigo-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-40)" title="--sf-indigo-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-35)" title="--sf-indigo-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-30)" title="--sf-indigo-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-25)" title="--sf-indigo-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-20)" title="--sf-indigo-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-15)" title="--sf-indigo-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-10)" title="--sf-indigo-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-indigo-5)" title="--sf-indigo-5"></span>
    <code>violet</code><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-98)" title="--sf-violet-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-95)" title="--sf-violet-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-90)" title="--sf-violet-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-85)" title="--sf-violet-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-80)" title="--sf-violet-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-70)" title="--sf-violet-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-60)" title="--sf-violet-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-50)" title="--sf-violet-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-40)" title="--sf-violet-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-35)" title="--sf-violet-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-30)" title="--sf-violet-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-25)" title="--sf-violet-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-20)" title="--sf-violet-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-15)" title="--sf-violet-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-10)" title="--sf-violet-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-violet-5)" title="--sf-violet-5"></span>
    <code>purple</code><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-98)" title="--sf-purple-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-95)" title="--sf-purple-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-90)" title="--sf-purple-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-85)" title="--sf-purple-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-80)" title="--sf-purple-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-70)" title="--sf-purple-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-60)" title="--sf-purple-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-50)" title="--sf-purple-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-40)" title="--sf-purple-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-35)" title="--sf-purple-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-30)" title="--sf-purple-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-25)" title="--sf-purple-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-20)" title="--sf-purple-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-15)" title="--sf-purple-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-10)" title="--sf-purple-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-purple-5)" title="--sf-purple-5"></span>
    <code>pink</code><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-98)" title="--sf-pink-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-95)" title="--sf-pink-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-90)" title="--sf-pink-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-85)" title="--sf-pink-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-80)" title="--sf-pink-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-70)" title="--sf-pink-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-60)" title="--sf-pink-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-50)" title="--sf-pink-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-40)" title="--sf-pink-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-35)" title="--sf-pink-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-30)" title="--sf-pink-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-25)" title="--sf-pink-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-20)" title="--sf-pink-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-15)" title="--sf-pink-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-10)" title="--sf-pink-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-pink-5)" title="--sf-pink-5"></span>
    <code>brown</code><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-98)" title="--sf-brown-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-95)" title="--sf-brown-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-90)" title="--sf-brown-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-85)" title="--sf-brown-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-80)" title="--sf-brown-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-70)" title="--sf-brown-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-60)" title="--sf-brown-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-50)" title="--sf-brown-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-40)" title="--sf-brown-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-35)" title="--sf-brown-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-30)" title="--sf-brown-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-25)" title="--sf-brown-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-20)" title="--sf-brown-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-15)" title="--sf-brown-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-10)" title="--sf-brown-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-brown-5)" title="--sf-brown-5"></span>
    <code>gray</code><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-98)" title="--sf-gray-98"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-95)" title="--sf-gray-95"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-90)" title="--sf-gray-90"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-85)" title="--sf-gray-85"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-80)" title="--sf-gray-80"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-70)" title="--sf-gray-70"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-60)" title="--sf-gray-60"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-50)" title="--sf-gray-50"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-40)" title="--sf-gray-40"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-35)" title="--sf-gray-35"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-30)" title="--sf-gray-30"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-25)" title="--sf-gray-25"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-20)" title="--sf-gray-20"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-15)" title="--sf-gray-15"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-10)" title="--sf-gray-10"></span><span class="sf-doc-palette-swatch" style="background: var(--sf-gray-5)" title="--sf-gray-5"></span>
</div>
```
```css
.sf-doc-palette-grid {
  display: grid;
  grid-template-columns: minmax(3.5rem, auto) repeat(16, minmax(0, 1fr));
  gap: var(--sf-space-1\/4);
  align-items: center;
}

.sf-doc-palette-grid code {
  overflow-wrap: anywhere;
  padding-inline-end: var(--sf-space-1\/2);
}

.sf-doc-palette-tone {
  text-align: center;
  font-size: var(--sf-text--size-1\/2);
  color: var(--sf-on-surface-variant);
}

.sf-doc-palette-swatch {
  block-size: var(--sf-space-3);
  border-radius: var(--sf-radius--ui);
}
```
:::

### ألوان الحالات في اللوحة الثابتة

يستمد كل دور حالة (`--sf-error` و`--sf-warning` و`--sf-success` و`--sf-info` وصيغ `-container` و`on-…` منها) ألوانه من صبغة ثابتة. مثلًا، يُحيل `--sf-error-40` إلى `var(--sf-red-40)`. تستخدم أدوار الحالة والتمييز الدرجات نفسها: للنص والتعبئة المصمتة الدرجة 40 في السمة الفاتحة و80 في الداكنة؛ ولخلفية `-container` الدرجة 50 بعتامة 12٪ في الفاتحة و24٪ في الداكنة. بدّل السمة وقارن كل دور بعيّنة صبغته المجاورة.

:::example {label="الحالات وصبغاتها"}
```html
<div class="sf-doc-status-grid">
  <span class="sf-doc-status-head">الدور</span>
  <span class="sf-doc-status-head">الصبغة</span>
  <span class="sf-doc-status-head">الدور والدرجتان 40 و80 والحاوية</span>

  <code>error</code>
  <code>red</code>
  <span class="sf-doc-status-tones"><span class="sf-doc-status-swatch" style="background: var(--sf-error)" title="--sf-error"></span><span class="sf-doc-status-swatch" style="background: var(--sf-red-40)" title="--sf-red-40, light theme"></span><span class="sf-doc-status-swatch" style="background: var(--sf-red-80)" title="--sf-red-80, dark theme"></span><span class="sf-doc-status-chip" style="background: var(--sf-error-container); color: var(--sf-on-error-container)">خطأ</span></span>

  <code>warning</code>
  <code>amber</code>
  <span class="sf-doc-status-tones"><span class="sf-doc-status-swatch" style="background: var(--sf-warning)" title="--sf-warning"></span><span class="sf-doc-status-swatch" style="background: var(--sf-amber-40)" title="--sf-amber-40, light theme"></span><span class="sf-doc-status-swatch" style="background: var(--sf-amber-80)" title="--sf-amber-80, dark theme"></span><span class="sf-doc-status-chip" style="background: var(--sf-warning-container); color: var(--sf-on-warning-container)">تحذير</span></span>

  <code>success</code>
  <code>green</code>
  <span class="sf-doc-status-tones"><span class="sf-doc-status-swatch" style="background: var(--sf-success)" title="--sf-success"></span><span class="sf-doc-status-swatch" style="background: var(--sf-green-40)" title="--sf-green-40, light theme"></span><span class="sf-doc-status-swatch" style="background: var(--sf-green-80)" title="--sf-green-80, dark theme"></span><span class="sf-doc-status-chip" style="background: var(--sf-success-container); color: var(--sf-on-success-container)">نجاح</span></span>

  <code>info</code>
  <code>blue</code>
  <span class="sf-doc-status-tones"><span class="sf-doc-status-swatch" style="background: var(--sf-info)" title="--sf-info"></span><span class="sf-doc-status-swatch" style="background: var(--sf-blue-40)" title="--sf-blue-40, light theme"></span><span class="sf-doc-status-swatch" style="background: var(--sf-blue-80)" title="--sf-blue-80, dark theme"></span><span class="sf-doc-status-chip" style="background: var(--sf-info-container); color: var(--sf-on-info-container)">معلومات</span></span>
</div>
```
```css
.sf-doc-status-grid {
  display: grid;
  grid-template-columns: max-content max-content minmax(0, 1fr);
  gap: var(--sf-space-1\/2) var(--sf-space-1);
  align-items: center;
}

.sf-doc-status-head,
.sf-doc-status-note {
  font-size: var(--sf-text--size-1\/2);
  color: var(--sf-on-surface-variant);
}

.sf-doc-status-note {
  display: block;
  max-inline-size: var(--sf-e4);
}

.sf-doc-status-tones {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--sf-space-1\/4);
}

.sf-doc-status-swatch {
  inline-size: var(--sf-space-3);
  block-size: var(--sf-space-3);
  border-radius: var(--sf-radius--ui);
}

.sf-doc-status-chip {
  margin-inline-start: var(--sf-space-1\/2);
  padding: var(--sf-space-1\/4) var(--sf-space-1);
  border-radius: var(--sf-radius--ui);
}
```
:::

تبيّن العيّنة الأولى من كل صف الدور، وتعرض العيّنتان التاليتان الدرجتين 40 و80 من صبغته. يطابق الدور العيّنة الثانية في السمة الفاتحة والثالثة في الداكنة. ويستخدم دور المعلومات `blue`.

استخدم صبغة مسمّاة عندما يحتاج المكوّن إلى لون بعينه. يقبل الصنف `sf-hue-{name}` أي صبغة ثابتة، إضافة إلى `primary` و`secondary` و`tertiary`. ويضبط `--sf-hue` و`--sf-on-hue` و`--sf-hue-container` (بما فيه `-hover` و`-active`) و`--sf-on-hue-container` و`--sf-on-hue-container-graphic` و`--sf-hue-outline` للسمتين. تستخدم الأحرف الأولى في [الصورة الرمزية](/ar/smart/content/avatar/) هذه الأدوار. بدّل السمة لترى درجات العيّنات تتغير.

:::example {label="أدوار الصبغة"}
```html
<div class="sf-doc-hue-grid">
    <span class="sf-hue-red sf-doc-hue-chip">أحمر</span>
    <span class="sf-hue-orange sf-doc-hue-chip">برتقالي</span>
    <span class="sf-hue-amber sf-doc-hue-chip">كهرماني</span>
    <span class="sf-hue-yellow sf-doc-hue-chip">أصفر</span>
    <span class="sf-hue-lime sf-doc-hue-chip">ليموني</span>
    <span class="sf-hue-green sf-doc-hue-chip">أخضر</span>
    <span class="sf-hue-teal sf-doc-hue-chip">أخضر مزرقّ</span>
    <span class="sf-hue-cyan sf-doc-hue-chip">سماوي</span>
    <span class="sf-hue-sky sf-doc-hue-chip">أزرق سماوي</span>
    <span class="sf-hue-blue sf-doc-hue-chip">أزرق</span>
    <span class="sf-hue-indigo sf-doc-hue-chip">نيلي</span>
    <span class="sf-hue-violet sf-doc-hue-chip">بنفسجي</span>
    <span class="sf-hue-purple sf-doc-hue-chip">أرجواني</span>
    <span class="sf-hue-pink sf-doc-hue-chip">وردي</span>
    <span class="sf-hue-brown sf-doc-hue-chip">بنّي</span>
    <span class="sf-hue-gray sf-doc-hue-chip">رمادي</span>
</div>
```
```css
.sf-doc-hue-grid {
  display: flex;
  flex-wrap: wrap;
  gap: var(--sf-space-1\/2);
}

.sf-doc-hue-chip {
  padding: var(--sf-space-1\/4) var(--sf-space-1);
  border-radius: var(--sf-radius--ui);
  background: var(--sf-hue-container);
  color: var(--sf-on-hue-container);
}
```
:::

## القيم الأولية مستقلة عن السمة

تحدّد القيمة الأولية لونًا بعينه. قيمة `--sf-primary-40` واحدة في السمتين، وتختار [أدوار الألوان](/ar/guide/colour/colour-roles/) الدرجة لكل سمة. يأخذ التمييز الرئيسي الدرجة 40 في الفاتحة و80 في الداكنة.

نادرًا ما يصحّ استخدام قيمة أولية مباشرةً في أنماط الواجهة. فالعنصر المنسّق بـ `--sf-primary-40` يبقى أزرق داكنًا على خلفية تكاد تكون سوداء في السمة الداكنة.

## الدرجات والعتامة والأدوار

تستمد الأدوار قيمها من ثلاثة مصادر:

- توفّر **الدرجات الست عشرة** لكل لوحة، إضافة إلى الأبيض والأسود، ألوان النصوص والخطوط والتعبئات المصمتة.
- تؤمّن **إحدى عشرة [درجات عتامة](/ar/guide/colour/transparency/)** موزّعة في ثلاث مجموعات ألوان التحويم والتحديد والضغط والخلفيات والخطوط. تستخدم طبقات الحالة 4 و8 و12٪، والتعبئات من 12 إلى 32٪، والخطوط 48 و64 و80٪.
- توفّر **[اللوحة الثابتة](#اللوحة-الثابتة)** صبغات ثابتة بين السمات.

لا يحتاج الإطار إلى درجات أخرى. تكتسب اللوحة المحايدة صبغة السمة، ويوفّر `gray` رماديًا خالصًا و`brown` صبغة دافئة هادئة.

### الدرجات بحسب الدور

| الدور | السمة الفاتحة | السمة الداكنة |
|:---|:---|:---|
| الصفحة `--sf-surface-page` | أبيض | `neutral-5` |
| المنطقة `--sf-surface-area` | `neutral-98` | `neutral-10` |
| بطاقة وسطح مرتفع وعائم ومتداخل | أبيض، وتميّز الظلال بين المستويات | `neutral-15` و`neutral-20` و`neutral-25` و`neutral-30` على الترتيب |
| سطح معكوس `--sf-surface-inverse` | `neutral-20` | `neutral-90` |
| نص رئيسي `--sf-on-surface` | `neutral-10` | `neutral-90` |
| نص ثانوي `--sf-on-surface-variant` | `neutral-40` | `neutral-60` افتراضيًا، و70 على السطوح المرتفعة والعائمة، و80 على المتداخلة |
| نصوص التمييز والحالة وتعبئاتهما المصمتة | الدرجة 40 | الدرجة 80 |
| التمييز عند التحويم والضغط | الدرجتان 35 و30 | الدرجتان 85 و90 |
| نص فوق لون تمييز `--sf-on-primary` | أبيض | `primary-20` |
| حاوية تمييز `--sf-primary-container` | `primary-50` بعتامة 12٪ | `primary-50` بعتامة 24٪ |
| نص فوق حاوية تمييز `--sf-on-primary-container` | `primary-10` | `primary-90` |
| تحويم وتحديد وضغط | `neutral-50` بعتامة 4 و8 و12٪ | `neutral-90` بعتامة 4 و8 و12٪ |
| حدّ `--sf-outline` | `neutral-50` بعتامة 80٪ | `neutral-90` بعتامة 48٪ |
| حدّ خفيف `--sf-outline-variant` | `neutral-50` بعتامة 24٪ | `neutral-90` بعتامة 24٪ |

تباين النص الرئيسي على الخلفية الأساسية 17.2:1 في السمة الفاتحة و14.7:1 في الداكنة، وتباين نص التمييز نحو 6.5:1 و11:1 على الترتيب.

### الخلفيات والحالات شبه الشفافة

تستخدم الحاويات وحالات التحويم والتحديد والضغط ألوانًا شبه شفافة. فوق الأبيض يعطي `neutral-50` عند عتامة 4 و8 و12 و16 و20٪ قيم سطوع 98 و96 و94 و92 و91. وفوق سطح الصفحة الداكن يعطي `neutral-90` عند عتامة 8 و12 و16 و20٪ قيم 13 و17 و21 و25.

تمتزج الطبقة شبه الشفافة مع السطح تحتها؛ فتبيّن الطبقة نفسها الحالة على بطاقة بيضاء أو لوحة داكنة أو ترويسة ملوّنة.

### متى يُستخدم لون مصمت؟

- يستخدم **النص** درجات مصمتة، باستثناء النص المعطّل الذي يستخدم `--sf-on-surface-disabled` وتستثنيه المتطلبات من نسبة التباين.
- **إذا كان المحتوى يتحرّك أسفل العنصر**، ضع الطبقة شبه الشفافة فوق لون السطح المحلي المصمت `--sf-surface-place`. من الأمثلة عمود جدول مثبّت أو حلقة حول صورة رمزية أو شارة أو عنصر فوق صورة. لكل سطح معتم لونه الخاص، وتستطيع الشارات والصور الرمزية وخانات الاختيار ومفاتيح التبديل والمنزلقات استخدامه. راجع [مطابقة خلفية الفاصل لسطحه](/ar/guide/colour/surfaces/#مطابقة-خلفية-الفاصل-لسطحه).

## استبدال لوحة ألوان

يولّد [حقل لون العلامة التجارية](/ar/smart/forms/color/#لون-العلامة-التجارية) لوحات السمة من لون واحد. يعيد الحدث `change` قاعدة CSS واحدة في `detail.css`. أضفها إلى ملف أنماط المشروع. للخوارزمية راجع [توليد لوحات من لون واحد](#توليد-لوحات-من-لون-واحد).

لضبط لوحة يدويًا أعد تعريف درجاتها في [طبقة المشروع](/ar/guide/colour/cascade-layers/#تجاوز-قيم-الإطار). تشير الأدوار إلى القيم الأولية عبر `var()` فتأخذ السمتان القيم الجديدة:

```css
@layer project {
  :root {
    --sf-primary-40: #123456;
    --sf-primary-80: #9ab0c8;
  }
}
```

يعرض المثال درجتين من الدرجات المطلوب استبدالها.

تحيل أدوار `primary` إلى القيم الأولية التالية في `core.css`. تستخدم المكوّنات هذه الأدوار، فيؤدي تغيير قيمها الأولية إلى تحديث كل مكوّن يعتمد عليها.

| النوع | القيم الأولية |
|:---|:---|
| الدرجات | `--sf-primary-10`, `-20`, `-30`, `-35`, `-40`, `-50`, `-60`, `-80`, `-85`, `-90` |
| درجات عتامة الدرجة 50 | `--sf-primary-50--alfa-4`, `-8`, `-12`, `-16`, `-20`, `-24`, `-28`, `-32` |
| درجات عتامة الدرجة 90 | `--sf-primary-90--alfa-4`, `-8`, `-12`, `-24` |

تستخدم أدوار `info` عددًا أقل من الدرجات.

| النوع | القيم الأولية |
|:---|:---|
| الدرجات | `--sf-info-10`, `-20`, `-30`, `-35`, `-40`, `-50`, `-60`, `-80`, `-85`, `-90` |
| درجات عتامة الدرجة 50 | `--sf-info-50--alfa-12`, `-16`, `-20`, `-24`, `-28`, `-32` |

لا تحتوي لوحة `info` على `--sf-info-50--alfa-4` أو `-8` أو صيغ شبه شفافة للدرجة 90.

تعرّف اللوحة أيضًا `-5` و`-15` و`-25` و`-70` و`-95` و`-98`. لا تشير الأدوار إليها، ويمكن استبدالها لاستكمال التخصيص.

### توليد لوحات من لون واحد

يستخدم SIMAI Framework نموذج الألوان HCT من `material-color-utilities` التي تطوّرها Google. لكل لوحة صبغة وتشبّع لوني وست عشرة درجة تتراوح في السطوع من 98 إلى 5. يستخدم منشئ السمات ودوال `SF.ThemePalette` صبغة اللون الأساسي وتشبّعه كالتالي:

| اللوحة | الصبغة | التشبّع اللوني |
|:---|:---|:---|
| `primary` | صبغة اللون المُدخل | تشبّع اللون المُدخل |
| `secondary` | صبغة اللون المُدخل | 20 |
| `tertiary` | صبغة اللون المُدخل + 60 | 40 |
| `neutral` | صبغة اللون المُدخل | 5 |
| `error` | 25 | 85 |
| `warning` | 60 | 60 |
| `success` | 145 | 65 |
| `info` | 265.1 | 58.6 |

تستخدم لوحات الحالة `error` و`warning` و`success` و`info` الصبغات الثابتة `red` و`amber` و`green` و`blue` على الترتيب. ولا يغيّر اللون المختار إلا `primary` و`secondary` و`tertiary` و`neutral`. تحدّد إحداثيات HCT للون `#005bbe` صبغة `blue` و`info` وتشبّعهما: الصبغة 265.1 والتشبّع 58.5، ويُقرَّب لأعلى إلى 58.6 لكي تطابق الدرجة 40 اللون `#005bbe` تمامًا. لذلك تبقى رسائل المعلومات زرقاء مهما كان لون العلامة التجارية. وبالنسبة إلى `primary`، يرفع المولّد تشبّع `#005bbe` إلى 85. تتطابق اللوحتان عند الدرجة 40 وتختلفان في الدرجات الأخرى.

يفسّر المولّد لون الإطار `#005bbe` على أنه صبغة 265 وتشبّع 85، فيعيد إنتاج القيم الأولية للحزمة. وعندما يبلغ اللون المدخل أقصى تشبّع تسمح به صبغته عند سطوعه، كما قد يحدث مع ألوان العلامات الداكنة أو الفاتحة، يستخدم المولّد تشبّعًا لا يقل عن 85. وإلا استخدم تشبّع اللون المدخل نفسه. لتحديد الصبغة والتشبّع مباشرة، استخدم حقول الضبط الدقيق في المولّد أو `themeFromHct({hue, chroma})`.

يكتب المولّد أيضًا درجات العتامة التي تشتقها النواة من كل درجة لونية (`--sf-<palette>-<tone>--alfa-<step>`، وهي مدرجة في `SF.ThemePalette.THEME_ALPHA`). وبهذا تتبع تعبئات `*-container` وخلفيات التحويم والتحديد اللون الجديد. وإذا استخدمت لون الإطار أعاد إنتاج جميع درجات العتامة الموزّعة.

### بناء لوحة ألوان

يمكن استخدام أداة HCT أخرى، مثل `TonalPalette` من `@material/material-color-utilities`. فمثلًا يعيد `TonalPalette.fromHueAndChroma(hue, chroma).tone(40)` الدرجة 40.

1. استخرج صبغة لون العلامة التجارية وتشبّعه.
2. ولّد الدرجات 98 و95 و90 و85 و80 و70 و60 و50 و40 و35 و30 و25 و20 و15 و10 و5. درجة HCT هي قيمة السطوع في اسم القيمة الأولية.
3. لكل نسبة عتامة يستخدمها دور، ألحق بايت العتامة بالقيمة السداسية للدرجة اللونية. احسب `round(step × 255 / 100)` وحوّل الناتج إلى النظام الست عشري. للدرجة 50 (`#0073ed`)، تعطي 12٪ القيمة `#0073ed1f` (فالعدد 31 يساوي `1f` ست عشريًا) وتعطي 4٪ القيمة `#0073ed0a`.
4. افحص تباين أزواج الأدوار أدناه.

### التباين في لوحة مخصّصة

تستخدم الأدوار أرقام درجات ثابتة. يجب لكل درجة بديلة أن تحقق التباين نفسه المطلوب من الافتراضية في كل زوج. يأخذ الجدول `primary` مثالًا على لوحة تمييز.

| الزوج | السمة | الحد الأدنى للتباين |
|:---|:---|:---|
| أبيض (`--sf-on-primary`) على الدرجة 40 ‏(`--sf-primary`) | فاتحة | 4.5:1 |
| الدرجة 40 (نص التمييز) على الأبيض (`--sf-surface-page`) | فاتحة | 4.5:1 |
| الدرجة 20 ‏(`--sf-on-primary`) على الدرجة 80 ‏(`--sf-primary`) | داكنة | 4.5:1 |
| الدرجة 80 (نص التمييز) على `--sf-neutral-5` ‏(`--sf-surface-page`) | داكنة | 4.5:1 |
| الدرجة 50 (حلقة التركيز أو الحدّ الملوّن) على الأبيض | فاتحة | 3:1 |

قيم الأزواج السابقة في الحزمة الافتراضية:

| قيمة أولية | القيمة |
|:---|:---|
| `--sf-white` (سطح السمة الفاتحة) | `#ffffff` |
| `--sf-neutral-5` (سطح السمة الداكنة) | `#0f1115` |
| `--sf-primary-20` | `#002f67` |
| `--sf-primary-40` | `#005bbe` |
| `--sf-primary-50` | `#0073ed` |
| `--sf-primary-80` | `#acc7ff` |

في اللوحة الافتراضية يحقق الأبيض على الدرجة 40 نحو 6.5:1، والدرجة 20 على 80 نحو 7.7:1، والدرجة 80 على `--sf-neutral-5` نحو 11:1. إذا انخفض التباين عن المطلوب، فعدّل درجة اللوحة: اجعل الدرجة 40 أغمق أو 80 أفتح. ولا يلزم تغيير تعريف الدور. للحدود المطلوبة راجع [التباين](/ar/guide/colour/contrast/).

عقود التباين، ومنها `control-boundary` و`elevation-text`، اختبارات في مصدر الإطار ولا تُرفق بالحزمة. استخدم أداة تباين وفق WCAG لفحص الأزواج نفسها في لوحة مشروعك.

### قواعد الاستبدال

- أعد تعريف **كل** درجة يستخدمها دور من اللوحة مع درجات عتامتها. كل دور يُترَك بلا تحديث يحتفظ بلونه الأصلي.
- ولّد اللوحة كاملة بنموذج HCT للحفاظ على اتساق مقياس الدرجات.
- اللوحات مستقلة؛ تحيل القيم الأولية في `--sf-info-*` إلى درجات الصبغات الثابتة. ولا يؤثر استبدال `primary` في `info` أو `secondary` أو `tertiary`. ولجعل لون المعلومات يتبع لون العلامة، أعد تعريف `info` أيضًا.

## راجع أيضًا

- يوضّح [أدوار الألوان](/ar/guide/colour/colour-roles/) الأدوار التي تشير إلى القيم الأولية.
- يصف [العتامة](/ar/guide/colour/transparency/) مقياس العتامة.
- يسرد [التباين](/ar/guide/colour/contrast/) حدود التباين.
- يوضّح [السمات المخصّصة للمشاريع](/ar/guide/colour/themes/#السمات-المخصّصة-للمشاريع) استخدام الأدوار والقيم الأولية في CSS المشروع.
