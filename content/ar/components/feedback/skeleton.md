---
title: "هيكل التحميل"
description: "أظهر مخطّطًا مؤقّتًا للمحتوى أثناء تحميله."
profile: reference
---

# هيكل التحميل

:badge[sf-skeleton]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

يحتفظ الهيكل العظمي بمساحة للمحتوى ويحاكي شكله، مثل أسطر النص أو الصورة الرمزية أو الصورة. استبداله يحافظ على التخطيط مستقرًا. لعملية قصيرة بدون تخطيط يمكن التنبؤ به، استخدم [الدوارة](/ar/components/feedback/spinner/). عندما لا تتوفر بيانات، استخدم [نائب نائب](/ar/components/feedback/placeholder/).

## مثال

:::example {id="components/skeleton/basic" label="جارٍ تحميل الملف الشخصي"}
:::

## بنية HTML

يوضح المثال أعلاه الحد الأدنى من الترميز: حاوية `sf-skeleton` بأشكال `sf-skeleton-text` في الداخل.

- `sf-skeleton` أكوام الأشكال عموديا دون ثغرات ويحمل صنف الرسوم المتحركة. بدون صنف الرسوم المتحركة الأشكال تبقى ثابتة.
- `sf-skeleton-text` يرسم شكلاً واحداً. اضبط ارتفاعه مع `sf-skeleton-text--size-*` وعرضه مع أدوات العرض (`w-full` أو `w-1/2`) أو أبعاد Framework.
- طبق فئات الشكل على الشكل نفسه: `sf-skeleton-circle` أو `sf-skeleton-square` أو `sf-skeleton-rounded` أو `sf-skeleton-icon`.
- إخفاء الحاوية من قارئات الشاشة مع `aria-hidden="true"` ووضع علامة على المنطقة التي تنتظر المحتوى مع `aria-busy="true"`.

## الأشكال المتاحة

### الشكل

بدون صنف شكل، الشكل هو خط نصي مع نصف قطر الزاوية المستخدم بواسطة الأزرار والحقول (`--sf-radius--ui`). الاستخدام `sf-skeleton-circle` لصورة أو رمز، `sf-skeleton-square` لزر أو صورة مصغرة مع زوايا التحكم، و `sf-skeleton-rounded` للحصول على بطاقة أو صورة مع دائرة نصف قطرها بطاقة (`--sf-radius--surface`). شكل بدون عرض أو ارتفاع واضح يشكل مربعًا عند خطوة حجمه. في الحجم `1`، فإنه يطابق ارتفاع زر. `sf-skeleton-icon` يطابق العرض إلى الارتفاع لأيقونة مربع أو، مع `sf-skeleton-circle`أو صورة رمزية مستديرة.

:::example {id="components/skeleton/overview" label="أشكال هيكل التحميل"}
:::

### الحجم

`sf-skeleton-text--size-1/7`, `sf-skeleton-text--size-7` • [مرجع الفصل](#الأصناف)

الفصول الدراسية `sf-skeleton-text--size-1/7` عن طريق `sf-skeleton-text--size-7` تعيين ارتفاع الشكل على Framework اكتب مقياس. للنص، اختر حجم الخط النهائي. يتطابق كل شريط مع ارتفاع حرف كبير (0.727 مرة حجم الخط، تقريبًا إلى بكسل متساوي): 8 و 10 و 12 و 14 و 18 بكسل للنص عند 12 و 14 و 16 و 20 و 24 بكسل. يتم تركيز كل شريط داخل ارتفاع الخط المقابل. تتكدس القضبان المتتالية مثل خطوط النص، وتحتفظ بالضبط بالمساحة التي يحتاجها النص حتى تظل الصفحة ثابتة عند وصول البيانات إلى المربعات. دائرة `--sf-skeleton-text--height` يحدد حجم الخط المستخدم لحساب الشريط والرمز والأشكال بدون أبعاد صريحة. تعيين `--sf-skeleton-text--line` بشكل منفصل لارتفاع الخط. خطوات `1/7`, `1/6`—  و `1/5` أرق من أي حجم نص. استخدمها لمقسم أو سطر أسفل عنوان.

:::example {id="components/skeleton/sizes" label="مقاسات الأشكال"}
:::

### الحركة

`sf-skeleton--animation-pulse`, `sf-skeleton--animation-wave`, `sf-skeleton--animation-none` • [مرجع الفصل](#الأصناف)

تتحكم صنف الحاوية في الحركة لكل شكل. يختلف `sf-skeleton--animation-pulse` بلطف التعتيم، `sf-skeleton--animation-wave` يكتسح تسليط الضوء على كل شكل، و `sf-skeleton--animation-none` يبقيها ثابتة. النظام يقلل تفضيل الحركة تعطيل كل من الرسوم المتحركة النبضية والموجة.

:::example {id="components/skeleton/motion" label="حركة هيكل التحميل"}
:::

## إمكانية الوصول

- إخفاء الأشكال من قارئات الشاشة مع `aria-hidden="true"` وإبقائها خارج ترتيب التركيز.
- قم بتعيين `aria-busy="true"` على المنطقة أثناء تحميل المحتوى الخاص بها، ثم `aria-busy="false"` بعد الاستبدال. إذا استغرق التحميل وقتًا طويلاً بشكل ملحوظ، فأعلن ذلك باستخدام نص `sr-only` أو منطقة `role="status"`.
- عند الفشل، استبدل الهيكل العظمي برسالة واضحة وإجراء للتعافي.
- في وضع الألوان القسري، تستخدم الأشكال لون نص النظام ويتم تعطيل تسليط الضوء.

## JavaScript

يسجل المكوّن صنف `Skeleton` التي تبني الحاوية والأشكال من المعلمات. يتوفر `SF.Loader` بحلول الوقت الذي تطلق فيه `sf-loader-init` على `window`. يمر `SF.Loader.ready('Skeleton', callback)` الصنف إلى رد الاتصال بمجرد تسجيله.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Skeleton', (Skeleton) => {
  const skeleton = new Skeleton({param: {count: 3, size: '1', width: '100%, 80%, 60%', animation: 'wave'}});
  document.querySelector('#comments').append(skeleton.render());
}));
```

وتشمل المعلمات `count` (1 —  الأشكال)، `size` (الارتفاع الخطوة)، `width` و `height` (القيم المنفصلة، واحدة لكل شكل، كنسبة مئوية أو Framework الأبعاد مثل `d2`), `animation` (الافتراضي) `pulse`أو، أو `wave` أو `none`)، و `variant` (`text`, `circle`, `square`أو، أو `rounded`). مجموعة `type: 'icon'` لشكل مربع. الحاوية يتلقى `aria-hidden="true"` تلقائيا. المكوّن لا يرسل أي أحداث.

## الأصناف

| الدور | الأصناف |
|:---|:---|
| بلوك | `sf-skeleton` |
| أجزاء | `sf-skeleton-circle`, `sf-skeleton-icon`, `sf-skeleton-rounded`, `sf-skeleton-square`, `sf-skeleton-text`, `sf-skeleton-text--size-1`, `sf-skeleton-text--size-1/2`, `sf-skeleton-text--size-1/3`, `sf-skeleton-text--size-1/4`, `sf-skeleton-text--size-1/5`, `sf-skeleton-text--size-1/6`, `sf-skeleton-text--size-1/7`, `sf-skeleton-text--size-2`, `sf-skeleton-text--size-3`, `sf-skeleton-text--size-4`, `sf-skeleton-text--size-5`, `sf-skeleton-text--size-6`, `sf-skeleton-text--size-7` |
| المعدّلات | `sf-skeleton--animation-none`, `sf-skeleton--animation-pulse`, `sf-skeleton--animation-wave` |

هذه الأصناف والمتغيرات تأتي من الإصدار CSS ويتم تحديثها مع كل إصدار.

## المتغيّرات

### التخصيص

استخدم هذه المتغيرات لتخصيص المكوّن. مثل السمات، تكون أسمائهم مستقرة. تتطلب إعادة تسمية أو إزالة واحدة إشعارًا مسبقًا في سجل التغيير. يترك Framework هذه المتغيرات غير محددة، بحيث يمكنك تعيينها على المكوّن نفسه (`.sf-skeleton`) أو أي سلف. أنها نمط حالة الراحة. تحوم، والتركيز، والضغط، وتعطيل، وأنماط الخطأ الأسبقية بحيث تظل تلك الحالات مرئية.

| المتغيّر | الضوابط. | افتراضي |
|:---|:---|:---|
| `--sf-skeleton-background-color` | قضبان مكاني والأشكال. | `var(--sf-skeleton-base)` |
| `--sf-skeleton-highlight-color` | تسليط الضوء على أن اكتساح على طول شريط في الرسوم المتحركة موجة. | `var(--sf-surface-container-active)` (يختلف حسب الرسوم المتحركة) |
| `--sf-skeleton-radius` | زوايا البار الدوائر تبقى مستديرة | `var(--sf-radius--ui)` |
| `--sf-skeleton-gap` | الفجوة بين القضبان المتكررة. تكدس خطوط النص دون هذه الفجوة. | `0` |
| `--sf-skeleton-animation-duration` | مدة نبضة واحدة أو موجة واحدة. | `calc(var(--sf-duration-slow) * 3)` (يختلف حسب الرسوم المتحركة) |

```css
.sf-skeleton {
  --sf-skeleton-radius: 0;
}
```

### الأجزاء الداخلية

المتغيرات المتبقية داخلية. المُعدِّلات تضبطها والأجزاء المكوّنة تقرأها. قد تتغير أسماءها وتنفيذها في أي إصدار، لذلك تجنب تعيينها في أنماط المشروع. تأتي الإعدادات الافتراضية من قاعدة الكتلة الأساسية (`.sf-skeleton`). حيث لا يتم سرد أي افتراضي، فقط المُعدِّلات تحدد المتغير.

| المتغيّر | افتراضي | مجموعات مجموعات |
|:---|:---|:---|
| `--sf-skeleton-duration` | `calc(var(--sf-duration-slow) * 3)` | `animation` |
| `--sf-skeleton-highlight` | `var(--sf-surface-container-active)` | `background-image` |
| `--sf-skeleton-text--bar` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-skeleton-text`: `calc(var(--sf-skeleton-text--height) * 0.727)` | `height`, `block-size`, `margin-top`, `margin-bottom`, `margin-block` |
| `--sf-skeleton-text--box` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-skeleton-text--size-1`: `var(--sf-ui-1--control-height)` | `width`, `inline-size`, `height`, `block-size` |
| `--sf-skeleton-text--height` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-skeleton-text--size-1`: `var(--sf-text-size-1)` | `--sf-skeleton-text--bar`, `height`, `block-size`, `margin-top`, `margin-bottom`, `margin-block`, `width`, `inline-size` |
| `--sf-skeleton-text--icon` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-skeleton-text--size-1`: `var(--sf-text-height-1)` | `width`, `inline-size`, `height`, `block-size` |
| `--sf-skeleton-text--line` | غير محدد. المغيرات تعيينها، على سبيل المثال `.sf-skeleton-text--size-1`: `var(--sf-text-height-1)` | `margin-top`, `margin-bottom`, `margin-block` |

## انظر أيضًا

- [مؤشّر الانتظار الدوّار](/ar/components/feedback/spinner/)
- [العنصر النائب](/ar/components/feedback/placeholder/)
- [مكون الهيكل العظمي الذكي](/ar/smart/feedback/skeleton/)
