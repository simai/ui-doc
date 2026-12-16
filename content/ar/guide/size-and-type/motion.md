---
title: "الحركة"
description: "استخدم متغيّرات المدّة ومنحنى السرعة للتحكّم في الانتقالات والحركات في المشروع كله أو داخل كتلة واحدة."
---

# الحركة

يعرّف SIMAI Framework ثلاث مدد وأربعة منحنيات للسرعة على `:root`. تقرأ المكوّنات وأصناف الأدوات هذه المتغيّرات، مما يتيح ضبط الحركة من موضع واحد.

## متى تستخدمه؟

استخدم هذه المتغيّرات لإضافة انتقال سلس، أو تعديل سرعة الحركة في الواجهة، أو منح مكوّن مخصّص منحنى السرعة نفسه الذي يستخدمه مكوّن من الإطار.

## المتغيّرات

| المتغيّر | القيمة | الاستخدام |
| :--- | :--- | :--- |
| `--sf-duration-fast` | `0.1s` | استجابة قصيرة، مثل تغيّر اللون عند مرور المؤشّر |
| `--sf-duration-normal` | `0.3s` | المدّة الافتراضية لأصناف الانتقالات |
| `--sf-duration-slow` | `0.5s` | حركة أطول أو تغيير يشمل مساحة واسعة |
| `--sf-animation` | `cubic-bezier(.25, .8, .25, 1)` | منحنى السرعة للصنف `animation` |
| `--sf-ease-move` | `cubic-bezier(.65, 0, .35, 1)` | الحركة داخل الصفحة، وتستخدمها أصناف الانتقالات |
| `--sf-ease-enter` | `cubic-bezier(.19, 1, .22, 1)` | دخول ببداية سريعة وتوقّف سلس |
| `--sf-ease-exit` | `cubic-bezier(.65, 0, .4, 1)` | خروج سريع من دون تأخير |

يختلف منحنى الدخول عن منحنى الخروج. وإذا خرجت طبقة التراكب بمنحنى دخولها، فقد يبدو الخروج أبطأ مما توحي به مدّته.

## تفعيل الانتقال

تتغيّر الخصائص فورًا افتراضيًا. أضف صنفًا لتفعيل الحركة:

- تستخدم `transition` و`transition-colors` و`transition-opacity` و`transition-transform` وسائر [أصناف خصائص الانتقال](/ar/utilities/animation/animation-transition-property/) المتغيّرين `--sf-duration-normal` و`--sf-ease-move`.
- تختار `duration-fast` و`duration-normal` و`duration-slow` متغيّر المدّة. إذا لم تحدّد صنفًا لخاصية الانتقال، سيسري الانتقال على جميع الخصائص. عند جمع صنف المدّة بصنف `transition-*`، تتوقّف المدّة على ترتيب ورقة الأنماط لأن الصنفين يضبطانها. أعد تعريف المتغيّر كما في المثال أدناه.
- يبدأ `animation` ظهورًا تدريجيًا باستخدام `--sf-duration-normal` و`--sf-animation`. استخدم `animation-duration-fast` أو `animation-duration-normal` أو `animation-duration-slow` لتغيير مدّته.

تقرأ المكوّنات التي تدخل الشاشة وتخرج منها، كالإشعارات والأدراج، `--sf-ease-enter` و`--sf-ease-exit` مباشرةً. استخدم المتغيّرين في CSS الخاص بك. لا يقابلهما صنفا أدوات.

لمراعاة تفضيل النظام للحركة المخفّضة، أضف قاعدة للمشروع كما في المثال أدناه. يفعّل Core الحركة افتراضيًا.

## مثال

مرّر المؤشّر فوق كل عيّنة لمقارنة مدد انتقال اللون.

:::example {id="guide/fundamentals/motion" label="المدّة"}
:::

استخدم المتغيّرات نفسها لإنشاء انتقال في CSS الخاص بك:

```css
.project-panel {
    transition: transform var(--sf-duration-normal) var(--sf-ease-enter);
}
.project-panel--closing {
    transition-timing-function: var(--sf-ease-exit);
}
```

أعد تعريف متغيّر على المستوى العام أو داخل كتلة. يبطئ المثال الانتقالات التي تستخدم `--sf-duration-normal` داخل الكتلة:

```css
.project-onboarding {
    --sf-duration-normal: var(--sf-duration-slow);
}
```

لمراعاة تفضيل النظام للحركة المخفّضة:

```css
@media (prefers-reduced-motion: reduce) {
    :root {
        --sf-duration-fast: 0s;
        --sf-duration-normal: 0s;
        --sf-duration-slow: 0s;
    }
}
```
