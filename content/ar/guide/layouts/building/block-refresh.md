---
title: "تحديث الكتلة"
description: "SF.FragmentRefresh تحديث مخطط أو جدول أو عداد من خلال الروابط والنماذج الخاصة بها. تبقى بقية الصفحة في مكانها، ولا تزال الروابط تعمل بدون JavaScript."
---

# تحديث الكتلة

غالبًا ما يكون للكتلة الموجودة على صفحة التطبيق عناصر تحكم خاصة بها، مثل محدد أسبوع أو شهر على مخطط أو مرشح على جدول. عندما يتبع المستخدم أحد هذه الروابط، يمكن لـ `SF.FragmentRefresh` تحديث تلك الكتلة فقط. السفينة API مع Core وتنفذ [واجهة جزء القياسية](/ar/guide/layouts/building/interface-fragments/) (`simai.interface-fragment` 1.1.1، العقد 1).

أعلن الكتلة في الترميز. لا يلزم رمز تطبيق لكل كتلة. استخدم روابط `<a href>` العادية ونماذج `<form method="get">`. بدون JavaScript، يقومون بتحميل الصفحة بمعلمات URL المطلوبة.

## مكّن تحديث الكتلة

مكّن تحديث الحظر مرة واحدة في غلاف الصفحة:

```html
<script>
  SF.FragmentRefresh.enable({scope: '/admin'});
</script>
```

| الخيار | الغرض | القيمة الافتراضية |
|:---|:---|:---|
| `scope` | بادئة المسار حيث ينطبق تحديث الكتلة | `/` |
| `onFullLoad` | وظيفة تسمى مع `(url, reason)` بدلا من تحميل الصفحة الكاملة | — |
| `timeoutMs` | مهلة الاستجابة في ميلي ثانية | `10000` |

| عضو | السلوك |
|:---|:---|
| `enable(options)` | تمكين منع التحديث على الصفحة. مكالمة لاحقة تحل محل الإعدادات. |
| `disable()` | تعطيلات منع التحديث وإجهاض الطلبات المعلقة. |
| `refresh(element, url, {history})` | يقوم بتحديث الكتلة في URL المحدد من برنامج نصي. استخدم `push` (افتراضي) أو `replace` أو `none` لـ `history`. |
| `contract` | `1`، نسخة العقد التي يدعمها Core. |
| `enabled` | `true` أثناء تمكين تحديث الكتلة. |

الكائن متاح بمجرد تنفيذ `core.js`، بدءًا من `core.runtime` 1.69.0. اتصل بـ `enable()` لتنشيطه.

## علامة البلوك

```html
<section data-sf-fragment="env.load-history"
         data-sf-fragment-keys="period scale"
         data-sf-fragment-mode="data"
         data-sf-fragment-contract="1">
  <nav aria-label="الفترة">
    <a href="?period=7d">Week</a>
    <a href="?period=30d">Month</a>
  </nav>
  <nav data-sf-fragment-history="replace" aria-label="المقياس">
    <a href="?scale=linear">Linear</a>
    <a href="?scale=log">Logarithmic</a>
  </nav>
  <sf-chart-line data-sf-fragment-part="network"></sf-chart-line>
  <script type="application/json" data-sf-fragment-data>{"parts": {"network": {"data": []}}}</script>
</section>
```

| السمة أو العنصر | الغرض |
|:---|:---|
| `data-sf-fragment` | اسم كتلة، فريدة من نوعها على الصفحة وتحتوي على فترة، مثل `env.load-history`. |
| `data-sf-fragment-keys` | ما يصل إلى 16 اسم معلمة URL مفصولة عن الفضاء مملوكة لهذه الكتلة. |
| `data-sf-fragment-mode` | في وضع `data` يقوم الخادم بإرجاع البيانات للأجزاء الفردية. في وضع `html` يقوم بإرجاع الترميز للكتلة بأكملها. |
| `data-sf-fragment-contract` | نسخة العقد، `1`. |
| `data-sf-fragment-reads` | المعلمات الاختيارية التي تملكها كتلة أخرى أن هذه الكتلة تعتمد على. |
| `data-sf-fragment-port` | منفذ بيانات الكتلة الاختياري في النموذج `<standard>@<major version>`. |
| `data-sf-fragment-part` | يحدد جزءًا يمكن تحديث حقول الخادم في وضع `data`. |
| `<script type="application/json" data-sf-fragment-data>` | بيانات الكتلة الأولية في وضع `data`، بنفس تنسيق استجابة الخادم. |
| `data-sf-fragment-history="replace"` | الروابط في المجموعة تحل محل إدخال التاريخ الحالي. |
| `data-sf-fragment-sets` | المعلمات التي تم تعيينها بواسطة ارتباط أو مجموعة عندما لا يمكن استنتاجها من روابط المجموعة. |
| `data-full-load` | يجبر رابط أو نموذج داخل الكتلة لتحميل الصفحة الكاملة. |

كل معلمة URL لديها مالك واحد. إذا أعلنت كتلتان عن نفس المعلمة أو اسم الكتلة، فكلاهما يعودان إلى روابط الصفحة الكاملة العادية. يسجل Core خطأ وحدة تحكم واحدة ويرسل `sf-fragment-conflict` على المستند.

## أي الروابط مؤهلة؟

Core يعالج رابط كتلة أو `GET` شكل فقط عندما يكون لها URL يشارك أصل الصفحة ومسارها ويختلف فقط في المعلمات التي تملكها الكتل. ال URL يتم تجاهل جزء لهذه المقارنة. المعلمات التي لا كتلة يعلن تنتمي إلى الصفحة. المتصفح أو [الملاحة في المنطقة](/ar/guide/layouts/building/region-navigation/) يعالج التغييرات في معلمات الصفحة، والمسارات الأخرى، `POST` نماذج، نقرات باستخدام Ctrl أو Cmd أو Shift أو Alt، وروابط مع `target`, `download`أو، أو `data-full-load`.

## طلب الخادم والاستجابة

Core يرسل `GET` إلى الرابط URL، مع الحفاظ على القيم الحالية لمعلمات الكتل الأخرى. يرسل `X-SIMAI-Fragment: <block name>` أو `X-SIMAI-Fragment-Mode: data` أو `html` و `X-SIMAI-Fragment-Contract: 1`. يقوم الخادم بإرجاع HTTP 200 دون إعادة التوجيه، ويتضمن أصداء `X-SIMAI-Fragment` و `X-SIMAI-Fragment-Contract` كلا ترويسات الطلب في `Vary`، ويحدد `Cache-Control: private, no-store`.

في وضع `data`، ارجع حتى 256 كيلوبايت من JSON:

```json
{
  "fragment": "env.load-history",
  "contract": 1,
  "state": "populated",
  "url": "/admin/servers/12?period=30d&scale=linear",
  "keys": {"period": "30d"},
  "parts": {"network": {"data": []}}
}
```

- `state` هو `populated` أو `empty` أو `no-access`. يتلقى كتلة `data-sf-fragment-state`. أجزاء دون دولتهم الخاصة تتلقى `data-state`.
- `url` و `keys` تحديد URL الخادم المطبق. Core يكتبه إلى شريط العناوين.
- `parts` يحتوي فقط على أجزاء تنتمي إلى هذه الكتلة وحقولها، والتي يمكن أن تكون خصائص العنصر أو سمات `data-*`.

في وضع `html`، قم بإرجاع العنصر الخارجي بأكمله كجذر واحد بنفس اسم الكتلة.

يقوم Core بالتحقق من صحة الاستجابة بأكملها قبل تطبيقها في خطوة واحدة. ثم يسجل URL في إدخال تاريخ جديد، أو يحل محل الإدخال الحالي لمجموعة تحمل علامة `data-sf-fragment-history="replace"`. يبقى موضع التمرير دون تغيير، ويظل التركيز على الرابط المنشط، وينتقل `aria-current` إلى الروابط التي تطابق القيم المطبقة.

## الطلبات المعلقة والأخطاء

- كل كتلة لديها طلب نشط واحد. الطلب الجديد يلغي سابقه، ويتجاهل Core الاستجابات المتأخرة.
- بعد 150 مللي ثانية، يظهر هيكل مؤقّت داخل الكتلة دون تغيير ارتفاعه.
- فشل الشبكة، مهلة (10 ثوان افتراضيا)، أو استجابة 5xx يظهر حالة خطأ مع زر إعادة المحاولة داخل كتلة (`sf-fragment-error`).
- Core يسقط مرة أخرى إلى تحميل صفحة كاملة لاستجابة 4xx، أو إعادة التوجيه، أو رأس التأكيد المفقود أو غير المتطابق، أو الاسم غير المتطابق، أو الجذر، أو الجزء، أو المنفذ، أو العقد، أو نوع المحتوى غير المتوقع، أو JSON غير صالح. ينبعث من `sf-fragment-fallback` مع السبب. يمكن للخادم بعد ذلك إظهار صفحة تسجيل الدخول أو رفض الوصول أو عدم العثور على الصفحة المناسبة. لا يتم تحديث الكتلة جزئيًا أبدًا.
- العقد 1 لا يدعم التحديث القائم على المؤقت.

## كتل ذات الصلة, إلى الوراء, وإلى الأمام

عندما تغير كتلة معلماتها، فإنها تصدر `sf-fragment-parameters`. كل كتلة تسرد تلك المعلمات في `data-sf-fragment-reads` تنعش من خلال طلبها الخاص. يسجل المالك فقط URL مرة واحدة.

قم بتحديث الكتل المتأثرة إلى الخلف وإلى الأمام دون إعادة تحميل الصفحة عندما يختلف إدخالان فقط في معلمات الكتلة. Core يمثل إدخالات التاريخ الخاصة به ويترك الإدخالات التي أنشأها المنتج وحده.

## الأحداث

| الحدث | عندما يطلق النار | `detail` |
|:---|:---|:---|
| `sf-fragment-refresh` | قبل الطلب. قابل للإلغاء. | `{fragment, url, mode}` |
| `sf-fragment-load` | بعد أن يُصبح الحجب | `{fragment, url, mode, state}` |
| `sf-fragment-error` | تظهر حالة خطأ مع إجراء إعادة المحاولة. | `{fragment, url, reason}` |
| `sf-fragment-fallback` | الصفحة تعود إلى التحميل الكامل. | `{fragment, url, reason}` |
| `sf-fragment-parameters` | تتغير معالم الكتلة. | `{type: 'parameters-changed', value, fragment}` |
| `sf-fragment-conflict` | كتلتين المطالبة نفس المعلمة أو الاسم. | `{kind, name, ids}` |

## انظر أيضًا

- يشرح [التنقّل بين مناطق الصفحة](/ar/guide/layouts/building/region-navigation/) كيفية استبدال منطقة المحتوى بالكامل.
- يصف [مقاطع الواجهة](/ar/guide/layouts/building/interface-fragments/) المعيار الذي يحدد تحديث الكتلة.
