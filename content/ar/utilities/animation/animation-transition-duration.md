---
title: "مدة الانتقال"
description: "تعيين انتقال سريع أو طبيعي أو بطيء بين حالات العناصر."
---

# مدة الانتقال

`duration-*` فئات تعيين `transition-duration` باستخدام واحدة من ثلاث رموز توقيت. استخدامها للتحكم في مدى سرعة تغيير عنصر عند التحويم, التركيز, أو تغيير صنف.

## مثال

مرر على مسار أو ركز عليه باستخدام علامة التبويب. كل نقطة تقطع نفس المسافة. تتغير المدة فقط. كل تسمية تعطي الطبقة على النقطة.

:::example {id="utilities/animation/animation-transition-duration" label="ثلاث مدد للانتقال"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `duration-fast` | `transition-duration: var(--sf-duration-fast); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `duration-normal` | `transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `duration-slow` | `transition-duration: var(--sf-duration-slow); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ لا توجد بادئات للحالات.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-duration-fast` | `0.1S` |
| `--sf-duration-normal` | `0.3S` |
| `--sf-duration-slow` | `0.5S` |

## الاستخدام

### اختيار المدّة

| الصنف | رمز التصميم | القيمة |
|:--- |:--- |:--- |
| `duration-fast` | `--sf-duration-fast` | 0.1 ثانية |
| `duration-normal` | `--sf-duration-normal` | 0.3 ثانية |
| `duration-slow` | `--sf-duration-slow` | 0.5 ثانية |

التحولات السريعة تناسب تحوم واضغط على ردود الفعل. استخدم العادي لتغييرات اللون والظل، أو بطيئة للحركات الكبيرة.

### الجمع بين دوالّ التوقيت والتأخير

بدون صنف `transition-*`، يغطي الانتقال جميع العقارات لأن `transition-property` افتراضي إلى `all`. أضف التيسير والتأخير مع `ease-*` و`delay-*`:

```html
<a class="duration-fast ease-enter hover:color-primary" href="#">رابط</a>
```

### مدّة الانتقال لأصناف transition-*

تحدد فئات [الخاصية التي يسري عليها الانتقال](/ar/utilities/animation/animation-transition-property/) مدتها الخاصة باستخدام `--sf-duration-normal`. لتغييرها، قم بتجاوز الرمز المميز على العنصر أو السلف:

```css
.my-panel {
  --sf-duration-normal: var(--sf-duration-slow);
}
```

## القيود

- `duration-*` و `transition-*` فئات تعيين نفس الخاصية مع نفس التحديد. ترتيب ورقة الأنماط يحدد أي انتصارات. استخدام تجاوز رمز على العنصر كما هو موضح أعلاه.
- هذه الأصناف لا تستجيب لتفضيل الحركة المخفض للنظام (`prefers-reduced-motion`).
- هذه العائلة ليس لديها منظر أو بادئات الدولة.

## انظر أيضًا

- [الخاصية التي يسري عليها الانتقال](/ar/utilities/animation/animation-transition-property/)
- [دالة توقيت الانتقال](/ar/utilities/animation/animation-transition-timing-function/)
- [تأخير الانتقال](/ar/utilities/animation/animation-transition-delay/)
- [مدة الحركة](/ar/utilities/animation/animation-duration/)
