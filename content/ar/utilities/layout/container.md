---
title: "الحاوية"
description: "قيّد عرض محتوى الصفحة بحسب عرض نافذة المتصفّح وأضف حشوًا عند طرفي السطر."
---

# الحاوية

يشغل `container` العرض المتاح حتى يبلغ الحدّ الأقصى المقرّر لعرض النافذة الحالي، ويضيف حشوًا عند طرفي السطر. استخدمه لعمود المحتوى الرئيسي وترويسة الصفحة وتذييلها، كي لا يمتدّ المحتوى أكثر من اللازم على شاشة عريضة ولا يلامس الحواف على شاشة ضيّقة.

## مثال

### الحاوية وتوسيطها

يمثّل الخطّ المتقطّع العرض المتاح، وتُظهر المساحة الفاتحة حدود الحاوية مع حشوها، فيما تمثّل المساحة الداكنة المحتوى. غيّر عرض نافذة المتصفّح لترى كيف يتغيّر الحدّ الأقصى والحشو عند كل نقطة توقّف. من دون `m-inline-auto` تصطفّ الحاوية عند بداية السطر، أي إلى اليمين في الصفحة العربية.

:::example {id="utilities/layout/container" label="container وm-inline-auto"}
:::

### تفعيل الحاوية عند نقطة توقّف

تسري بادئة عرض النافذة ابتداءً من العرض المحدّد. جرّب تغيير العرض: قبل `md` لا يسري حشو الحاوية ولا حدّ عرضها على العنصر، وابتداءً من `md` يصبح العنصر حاوية.

:::example {id="utilities/layout/container-responsive" label="md:container"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `container` | `width: 100%; padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-1))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-1))); from sm: width: 100%; max-width: var(--sf-breakpoint-sm); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-2))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-2))); from md: width: 100%; max-width: var(--sf-breakpoint-md); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-3))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-3))); from lg: width: 100%; max-width: var(--sf-breakpoint-lg); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-4))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-4))); from xl: width: 100%; max-width: var(--sf-breakpoint-xl); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-5))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-5))); from xxl: width: 100%; max-width: var(--sf-breakpoint-xxl); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-6))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-6)))` | — |
| `container-flush` | `--sf-container--inset: 0px` | — |
| `container-breakout` | `width: auto; max-width: none; margin-inline-start: calc(50% - var(--sf-container-breakout-page, var(--sf-container-breakout--page, 100vw)) / 2); margin-inline-end: calc(50% - var(--sf-container-breakout-page, var(--sf-container-breakout--page, 100vw)) / 2); html:has(.container-breakout) { container-type: inline-size }; html:has(.container-breakout) body { --sf-container-breakout--page: 100cqi }` | — |

[الشروط](/ar/guide/utilities/conditions/): بادئات عرض النافذة: `sm:`، `md:`، `lg:`، `xl:`، `xxl:`؛ لا توجد بادئات للحالات. مثال: `sm:container`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-container-gutter` | تحدّدها السمة |
| `--sf-space-1` | `var(--sf-b2); from lg: var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); from lg: var(--sf-c0)` |
| `--sf-breakpoint-sm` | `from sm: var(--sf-g6)` |
| `--sf-space-3` | `var(--sf-b6); from lg: var(--sf-c2)` |
| `--sf-breakpoint-md` | `from md: var(--sf-h1)` |
| `--sf-space-4` | `var(--sf-c2); from lg: var(--sf-c6)` |
| `--sf-breakpoint-lg` | `from lg: var(--sf-h5)` |
| `--sf-space-5` | `var(--sf-c6); from lg: var(--sf-d0)` |
| `--sf-breakpoint-xl` | `from xl: var(--sf-h8)` |
| `--sf-space-6` | `var(--sf-c6); from lg: var(--sf-d2)` |
| `--sf-breakpoint-xxl` | `from xxl: var(--sf-i0)` |
| `--sf-container-breakout-page` | تحدّدها السمة |

## الاستخدام

### نقاط توقّف الحاوية

تستخدم الحاوية `container` دائمًا `width: 100%`، ولا يتجاوز عرضُها عرضَ العنصر الأب. وتحدّد درجة عرض النافذة بقية المقاسات:

| عرض النافذة | العرض الأقصى | الحشو عند بداية السطر ونهايته |
|:---|:---|:---|
| أقل من `sm` | بلا حدّ | `--sf-space-1` |
| ابتداءً من `sm` | `--sf-breakpoint-sm` | `--sf-space-2` |
| ابتداءً من `md` | `--sf-breakpoint-md` | `--sf-space-3` |
| ابتداءً من `lg` | `--sf-breakpoint-lg` | `--sf-space-4` |
| ابتداءً من `xl` | `--sf-breakpoint-xl` | `--sf-space-5` |
| ابتداءً من `xxl` | `--sf-breakpoint-xxl` | `--sf-space-6` |

عند استخدام حجم الخط الافتراضي للمتصفّح، يساوي حدّ عرض الحاوية أو يتجاوز عرض النافذة الذي تبدأ عنده الدرجة. لذلك تملأ الحاوية عرض النافذة في البداية ثم تتوقّف عن الاتّساع عندما تتجاوز النافذة ذلك الحدّ.

### توسيط الحاوية

لا تملك الحاوية هوامش خارجية افتراضيًا. أضف `m-inline-auto` لتوسيطها:

```html
<main class="container m-inline-auto">
  <!-- محتوى الصفحة -->
</main>
```

### حاوية ببادئة لعرض النافذة

تعمل الأصناف من `sm:container` إلى `xxl:container` ابتداءً من عرض النافذة المحدّد. وتثبت الدرجة المختارة حدّ العرض والحشو. فمثلًا يحتفظ `md:container` بالحدّ `--sf-breakpoint-md` حتى عند الانتقال إلى `xl`. استخدم البادئة عندما ينبغي أن يمتدّ العنصر حتى الحافتين على الشاشة الضيّقة، كما في معرض صور يملأ الشاشة.

```html
<section class="md:container m-inline-auto">
  <!-- يمتدّ من الحافة إلى الحافة قبل md -->
</section>
```

### تخصيص الحشو

اضبط `--sf-container-gutter` في سمة المشروع أو على عنصر أب مشترك لتوحيد حشو الحاويات في الموقع كله. تستخدم هذه القيمة جميع الحاويات، بما فيها ما يحمل بادئة للعرض، فتتطابق محاذاة الترويسة والمحتوى والتذييل. ومن دونها يتّبع الحشو الدرجات الواردة في الجدول.

```css
:root {
  --sf-container-gutter: var(--sf-space-4);
}
```

تسري قيمة المتغيّر على جميع عروض النافذة. ولزيادة الحشو على الشاشات الأعرض، عيّن قيمًا مختلفة عند نقاط توقّف السمة، أو اترك المتغيّر بلا قيمة.

### حاوية متداخلة

توفّر الحاوية الخارجية الحشو عند الحافتين. أضف `container-flush` إلى الحاوية الداخلية، مثل حاوية داخل كتلة محتوى أو شريط بعرض الصفحة، لإلغاء حشوها الخاص. يؤثّر ذلك في هذه الحاوية وحدها، وتحتفظ الحاويات الأعمق بحشوها.

```html
<main class="container m-inline-auto">
  <section class="bg-surface-container">
    <div class="container container-flush m-inline-auto">
      <!-- محتوى الكتلة بمحاذاة بقية الصفحة -->
    </div>
  </section>
</main>
```

### تعيين حدّ عرض مختلف

لتغيير حدّ العرض على الشاشات العريضة، أضف [`max-container-{1–8}`](/ar/utilities/layout/max-container/) إلى أحد العناصر الأسلاف.

## القيود

- يستخدم حشو الحاوية جوانب منطقية، فيبقى عند بداية السطر ونهايته حتى عندما يتغيّر اتجاه النصّ.
- يضبط `container` الخاصية `max-width` والحشو. ويمكن لأصناف العرض أو الحشو على العنصر نفسه تجاوز هاتين القيمتين.
- تعتمد درجات الحاوية على عرض نافذة المتصفّح. ولتكييف الكتلة مع المساحة المتاحة لها داخل عنصر آخر، استخدم [استعلامات الحاوية](/ar/utilities/layout/query-container/).

## انظر أيضًا

- [العرض الأقصى للحاوية](/ar/utilities/layout/max-container/)
- [استعلامات الحاوية](/ar/utilities/layout/query-container/)
- [الهوامش الخارجية](/ar/utilities/indents/margin/)
