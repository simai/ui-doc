---
title: "Scrollverhalten des Hintergrundbilds"
description: "Legt fest, ob das Hintergrundbild bei der Seiten- oder Elementscrollung verschoben wird."
---

# Scrollverhalten des Hintergrundbilds

`bg-scroll`, `bg-local` und `bg-fixed` setzen `background-attachment`. Sie bestimmen, ob und woran sich das Hintergrundbild beim Scrollen mitbewegt.

## Beispiel

Scrollen Sie in jedem Panel mit dem Mausrad oder einer Wischgeste. Mit der Tastatur können Sie es zuerst per Tab fokussieren und dann mit den Pfeiltasten scrollen. Bei `bg-scroll` bleibt der Hintergrund am Panel ausgerichtet, bei `bg-local` bewegt er sich mit dem Inhalt und bei `bg-fixed` bleibt er am Browserfenster ausgerichtet.

:::example {id="utilities/background/background-attachment" label="bg-scroll, bg-local und bg-fixed"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `bg-fixed` | `background-attachment: fixed` | — |
| `bg-local` | `background-attachment: local` | — |
| `bg-scroll` | `background-attachment: scroll` | — |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:bg-fixed`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Wie wird ausgewählt?

| Klasse | Hintergrund beim Scrollen des Inhalts eines Elements | Hintergrund beim Scrollen der Seite |
| :--- | :--- | :--- |
| `bg-scroll` | bleibt an Ort | bewegt sich gemeinsam mit dem Element |
| `bg-local` | bewegt sich gemeinsam mit dem Inhalt | bewegt sich gemeinsam mit dem Element |
| `bg-fixed` | bleibt an Ort | bleibt gegenüber dem Fenster an Ort und Stelle. |

`bg-scroll` — Standardwert des Browser; die Klasse ist nötig, um sie auf einem breiteren Bildschirm wiederherzustellen nach einem anderen Klassen.

### Zusammen mit der Größe und der Position

Die Einbettklasse bestimmt nur die Zuordnung. Die Größen, Position und Wiederholung bestimmen die Eigenschaften ihrer Abschnitte, das Bild wird durch die CSS-Eigenschaft `background-image` des Projekts oder durch das Attribut `style` festgelegt.

```html
<section class="bg-fixed bg-cover bg-center"
         style="background-image: url(/images/hero.jpg)">
  …
</section>
```

### Bildschirmbreite

Mit dem Präfix der Klassenspanne gilt ab der angegebenen Breite und größer: `md:bg-fixed` beinhaltet einen festen Hintergrund nur auf breiten Bildschirmen.

```html
<section class="bg-scroll md:bg-fixed bg-cover">…</section>
```

## Einschränkungen

- Mobile-Browser ignorieren häufig `bg-fixed` und füllen den Hintergrund wie bei `bg-scroll` aus; aktivieren Sie den Effekt mit dem Breitenpräfix.
- `bg-fixed` aktualisiert den Hintergrund bei jedem Scroll-Schritt und kann lange Seiten verlangsamen.
- Diese Klassen unterstützen keine Zustandspräfixe.

## Siehe auch

- [Hintergrundgröße](/de/utilities/background/background-size/)
- [Stand des Hintergrunds](/de/utilities/background/background-position/)
- [Überlauf](/de/utilities/layout/overflow/)
