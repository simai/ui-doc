---
title: "Auf beiden Achsen ausrichten"
description: "Abgegebene Klassen: zeichnen bis 2027-01-01, nehmen Sie in der neuen Annotation nicht mit."
---

# Auf beiden Achsen ausrichten

Die Klassen `start-start` bis `end-end` sind gemäß C212 (2) veraltet. Bis zum 1. Januar 2027 wirken sie wie bisher. Der Loader protokolliert die erste Verwendung auf einer Seite in `SF.deprecations`. Verwenden Sie sie nicht in neuem Markup.

Schreiben Sie zwei Klassen: Ausrichtung entlang der Hauptachse `content-main-*` und entlang der Querachse `items-cross-*`, beispielsweise `content-main-center items-cross-center` anstelle von `center-center`. Siehe [Ausrichtung entlang der Hauptachse](/de/utilities/grid-and-flexbox-utilities/justify-content/).
## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |

Frühere Klassennamen und ihre aktuellen Entsprechungen finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:start-start`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.
