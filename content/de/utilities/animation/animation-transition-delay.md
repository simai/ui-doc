---
title: "Verzögerung eines Übergangs"
description: "Abgegebene Klassen: zeichnen bis 2027-01-01, nehmen Sie in der neuen Annotation nicht mit."
---

# Verzögerung eines Übergangs

Die Klassen `delay-*` sind gemäß C187 (6) veraltet. Bis zum 1. Januar 2027 wirken sie wie bisher. Der Loader protokolliert die erste Verwendung auf einer Seite in `SF.deprecations`. Verwenden Sie sie nicht in neuem Markup.

Eine nötige Verzögerung steuert die jeweilige Komponente. Für den Bewegungsverlauf stehen die Zeitfunktionen `ease-enter`, `ease-exit`, `ease-move` und `ease-linear` bereit.
