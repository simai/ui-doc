---
title: "Zeichenbereich der Maske"
description: "Abgegebene Klassen: zeichnen bis 2027-01-01, nehmen Sie in der neuen Annotation nicht mit."
---

# Zeichenbereich der Maske

Die Klassen `mask-*` sind gemäß C187 (5) veraltet. Bis zum 1. Januar 2027 wirken sie wie bisher. Der Loader protokolliert die erste Verwendung auf einer Seite in `SF.deprecations`. Verwenden Sie sie nicht in neuem Markup.

In dem SIMAI Framework werden Masken nicht verwendet: Die Rundung `radius-*` und das Verhältnis `aspect-*` werden direkt der Bildform zugewiesen.
