---
title: "الرموز التعبيرية"
description: "أضف رمزًا تعبيريًا إلى النصّ واختر وصفه ودرجة لون البشرة عند الحاجة."
profile: reference
---

# الرموز التعبيرية

:badge[sf-emoji]{variant=outline scheme=on-surface size=1/2} :badge[1.1.1]{variant=outline scheme=on-surface size=1/2}

`sf-emoji` متقاعد من SIMAI Framework (C187 (8)). يبقى مظهره كما هو حتى 2027-01-01، ويتم تسجيل استخدامه الأول على الصفحة في `SF.deprecations`. في الترميز الجديد، أدخل حرف emoji مباشرة. استخدم [الأيقونات](/ar/components/content/icons/) والكلمات لتوصيل الحالة والإجراءات.

تصف الأقسام التالية الترميز القديم للصفحات التي لا تزال تستخدمها.

## مثال

:::example {id="components/emoji/overview" label="رمز تعبيري ضمن السطر"}
:::

## بنية HTML

يوضح المثال أعلاه الحد الأدنى من الترميز: `<span class="sf-emoji">` يحتوي على الحرف.

- بدون صنف حجم، يستخدم الرموز التعبيرية حجم `1` مثل النص العادي.
- إعطاء الرموز التعبيرية ذات مغزى `role="img"` و `aria-label`. للحصول على الرموز التعبيرية الزخرفية، استخدم `aria-hidden="true"` (انظر إمكانية الوصول).

## الأشكال المتاحة

### الحجم

الأحجام `1/3` و `1/2` و `1` و `2` و `3` تتطابق مع مقياس النص. اختر حجم الخط المحيط. يزيد رمز تعبيري كبير الحجم من ارتفاع الخط: يرفعه حجم 2 رمز تعبيري في خط بحجم 1 من 24 بكسل إلى 28 بكسل، ويزيد حجم 3 رموز تعبيرية إلى 36 بكسل. ضع رمز تعبيري كبير خارج الفقرة.

:::example {id="components/emoji/sizes" label="أحجام الرموز التعبيرية"}
:::

## إمكانية الوصول

- إعطاء حرف ذات مغزى `role="img"` ووصفية `aria-label`. وإلا قارئ الشاشة قد يعلن اسم النظام أو تخطي ذلك.
- إخفاء الأحرف الزخرفية مع `aria-hidden="true"`.
- إضافة نص كلما تشير الرموز التعبيرية إلى حالة أو خطأ أو إجراء.

:::example {id="components/emoji/semantics" label="رموز تعبيرية زخرفية وأخرى تنقل معنى"}
:::

## JavaScript

يعمل ترميز `sf-emoji` بدون JavaScript. يسجل المكوّن صنف `Emoji`، والتي تبني عنصرًا من هذه المعلمات: `emoji` للشخصية، `name` لرمز قصير بدلاً من ذلك، `label` أو `title` للاسم الذي يمكن الوصول إليه، `decorative` لإخفاء الحرف من التقنيات المساعدة، و `size`. بدون `decorative`، يحصل العنصر على `role="img"` و `aria-label`. لا يصدر المكوّن أي أحداث.

`skin` يحدد لون البشرة. استخدم `1`  —  `5` أو `light` أو `medium-light` أو `medium` أو `medium-dark` أو `dark`. لون البشرة جزء من الشخصية. ترفق الصنف معدلًا للرموز التعبيرية التي تدعمه، مثل اليدين والأشخاص، وتترك الشخصيات الأخرى دون تغيير.

`SF.Loader` تصبح متاحة في الحدث `sf-loader-init` على `window`. `SF.Loader.ready('Emoji', callback)` يوفر الطبقة بمجرد تسجيله.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Emoji', (Emoji) => {
  const emoji = new Emoji({param: {emoji: '🎉', label: 'Celebration', size: '2'}});
  const wave = new Emoji({param: {emoji: '👋', label: 'يد تلوّح', skin: 'medium'}});
  document.querySelector('#release-note').prepend(emoji.render(), wave.render());
}));
```

## الأصناف

| البند | الأصناف |
|:---|:---|
| الأحجام والأحجام | `sf-emoji--size-1`, `sf-emoji--size-1/2`, `sf-emoji--size-1/3`, `sf-emoji--size-2`, `sf-emoji--size-3` |

هذه الأصناف والمتغيرات تأتي من الإصدار CSS ويتم تحديثها مع كل إصدار.

## المتغيّرات

يقرأ المكوّن هذه المتغيرات الداخلية ويقوم بتعيينها. يوضح الجدول كيف تؤثر على مظهره. قد تتغير أسمائهم وهيكلهم. استخدم الرموز المشتركة لنمط مشروع وقوالب مكون ذكي لتخصيص العرض التقديمي الداخلي (انظر [متغيرات المكوّن](/ar/guide/components/what-is/#متغيرات-المكوّن)). تأتي الافتراضات من قاعدة الكتلة الأساسية (`.sf-emoji`). فقط المتغيرات تعيين المتغيرات مع عدم وجود قيمة أساسية.

| المتغيّر | افتراضي | الضوابط. |
|:---|:---|:---|
| `--sf-emoji--font-family` | `"Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", emoji, sans-serif` | `font-family` |
| `--sf-emoji--font-size` | `var(--sf-text-size-1)` | `font-size` |
| `--sf-emoji--line-height` | `var(--sf-text-height-1)` | `height`, `block-size`, `width`, `inline-size`, `line-height` |

## انظر أيضًا

- [الأيقونات](/ar/components/content/icons/)
