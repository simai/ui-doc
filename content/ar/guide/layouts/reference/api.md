---
title: "واجهة البناء والعرض البرمجية"
description: "استخدم SF.Composition في المتصفح أو استورد وحدة ESM من توزيع ui."
---

# واجهة البناء والعرض البرمجية

في المتصفح، استخدم `SF.Composition`. على الخادم، استورد `distr/core/js/composition/index.mjs` من توزيع `ui`. توفر الوحدة صادرات تحمل اسمًا مطابقًا لأعضاء `SF.Composition` وتصدر الكائن نفسه كافتراضي. يمكن لمنتج من جانب الخادم استخدام التوزيع مباشرة.

| التشغيل | الغرض | النتيجة |
|:---|:---|:---|
| `resolveRecipe(recipe, context)` | يحل وصفة | وعد بحل كائن مع `document` و `dependencyReceipt` و `trace` و `diagnostics` |
| `validate(document, registry, options)` | يصادق على مستند بشكل متزامن | `valid` و `diagnostics` |
| `normalize(document, registry, options)` | التحقق من صحة وإنتاج الشكل الكنسي | `document`، `digest`، `dependencies` (الأصول والسندات)، و`diagnostics` |
| `render(document, context)` | يصادق على الوثيقة ويطبعها ويصيّرها | وعد بحل `html` و `assets` و `hydration` و `digest` و `diagnostics` |
| `extendRegistry(manifests, renderers)` | يجمع بين المدمج في وأنواع الموردة | قلم المحكمة |
| `createRegistry(manifests, renderers)` | يبني سجلا من القوائم الموردة وحدها | قلم المحكمة |
| `BUILTIN_TYPE_MANIFESTS` | يسرد الأنواع المضمنة | بيانات نوع مدمج |
| `checkPortValue(type, value)` | يصادق على [قيمة الطريق](/ar/guide/layouts/reference/value-types/) | إرجاع نسخة مجمدة أو رمي `TypeError`. |
| `VALUE_TYPES` | قوائم جميع أنواع القيم المدعومة | كل إدخال يحتوي على `summary` و `schema` و `check`. |
| `checkFragmentDescriptor(descriptor)` | يصادق على [واجهة وصف جزء واصف](/ar/guide/layouts/building/interface-fragments/#تحقق-من-صحة-واصف) | قائمة المشاكل. قائمة فارغة تشير إلى النجاح. |
| `publishEffects(effects, {origin})` | تنشر تأثيرات استجابة المنفذ من خلال مخرجات [مضيف الصفحة](/ar/guide/layouts/building/interface-fragments/#مضيف-الصفحة) على `<sf-page-host>` | `{published, refused}` |
| `compositionTypeFromSmartManifest(manifest)` | يستمد نوع تخطيط واضح من [العقد الإعلاني](/ar/guide/layouts/building/smart-component/#العقد-الإعلاني) المكوّن الذكي | نوع بيان |

في المتصفح، تحدد الوحدة تلقائياً `sf-composition-scope` و`sf-page-host` و`sf-fragment`. كما أنها تصدر وظائف التسجيل `defineCompositionScope()` و`definePageHost()` و`defineFragmentBoundary()`. يتوفر الأول فقط في `SF.Composition`. يقبل كل منها تسجيل عنصر مخصص، ويفترض `customElements`، ويتخطى العناصر المحددة بالفعل.

يأخذ المثال التالي وصفة إلى HTML:

```js
const assembled = await SF.Composition.resolveRecipe(recipe, {
  trustedContext: {scope: 'example-site-17'}, // site region supplied by the product
  inputs,            // simai.composition.inputs snapshot
  ports,             // {readReference, readInput} reads sources; the product implements it
  registry,          // type registry, if custom types are defined
  executionContract  // {contractDigest, registryDigest, rendererDigest}
});
if (!assembled.document) return showDiagnostics(assembled.diagnostics);
const result = await SF.Composition.render(assembled.document, {registry});
```

عند استخدام هذه العمليات، ضع في اعتبارك ما يلي:

- `ports` تزود منافذ قراءة المصدر ****، والتي يقوم المنتج بتنفيذها واستخدامها لفرض عمليات فحص الوصول. المنافذ المضيفة لمكوّن Smart منفصلة، وكذلك منافذ التوجيه، المتوفرة هنا باسم `compositionPorts`.
- بدون `registry`، لا يعترف التحقق من الصحة إلا بالأنواع المضمنة فقط. بالنسبة للأنواع المخصصة أو العقد الذكية، قم بالتحقق من صحة السجل وتقديمه باستخدام سجل من `extendRegistry([...])`. لا يعترف السجل الذي تم إنشاؤه باستخدام `createRegistry(list)` إلا بالقائمة الموردة. يؤدي حذف الأنواع المدمجة إلى فشل `layout.page` وغيرها من المدمجات مع `type_unknown`. تتوفر القوائم المدمجة في `SF.Composition.BUILTIN_TYPE_MANIFESTS`. الاتصال بـ `extendRegistry(list)` يعادل `createRegistry([...BUILTIN_TYPE_MANIFESTS, ...list])`.
- `render()` يتحقق من صحة الوثيقة ويطبعها. ينتج عن المستند غير الصالح `html` فارغ وشرح في `diagnostics`. يمكنك الاتصال بـ `render()` مباشرة.
- `render()` يحسب `digest` مع `crypto.subtle`. في المتصفح يتطلب ذلك سياق آمن مثل HTTPS أو `localhost`. HTTP عادي على مضيف آخر ينتج `composition_crypto_unavailable`. إذا كانت العقدة تفتقر إلى جهاز عرض، فإن تقديم العرض يتجاوزها ويبلغ عن `renderer_unavailable`. نشر النتائج فقط مع التشخيصات الفارغة.
- تسرد نتيجة `assets` تبعيات HTML، بما في ذلك `smart/<name>` للعقد الذكية و `composition/layout` للأعمدة. يقوم Loader بتحميل المكوّنات الذكية من علاماتها. بدون Loader، يتوافق `smart/<name>` مع `distr/smart/<name>/` في التوزيع. يتم توفير اعتماد `composition/layout` بواسطة مرافق الشبكة في `core.css` وليس لديه ملف توزيع منفصل. انظر [المدمج في أنواع](/ar/guide/layouts/introduction/levels/#المدمج-في-أنواع).
- يقوم المنتج بتنفيذ `ports` المستخدمة من قبل `resolveRecipe()` لقراءة المدخلات وإصدارات القالب الدقيقة بعد التحقق من الوصول. يعيد العارض استخدام البيانات التي تم حلها.

## سياق `render()`

مرر الحقول التالية في الوسيطة الثانية إلى `render(document, context)`:

| مفتاح | المعنى |
|:---|:---|
| `registry` | نوع التسجيل من `extendRegistry()` أو `createRegistry()`. الافتراضيات لأنواع المضمنة. |
| `options` | خيارات التحقق والتطبيع. استخدم `limits` استبدال الحدود الافتراضية، `supportedExtensions` - إعلان الدعم للتمديدات المطلوبة، و `ports` من أجل `layout.scope` منفذ التوجيه بيانات. مجموعة `unknown` إلى أن `'refuse'` (افتراضي) لرفض نوع عقدة غير مسجلة مع `type_unknown`أو، أو `'placeholder'` للوحة قماش محرر: `type_unknown` يصبح تحذيرا و `.sf-composition-unknown` العنصر النائب يعرض اسم النوع بدون بياناته أو مناطقه. تعيين `embedded: true` عندما تحتوي صفحة المضيف بالفعل على معلم رئيسي، على سبيل المثال على قماش محرر. في وضع مضمن، `layout.page` الرئيسية — `layout.region` تقديم كعناصر عادية مع `data-sf-composition-landmark="main"`* ترك واحد `<main>` على الصفحة. الافتراضي هو `false`. غير منطقي `embedded` القيمة غير صالحة. |
| `resolveBinding` | وظيفة `(binding, {document, node})` الاختيارية. يتلقى جهاز العرض نتيجته في `resolvedBindings`، مزوّدًا بمفتاح `target` الخاص بالربط. |
| `resolveSource` | وظيفة `(src, {node})` الاختيارية للمضيفين الذين يخزنون صورهم الخاصة. يمكن لعقدة `content.figure` أو `content.media` الاحتفاظ بمرجع مضيف مثل `media:<id>`. تحل الوظيفة إلى URL في وقت التصيير. تنطبق قواعد URL في المستند وتسمح أيضًا بعناوين URL `blob:` من نفس الأصل. يتم حذف URL غير صالح وتنتج `unsafe_url` في `diagnostics`. |
| `media` | دالة اختيارية `(ref, {node, field})` لمراجع الوسائط في منفذ المستند: في `src` لدى `content.figure` و`content.media` أو في `href` لدى `content.file` يحمل المستند مرجعًا بالشكل `media:<id>`، ويكون هذا المستند صحيحًا حتى من دون الدالة. عند العرض تعيد الدالة عنوانًا يُتحقق منه بقاعدة العناوين نفسها. من دون الدالة أو من دون عنوان تُرسم الكتلة عنصرًا نائبًا: الصورة حقلًا فارغًا بنسبتها (16:9 إن لم تكن لها نسبة)، والملف سطرًا باسمه من دون رابط، والملف الذي بلا اسم لا يُرسم على الصفحة إطلاقًا (وفي المحرّر سطرًا باسم فارغ)؛ ولا يُعرض المرجع نفسه بدل الاسم. يُضاف `media_unresolved` إلى `diagnostics`، وتُرسم الصفحة كاملة |

تحدد العقد Smart لغتهم على الصفحة، وبالتالي لا يحتاج السياق إلى لغة صفحة. يقبل كل من `validate(document, registry, options)` و `normalize(document, registry, options)` نفس `registry` و `options`.

## إدراج `result.html` في صفحة

يقوم عارضو العقدة المدمجون والذكيون بتجنب النص وقيم السمات. يرفض التحقق عناوين URL للروابط غير الآمنة (`unsafe_url`) والحقول المحظورة مثل `html` و `script` قبل التقديم. يمكنك إدراج `result.html` من هذه العارضات كعلامات، على سبيل المثال مع `innerHTML`. لا يحتوي الإخراج على برامج نصية. Loader تهيئة العناصر الذكية.

بالنسبة إلى [نوع مخصص](/ar/guide/layouts/reference/custom-type/)، يقوم عارض المشروع ببناء HTML ويجب أن يهرب من بيانات العقدة نفسها. يحدد المشروع أيضًا سياسة أمان المحتوى للصفحة (CSP).
