---
title: "Browser auf Änderungen vorbereiten"
description: "Abgegebene Klassen: zeichnen bis 2027-01-01, nehmen Sie in der neuen Annotation nicht mit."
---

# Browser auf Änderungen vorbereiten

Die Klassen `will-change-*` sind gemäß C187 (6) veraltet. Bis zum 1. Januar 2027 wirken sie wie bisher. Der Loader protokolliert die erste Verwendung auf einer Seite in `SF.deprecations`. Verwenden Sie sie nicht in neuem Markup.

Der Browser bereitet die Animation selbst vor; die Hinweise `will-change` in der Struktur sind nicht erforderlich.
