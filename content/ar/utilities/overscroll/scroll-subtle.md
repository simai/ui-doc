---
title: "شريط تمرير خفيف"
description: "الطبقات المهجورة. دعم حتى 2027-01-01. احذفها من الترميز الجديد."
---

# شريط تمرير خفيف

أوقف SIMAI Framework استخدام `scroll-subtle` في الترميز الجديد (C210 (5)). تحتفظ هذه الأصناف بسلوكها حتى 2027-01-01، ويسجّل Loader أول استخدام لها في كل صفحة ضمن `SF.deprecations`.

تستخدم جميع المناطق القابلة للتمرير نفس شريط التمرير. معدلاتها هي `scrollbar-always` و `scrollbar-thin` و `scrollbar-flush` و `scrollbar-square` و `scrollbar-hidden`. انظر [شريط التمرير](/ar/components/tools/scrollbar/).
