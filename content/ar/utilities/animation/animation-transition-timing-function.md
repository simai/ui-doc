---
title: "دالة توقيت الانتقال"
description: "التحكم في معدل الانتقال: السرعة الثابتة أو التسارع أو التباطؤ أو كليهما."
---

# دالة توقيت الانتقال

`ease-*` فئات تعيين `transition-timing-function`، الذي يتحكم في كيفية تغير خاصية مع مرور الوقت. استخدامها لبداية لطيفة، توقف لطيف، أو سرعة ثابتة.

## مثال

مرر على مسار أو ركز عليه باستخدام علامة التبويب. تتحرك كل نقطة لمدة 0.5 ثانية (`duration-slow`). تحدد العلامة صنف التيسير الخاصة بها.

:::example {id="utilities/animation/animation-transition-timing-function" label="أربعة منحنيات لتوقيت الانتقال"}
:::

## الأصناف

| الصنف | CSS | القيم |
|:---|:---|:---|
| `ease-enter` | `transition-timing-function: var(--sf-ease-enter)` | — |
| `ease-exit` | `transition-timing-function: var(--sf-ease-exit)` | — |
| `ease-move` | `transition-timing-function: var(--sf-ease-move)` | — |
| `ease-linear` | `transition-timing-function: linear` | — |

للاطّلاع على الأسماء القديمة وبدائلها، انظر [أسماء الأصناف السابقة](/ar/guide/connection/updating/#أسماء-الأصناف-السابقة).

[الشروط](/ar/guide/utilities/conditions/): لا توجد بادئات لعرض النافذة؛ لا توجد بادئات للحالات.

تُستخرج قائمة الأصناف والمتغيّرات من ملف CSS الذي يتضمّنه الإصدار، وتُحدَّث مع كل إصدار.

## المتغيّرات

تستخدم هذه الأصناف رموز التصميم التالية من السمة. يؤثّر تغيير أي رمز في كل صنف ومكوّن وقاعدة تنسيق تستخدمه. اضبط قيمة الرمز في سمة المشروع لتطبّقها بصورة متّسقة. انظر [جميع رموز التصميم](/ar/guide/colour/all-tokens/).

| المتغيّر | القيمة الافتراضية |
|:---|:---|
| `--sf-ease-enter` | `cubic-bezier(.19, 1, .22, 1)` |
| `--sf-ease-exit` | `cubic-bezier(.65, 0, .4, 1)` |
| `--sf-ease-move` | `cubic-bezier(.65, 0, .35, 1)` |

## الاستخدام

### اختيار منحنى التوقيت

| الصنف | متى تستخدمه |
|:--- |:--- |
| `ease-linear` | سرعة ثابتة لمؤشرات التقدم أو الدوران |
| `ease-in` | مغادرة العنصر: تسريع دون إبطاء |
| `ease-out` | عنصر الدخول: ابدأ بسرعة وسهولة التوقف |
| `ease-in-out` | الحركة داخل الصفحة: سهولة الدخول والخروج |

```html
<div class="duration-normal ease-out hover:shadow-overlay">بطاقة</div>
```

### منحنيات التوقيت في السمة

فئات `transition-*` و `animation` استخدام منحنيات السمة، `--sf-ease-move` و `--sf-animation`. يوفر المظهر أيضًا `--sf-ease-enter` للمداخل و `--sf-ease-exit` للمخارج. استخدم هذه الرموز في المشروع CSS للقواعد المخصصة. ليس لديهم أصناف مساعدة مقابلة هنا.

```css
.my-drawer {
  transition: transform var(--sf-duration-normal) var(--sf-ease-enter);
}
```

## القيود

- `ease-*` و `transition-*` تعيين نفس الخاصية مع خصوصية متساوية. يحدد ترتيب ورقة الأنماط النتيجة، لذلك احتفظ بها على عناصر منفصلة.
- تنطبق وظيفة التوقيت فقط على التحولات. لا يغير الرسوم المتحركة CSS في `animation`.
- هذه العائلة ليس لديها منظر أو بادئات الدولة.

## انظر أيضًا

- [مدة الانتقال](/ar/utilities/animation/animation-transition-duration/)
- [تأخير الانتقال](/ar/utilities/animation/animation-transition-delay/)
- [الخاصية التي يسري عليها الانتقال](/ar/utilities/animation/animation-transition-property/)
