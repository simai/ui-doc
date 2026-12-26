---
title: "خطوط زخرفة النصّ"
description: "يضيف تسطيرًا أو خطًا زائدًا أو strokethrough أو يزيل الزخرفة من النص مثل الرابط."
---

# خطوط زخرفة النصّ

هذه الأصناف تُسَدِّد أو تُخطِط أو تضرب من خلال النص أو تزيل السطر. استخدمها لإزالة تسطير ارتباط أو إظهاره فقط عند التمرير أو وضع علامة على قيمة قديمة.

## مثال

### أنواع الخطوط

تبيّن التسمية فوق كل مثال اسم الصنف المستخدم فيه.

:::example {id="utilities/text-formatting/text-decoration" label="underline, overline, line-through, decoration-none"}
:::

### الحالات

البادئة تنطبق السطر فقط في تلك الحالة. مرر فوق الرابط الأول، وركز الثاني باستخدام علامة التبويب، ثم اضغط مع الاستمرار على الثالث.

:::example {id="utilities/text-formatting/text-decoration-states" label="hover:, focus:، وactive:"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `underline` | `text-decoration-line: underline` | — |
| `overline` | `text-decoration-line: overline` | — |
| `line-through` | `text-decoration-line: line-through` | — |
| `decoration-none` | `text-decoration-line: none` | — |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ بادئات الحالات: `active:`، `focus:`، `hover:`. مثال: `active:underline`.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## الاستخدام

تحدد الصنف نوع الخط. أضف فئات منفصلة إلى عنصر مع خط موجود لتعيين لونه وأسلوبه وسمكه وإزاحة:

```html
<a class="decoration-none hover:underline" href="/en/">التوثيق</a>
<p class="underline decoration-wavy decoration-error decoration-2">كلمة تحتوي على خطأ إملائي</p>
<span class="line-through color-on-surface-variant">₽1,990</span>
```

`decoration-none` يزيل خط العنصر الخاص. لإزالة خط رسمه سلف، قم بإزالته من ذلك السلف.

## القيود

- كل من `underline` و `overline` و `line-through` تقوم بتعيين خاصية `text-decoration-line` بأكملها. آخر واحد في سلسلة يفوز.
- يساعد التسطير القراء على التعرف على الرابط. إذا قمت بإزالته من رابط مضمن، فاحتفظ بإشارة مرئية، مثل لون متميز وتسطير على التمرير والتركيز.

## انظر أيضًا

- [لون زخرفة النصّ](/ar/utilities/text-formatting/text-decoration-color/)
- [نمط زخرفة النصّ](/ar/utilities/text-formatting/text-decoration-style/)
- [سماكة زخرفة النصّ](/ar/utilities/text-formatting/text-formatting-thickness/)
- [إزاحة خطّ التسطير](/ar/utilities/text-formatting/text-decoration-offset/)
- [الروابط](/ar/utilities/links/links-formatting/)
