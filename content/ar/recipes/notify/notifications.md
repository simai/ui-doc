---
title: "قائمة الإشعارات"
description: "اعرض الإشعارات من زر الجرس في الترويسة، مع عدد غير المقروء وتجميع بحسب اليوم وشارة «جديد» وإجراء لتعليم الكل كمقروء ومرشح لغير المقروء."
---

# قائمة الإشعارات

يتابع المستخدم من الجرس أحداثًا جرت في غيابه، مثل وصول طلب أو مراجعة أو تعذّر النسخ الاحتياطي. يعرض الجرس عدد غير المقروء، ويفتح لوحة مجمعة بحسب اليوم. ميّز الإشعار غير المقروء بكلمة «جديد»، وعلّمه كمقروء عند فتحه، وأتح زرًا لتعليم الجميع كمقروء.

## مثال

افتح السطر – علامة "جديد" ستختفي، وسيقل عدد الإشعارات. سيتبقى فقط الرسالة غير المقروءة؛ وسيتم إغلاق اللوحة بالضغط من الخارج، ثم إعادة فتحها عن طريق الجرس.

:::example {id="recipes/notifications/overview" label="الإشعارات" preview=sandbox log="sf-list-open change" log_console=true log_open=false}
:::

## متى تستخدم هذا النمط؟

- تحدث الأحداث دون مشاركة الإنسان، ويجب عليه أن يعلم بها، حتى لو لم يكن موجودًا على الشاشة.
- يجب أن تقرأ في وقت لاحق وليس فقط رؤيتها في وقت وصولها.

النتيجة التي قام بها الإنسان نفسه - "مخزون" ، "مخزون" ، هي [إشعار](/ar/smart/feedback/toast/) في الزاوية وليس خط القائمة.المشكلة التي يجب القيام بها هي الخط [“يجب الانتباه”](/ar/recipes/notify/dashboard/) في مراجعة .

## الحالات

لا يوجد إشعارات — هذا يعني أنه سيظهر لاحقًا. لا يوجد إشعارات جديدة — النقر على الزر يعيد عرض الكل. عدد الإشعارات الجديدة يظهر في منبه. أثناء تحميل القائمة — سطور وهمية.

:::example {id="recipes/notifications/states" label="الحالات" preview=sandbox}
:::

## على الهاتف

تظهر الإشعارات على الهاتف ليست بمسطرة، بل بشريط يمتد على كامل الشاشة. زر "الكل / غير المقروء" أيضًا يمتد على كامل عرض الشاشة. افتح مثالًا على الشاشة بأكملها واختر عرض الهاتف.

:::example {id="recipes/notifications/phone" label="الهاتف" preview=sandbox}
:::

## الكثافة

إشعارات في لوحة التحكم: بتركيز مضغوط: `data-sf-density="compact"` يتم حذف الأسطر، والمفاتيح، والأزرار.

:::example {id="recipes/notifications/density" label="الكثافة" preview=sandbox}
:::

## المكوّنات المستخدمة

| العنصر | المكوّن | الإعداد |
|:---|:---|:---|
| الكولونيل | [زر مع أيقونة](/ar/smart/actions/icon-buttons/) | `icon="notifications"` `appearance="ghost"` `scheme="on-surface"`؛ `badge-count` - غير قراءة، `badge-label` - نفس الكلمات |
| لوحة | [البوبور](/ar/smart/overlays/popover/) | دوّاسة في `slot="trigger"`، لوحة في `slot="content"`، `width="min(var(--sf-g4), calc(100vw - var(--sf-space-4)))"`، `placement="bottom-end"`؛ الدّواسّة هي الأخيرة في السطر: لا تتحرك اللوحة تلقائيًا نحو الشاشة، ويمكن أن تتناسب اللوحة، عندما تكون مفتوحة من الحافة، مع الهاتف بهذه الطريقة. |
| ترويسة اللوحة | العنوان `h2` و [الزر](/ar/smart/actions/buttons/) | "قراءة كل شيء" `appearance="ghost"` `scheme="on-surface"` `size="1/2"`، محظورة عندما لا يوجد شيء للقراءة |
| اختيار | [محدد مقسّم](/ar/smart/actions/segmented/) | `size="1/2"``full-width`، عند "غير قراءة" - `count` |
| الصفوف | [القائمة](/ar/smart/content/list/) | `group-by="day"` `size="1/2"`؛ في صف `text` - ما حدث، `supporting` - مع ما، `date`؛ غير قراءة - `badge: {text: 'جديد', tone: 'info'}` |
| الدوران | الوسادة | `max-h-g4 overflow-auto`: قفازات لوحة يقف، خطوط تتحول |

## إمكانية الوصول

- يُسمى تطبيق "Kolokolchik" بـ "الإشعارات"، ويعرض عدد الرسائل غير المقروءة: "3 رسائل غير مقروءة".
- لوحة — حوار مع عنوان؛ `Escape` يغلقها ويعيد التركيز إلى الجرس.
- لا يُسمى الكلام كلمته للقرآن، وليس فقط كلمته.
- الخط - توقف واحد `Tab`، `Enter` يفتح ما هو الإشعار.

## طريقة التنفيذ

:::example {id="recipes/notifications/do-dont" label="طريقة التنفيذ"}
:::

- الرقم هو مجرد رقم غير مكتمل. بمجرد انتهاء القراءة، يتوقف الرقم عن الظهور، ويصل إلى الصفر.
- السطر يشير إلى ما حدث. العنوان: الحدث ("طلب جديد 1042")، السطر الثاني يشير إلى ما يتعلق به. ليس "إشعار" ولا "رسالة نظامية".
- الجديد، لا يقتصر على اللون فقط، بل يظهر حتى في الصور بالأبيض والأسود وفي تسجيلات الشاشة.
- قائمة، وليست إشعارات في الزاوية. إشعارات الزاوية تختفي تلقائيًا، والرسائل التي لا يتم قراءتها تضيع.

## تعليمات لمساعد الذكاء الاصطناعي

```html
<!-- نمط SIMAI Framework «قائمة الإشعارات»، الإصدار ui-1ed6b6c9a040.
القواعد:
1. استخدم sf-button-icon icon="notifications" appearance="ghost" scheme="on-surface" aria-label="الإشعارات". ضع العدد غير المقروء في badge-count ووصفه بالكلمات في badge-label. أخفِ الشارة عندما يكون العدد صفرًا.
2. استخدم sf-popover label="الإشعارات" placement="bottom-end" width="min(var(--sf-g4), calc(100vw - var(--sf-space-4)))". ضع الجرس في slot="trigger" واللوحة في slot="content". اجعل الجرس آخر عنصر عند نهاية الصف لأن النافذة لا تعيد تموضعها تلقائيًا ويتوقف احتواؤها على الهاتف على مكان الزر.
3. في ترويسة اللوحة ضع h2 class="flex-1 m-0 text-1 weight-medium" وزر sf-button appearance="ghost" scheme="on-surface" size="1/2" بعنوان «تعليم الكل كمقروء». عطّله عندما لا يبقى ما يمكن قراءته. تحته اعرض sf-segmented size="1/2" full-width مع count وخياري «الكل / غير المقروءة».
4. ضع sf-list group-by="day" size="1/2" داخل max-h-g4 overflow-auto. استخدم text للحدث وsupporting لموضوعه وتاريخ ISO في date. أعطِ غير المقروء badge {text: 'جديد', tone: 'info'}.
5. عند sf-list-open افتح الحدث وعلّمه كمقروء ثم أعد حساب badge-count وcount. إذا خلت قائمة غير المقروء، أتح الرجوع إلى جميع الإشعارات.
6. اعرض نتيجة الإجراء الذي نفّذه المستخدم نفسه في sf-toast. خصّص صفوف القائمة للأحداث الواردة. -->
<sf-popover label="الإشعارات" placement="bottom-end" width="min(var(--sf-g4), calc(100vw - var(--sf-space-4)))">
  <sf-button-icon slot="trigger" icon="notifications" appearance="ghost" scheme="on-surface" badge-count="2" badge-label="2 غير مقروءة" aria-label="الإشعارات"></sf-button-icon>
  <div slot="content" class="flex flex-col">
    <div class="flex items-cross-center gap-2 p-x-2 p-top-2 p-bottom-1">
      <h2 class="flex-1 m-0 text-1 weight-medium">الإشعارات</h2>
      <sf-button appearance="ghost" scheme="on-surface" size="1/2" text="تعليم الكل كمقروء"></sf-button>
    </div>
    <div class="p-x-2 p-bottom-1">
      <sf-segmented size="1/2" full-width aria-label="الإشعارات المعروضة" value="all" items='[{"value":"all","label":"الكل"},{"value":"unread","label":"غير المقروءة","count":2}]'></sf-segmented>
    </div>
    <div class="max-h-g4 overflow-auto p-x-1 p-bottom-1">
      <sf-list id="notifications" label="الإشعارات" group-by="day" size="1/2" empty-text="لا توجد إشعارات غير مقروءة"></sf-list>
    </div>
  </div>
</sf-popover>
<script type="module">
  await customElements.whenDefined('sf-list');
  document.querySelector('#notifications').setItems({items: [
    {id: 'n1', text: 'طلب جديد 1042', supporting: 'ليلى بلال · 3٬490 ر.س.', icon: 'shopping_bag', date: '2026-11-10T09:41:00+03:00', badge: {text: 'جديد', tone: 'info'}},
    {id: 'n2', text: 'دُفع الطلب 1039', supporting: 'علي سالم · 6٬750 ر.س.', icon: 'payments', date: '2026-11-09T11:30:00+03:00'},
  ], options: {hasMore: false}});
</script>
```

## مواضيع ذات صلة

- [لوحة ملخص بمؤشرات](/ar/recipes/notify/dashboard/) المشاكل التي يجب أن تتعامل معها
- [الحذف](/ar/recipes/remove/delete/) إشعار “العودة”
