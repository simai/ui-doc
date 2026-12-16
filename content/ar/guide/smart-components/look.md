---
title: "المظهر"
description: "اختر إعدادًا أو قالبًا أو مكوّنًا جديدًا. استخدم متغيرات CSS العامة لصيغ مكوّنات النمط على مستوى السمة أو التجميع أو الجزء."
---

# المظهر

تعتمد كيفية تخصيص مكوّن ذكي على ما تريد تغييره. تشرح هذه الصفحة كيفية اختيار نهج، ومتغيرات CSS التي يمكن للصفحة تعيينها، وكيفية ظهور الحالات على عنصر المضيف، وكيف تصل المتغيرات إلى أجزاء داخل التجميع.

## الإعدادات والقوالب والمكوّنات الجديدة

| ما هي التغييرات | ما لاستخدام |
|:---|:---|
| اللون والحجم والكثافة ونصف قطر الزاوية أو الرمز | A **إعداد** على القالب الموجود |
| ترتيب الأجزاء نفسها أو المكوّنات التي تجعلها، بنفس الواجهة | أ **قالب** |
| الواجهة أو المنفذ المضيف | A **مكوّن جديد** سميت لغرضها |

قوالب الاسم للتخطيط، مثل `rows` أو `cards` أو `rail`. احفظ أسماء المنتجات خارج أسماء القوالب. يستخدم المثال `sf-record-list` كعلامة توضيحية. لا يتضمن التوزيع ذلك.

```html
<sf-record-list collection="orders" template="cards" size="1/2"></sf-record-list>
```

## ما يمكن أن صفحة نمط

يعلن المكوّن عن جوانب مظهره التي يمكن للصفحة تخصيصها:

- `css-variables` هو **مطلوب**. أعلن 5 — 10 متغيرات عامة، كل منها بنوعه والحالة التي يقوم بتصميمها.
- `parts` اختياري. يسرد فئات CSS التي يمكن للصفحة استهدافها. يتم عرض المكوّنات في ضوء DOM، لذلك تستهدف الصفحات هذه الأجزاء باستخدام محددات الأصناف بدلاً من `::part`.

يعلن المكوّن المدمج في `sf-switch`:

```json
"css-variables": {
  "--sf-switch-color": {"type": "color", "state": "default"},
  "--sf-switch-background-color": {"type": "color", "state": "default"},
  "--sf-switch-border-color": {"type": "color", "state": "default"},
  "--sf-switch-border-width": {"type": "length", "state": "default"},
  "--sf-switch-radius": {"type": "length", "state": "default"},
  "--sf-switch-gap": {"type": "length", "state": "default"},
  "--sf-switch-checked-background-color": {"type": "color", "state": "checked"},
  "--sf-switch-checked-thumb-color": {"type": "color", "state": "checked"}
},
"host-states": {"data-inherited": "boolean"}
```

فئات أخرى داخلية للمكوّن. تغيير القالب يمكن كسر أنماط الصفحة التي تستهدفهم.

## متغير لكل ولاية

- إعطاء كل حالة مرئية يمكن للصفحة إعادة تلوين متغيرها العام الخاص بها، مثل `--sf-switch-checked-background-color`.
- في قاعدة أسلوب الحالاتة، اقرأ المتغير العام واستخدم رمز الدور كتراجع:

  ```css
  .sf-switch:has(input:checked):not(:has(input:disabled)) .sf-switch-toggler {
    --sf-switch-toggler--background-color: var(--sf-switch-checked-background-color, var(--sf-primary));
  }
  ```

- تعكس أي حالة تحدد المظهر على العنصر المضيف وتعلنه في `host-states`. انظر [الترميز والقوالب](/ar/guide/smart-components/markup/).
- عندما يقرأ الكود متغير `--sf-<tag>-<name>` مع تراجع، أعلن المتغير في `css-variables`. التحقق من الصحة يرفض المتغيرات غير المعلنة المستخدمة بهذه الطريقة.

## متغير الأسبقية

يمكنك تعيين متغير على أربعة مستويات: السمة، التجميع الخارجي، التجميع المتداخل، والجزء الفردي. أقرب قيمة لها الأسبقية. لا تؤثر القيمة المحددة على جزء واحد على الأخ الذي يحمل نفس العلامة.

```css
/* entire theme */
:root { --sf-switch-checked-background-color: var(--sf-success); }
/* one assembly */
#checkout { --sf-switch-checked-background-color: var(--sf-primary); }
/* one part of the assembly by role */
#checkout [data-sf-role=gift] { --sf-switch-checked-background-color: var(--sf-warning); }
```

## تعريض المتغيرات من خلال التجميع

الجمعية تعلن المتغيرات من أجزائها المتاحة للصفحة. تعيينها على العنصر المضيف للجمعية أو استهداف جزء من دورها, على سبيل المثال `[data-sf-role=gift]`. طبقة المقدمة من خلال بوابة يحمل القيم المحسوبة للمتغيرات المعلن عنها المضيف معها.

## انظر أيضًا

- [الترميز والقوالب](/ar/guide/smart-components/markup/) يصف كيف يعرض الترميز الحالة.
- [الأسماء والمصطلحات المشتركة](/ar/guide/smart-components/names/) يفسر لماذا اسم العلامة يغفل المظهر.
- يغطي [النوافذ واللوحات](/ar/guide/smart-components/layers/) الطبقات المقدمة من خلال البوابات.
