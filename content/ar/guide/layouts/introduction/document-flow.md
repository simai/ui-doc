---
title: "كيف يجري البناء؟"
description: "يحل البناء وصفة ولقطة بيانات في مستند، ثم يجعل المستند HTML."
---

# كيف يجري البناء؟

يحل البناء وصفة ولقطة بيانات في مستند، ثم يعرض المستند كـ HTML. تحدد كل خطوة ما إذا كان يمكن للصفحة المتابعة إلى النشر.

## من الوصفة إلى HTML

كل بناء يتبع نفس التسلسل:

```text
Recipe + snapshot of settings and content
              ↓ SF.Composition.resolveRecipe()
     Document + dependency list
              ↓ SF.Composition.render()
        HTML + resources + hydration metadata
```

1. **حل الوصفة.** يقرأ الإطار الوصفة، ويتلقى الإعدادات والمحتوى المسموح به من المنتج، ويوسع فقط القوالب والمتغيرات المحددة.
2. **التحقّق وتوحيد الصيغة.** يقوم الإطار بالتحقق من صحة الشجرة الناتجة كوثيقة، وتحويلها إلى شكل قانوني، وحساب بصمات الأصابع.
3. **العرض.** A referer هي دالة خاصة بالنوع تنتج ترميزًا. يؤدي تقديم المستند إلى تحويل المستند إلى HTML وسرد الأصول المطلوبة.

## الكل أو لا شيء

خطأ في أي خطوة يوقف البناء بأكمله. كل من `document` وقائمة التبعية هي `null`، والتشخيص يفسر الفشل. لا يوجد مستند جزئي للنشر. رفض الوصول إلى النص، وعدم تطابق مراجعة القالب، ودورة مرجعية، أو حد تجاوز كل فشل البناء.

تنطبق نفس القواعد على المعاينات والنشر وإعادة البناء بعد تغيير القالب أو المحتوى. يمكنك تتبع النتيجة إلى مدخلاتها، ولا تصبح الصفحة غير المكتملة نشطة أبدًا.

## يستخدم العارض البيانات التي تم حلها

بمجرد وجود المستند، يستخدم المُصيِّر **المتغيرات والبيانات الموجودة بالفعل في**. وهذا يجعل النتيجة قابلة للتكرار: ينتج مستند معين نفس HTML على الخادم وفي المتصفح.

## عندما يولد المنتج وصفة

يمكن للمنتج إنشاء وصفة خاصة به. على سبيل المثال، يقرأ مولد موقع ثابت علامة الانحدار والإعدادات الموروثة من الموقع والقسم والصفحة، ويولد وصفة، ويمررها إلى منشئ الإطار. يحول مقدمو المنتج الوثيقة الناتجة إلى HTML ثابت.

```text
Markdown + site settings
             ↓ product adapter
           Recipe
             ↓ resolveRecipe()
          Document
             ↓ product renderers
       static HTML
```

يقرأ المنتج الملفات المصدر ويحل الإعدادات الموروثة. يحدد المعيار المشترك كيفية إنشاء الشجرة والتحقق من صحتها. يتضمن تقرير الصفحة بصمات أصابع لكل من الوصفة والوثيقة حتى تتمكن من تتبع الإخراج إلى مدخلاته.

يمكن لمنتج من جانب الخادم استخدام وحدة التركيب مباشرة من توزيع `ui`. تشحن وحدات ESM إلى جانب Core في `distr/core/js/composition/`. في المتصفح، يتوفر `SF.Composition` بمجرد تنفيذ Core (`core.min.js` أو `core.js`). يمكنك استخدامه قبل حريق [أحداث Loader](/ar/guide/connection/loader/#أحداث-المحمّل).

على الخادم أو في بناء Node.js، قم باستيراد الوحدة النمطية من التوزيعة. تتطابق الصادرات المسماة من `index.mjs` مع أعضاء `SF.Composition`، بما في ذلك `resolveRecipe` و `validate` و `normalize` و `render` و `extendRegistry` و `createRegistry` و `BUILTIN_TYPE_MANIFESTS` و `compositionTypeFromSmartManifest`. التصدير الافتراضي هو كائن `Composition`:

```js
import { readFile } from 'node:fs/promises';
import { render, extendRegistry, compositionTypeFromSmartManifest } from './ui/distr/core/js/composition/index.mjs';

// يحدّد ملف البيان في نسخة التوزيع نفسها نوع المكوّن الذكي.
const button = JSON.parse(await readFile('./ui/distr/smart/button/smart.manifest.json', 'utf8'));
const doc = JSON.parse(documentJson); // simai.composition.document document
const result = await render(doc, { registry: extendRegistry([compositionTypeFromSmartManifest(button)]) });
```

إذا كان المستند يحتوي على عقدة مكوّن ذكية، فقم بتضمين Core وLoader في الصفحة المقدمة. يقوم جهاز العرض بإصدار علامة المكوّن، ويقوم Loader بتحميل المكوّن. انظر [المكوّنات الذكية في التخطيط](/ar/guide/layouts/building/smart-component/).

تتطلب الوحدة فقط الأرقام العالمية `crypto.subtle` و `TextEncoder` و `URL`، وكلها متوفرة في Node.js 20 والإصدارات الأحدث. لا يعتمد على كائنات المتصفح مثل `window` أو `document`. يقوم الإطار بإجراء عمليات الفحص على Node.js 20. تعرض المتصفحات `crypto.subtle` فقط في سياق آمن (HTTPS أو `localhost`). بدون ذلك، يلقي `render()` `composition_crypto_unavailable`.

## انظر أيضًا

- [القوالب والمحتوى المُدرَج والتنويعات](/ar/guide/layouts/building/recipe-templates-and-variants/) يغطي توسيع وصفة.
- يصف [المحتوى والبيانات](/ar/guide/layouts/content-and-data/) المدخلات واللقطات وقائمة الاعتمادية.
- يوثق [واجهة البناء والعرض البرمجية](/ar/guide/layouts/reference/api/) العمليات وحججها ونتائجها.
