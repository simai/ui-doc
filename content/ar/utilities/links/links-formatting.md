---
title: "الروابط"
description: "كيف ترتبط ألوان Core في نص الجسم، وكيفية وراثة لون النص المحيط، وكيفية وضع خط تحت."
---

# الروابط

يستخدم Core دور لون الارتباط للروابط في نص الجسم ويغير لونها عند التمرير، أو الصحافة، وبعد الزيارة. استخدم فئات `link-*` لوراثة لون النص المحيط أو نمط تسطير.

## مثال

### اللون الافتراضي

رابط بدون صنف ورابط مع صنف `link-…` يستخدم كلاهما دور لون الارتباط. مرر كل رابط واضغط عليه لرؤية الحالات.

:::example {id="utilities/links/links-formatting" label="روابط مع صنف link-… وبدونه"}
:::

### لون النصّ المحيط

تظهر الصنف أسفل كل مثال. مرر فوق الروابط. يستخدم `link-inherit` لون النص المحيط فقط عند الراحة. يستخدم `link-inherit-link` أيضًا عند التمرير.

:::example {id="utilities/links/links-inherit" label="link-inherit وlink-inherit-link"}
:::

### نمط التسطير

استخدم `underline` أو `hover:underline` لإظهار خط تحتي. استخدم `link-dotted` أو `link-dashed` لنمط الخط.

:::example {id="utilities/links/links-underline" label="link-dotted وlink-dashed"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `link-inherit` | `color: var(--sf-current); text-decoration-color: currentColor` | — |
| `link-inherit-link` | نفس في بقية وعند التحويم | — |
| `link-dotted` | `text-decoration-style: dotted` | — |
| `link-dashed` | `text-decoration-style: dashed` | — |
| `link-underline-none` | `text-decoration-line: none` في بقية وعند التحويم | — |

تنطبق كل صنف على الرابط نفسه أو الروابط داخل العنصر الذي يحمل الصنف.

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ لا توجد بادئات للحالات.

## الاستخدام

### اللون الافتراضي

Core ينطبق دور لون الارتباط إلى ثلاثة أنواع من الروابط:

- رابط بدون سمة `class`
- رابط يحتوي على اسم صنف يحتوي على `link-`، مثل `link-dotted`
- رابط يسبقه عنصر شقيق مع مثل هذه الصنف

| الحالة | النص وتسطير اللون |
|:--- |:--- |
| في بقية | `--sf-link` |
| تحوم | `--sf-link-hover` |
| نشط | `--sf-link-active` |
| زار | `--sf-link-visited` |

راجع [رابط الرابط](/ar/guide/colour/colour-roles/#أدوار-الألوان-الوظيفية) لمعرفة قيم الأدوار في السمات الفاتحة والظلام. يقع التسطير أسفل النص `--sf-a3`.

Core يحدد ألوان تحوم، نشطة، وزار لجميع الروابط باستثناء أزرار `sf-button`. يأخذ الارتباط مع الأصناف الأخرى لونه المريح من مكونه.

أداة الألوان على الرابط نفسه (`color-on-surface` أو صنف `color-*` أخرى) تتجاوز ألوان الحالة هذه لأن طبقة الأداة تتبع الطبقة الأساسية Core. أعط الرابط إشارة تحوم أخرى، مثل تسطير. انظر [طبقات التعاقب](/ar/guide/colour/cascade-layers/).

القاعدة الثالثة تبقي الروابط المجاورة بنفس اللون. في `<a class="link-dotted" href="/a">First</a> · <a class="font-bold" href="/b">Second</a>`، يأخذ الرابط الثاني لون الارتباط لأن الرابط السابق يحتوي على صنف `link-`، على الرغم من أن فئته الخاصة لا تحدد أي لون.

يستخدم ارتباط داخل عنصر مع صنف `disabled` لون النص المحيط والمؤشر الافتراضي.

### لون النصّ المحيط

يجب أن يتطابق الرابط الموجود في كتلة ملونة، مثل تنبيه أو تعليق على خلفية ملونة، مع النص المحيط.

- يستخدم `link-inherit` لون النص المحيط في الراحة. عند التمرير والضغط، يستخدم الرابط أدوار `--sf-link-hover` و `--sf-link-active` كإشارة تفاعلية.
- يستخدم `link-inherit-link` لون النص المحيط به في وضع السكون، وعند التمرير، وعند الضغط. حافظ على وضع خط تحت كإشارة مرئية.

```html
<p class="color-error">Could not save. <a href="/help" class="link-inherit">مزيد من المعلومات</a></p>
<div class="color-on-surface-variant link-inherit-link">
  <a href="/terms" class="underline link-dotted">الشروط</a>
</div>
```

### التسطير

الروابط ليس لها خط تحتي افتراضيا. استخدم [فصول الديكور النص](/ar/utilities/text-formatting/text-decoration/) لإضافة واحد. `underline` يظهر دائما الخط. `hover:underline` يظهر عند التحويم. يتبع الخط لون الرابط في كل حالة.

`link-dotted` و `link-dashed` نمط خط موجود. إقرانهم مع `underline` أو `hover:underline` لرؤية التأثير.

```html
<a href="/docs" class="underline link-dotted">التوثيق</a>
<a href="/faq" class="hover:underline link-dashed">الأسئلة</a>
```

`link-underline-none` يزيل يؤكد من الرابط ومن الروابط داخل الكتلة، سواء في بقية وعند التحويم.

## القيود

- إضافة `underline` أو `hover:underline` يعطي ارتباط صنف. للحفاظ على لون الارتباط، قم بإقرانه بصنف `link-…` مثل `link-dotted`. لا تحتوي فئات `link-*` على خيار تسطير صلب. لإعطاء روابط بدون طبقات في مقالة، ضعها في مشروعك CSS.
- في بقية، وصلة زار مع `link-inherit` أو `link-inherit-link` يستخدم `--sf-link-visited`.
- تنتمي فئات `link-*` إلى الطبقة الأساسية Core. يمكن للمرافق والمكونات ومشروع CSS تجاوزها. على سبيل المثال، لا يمكن لـ `link-underline-none` إزالة `underline` على نفس الرابط.
- هذه الأصناف ليس لها عرض الشاشة أو بادئات الدولة.
- يقر القراء بالنص المكتوب بخط تحته كرابط. يحتاج الرابط بدون خط تحت إلى لون مميز.

## انظر أيضًا

- [تنسيق النصّ](/ar/utilities/text-formatting/text-decoration/)
- [نمط زخرفة النصّ](/ar/utilities/text-formatting/text-decoration-style/)
- [رابط الرابط](/ar/guide/colour/colour-roles/#أدوار-الألوان-الوظيفية)
- [الرابط](/ar/components/navigation/link/)
