---
title: "Floats"
description: "Richtet ein Element am Zeilenanfang oder -ende aus, sodass der Text es auf der anderen Seite umfließen kann."
---

# Floats

Mit `float-*` setzen Sie die Eigenschaft `float`. Das Element verlässt den normalen Fluss und rückt an den Zeilenanfang oder das Zeilenende. Text und Inline-Elemente fließen auf der anderen Seite um das Element. Das eignet sich etwa für Bilder und Einschübe in einem Absatz.

## Beispiel

### Seite des Floats

Über jedem Beispiel steht die Klasse des Bildes.

:::example {id="utilities/layout/float" label="float-inline-start, float-inline-end und float-none"}
:::

### Textumfluss je nach Bildschirmbreite

Mit einem Breakpoint-Präfix gilt die Klasse ab der angegebenen Breite. Ändern Sie die Breite des Vorschaufensters. Unterhalb von `md` steht das Bild über dem Text, ab `md` umfließt der Text das Bild.

:::example {id="utilities/layout/float-responsive" label="float-none und md:float-inline-start"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `float-inline-end` | `float: inline-end` | — |
| `float-inline-start` | `float: inline-start` | — |
| `float-none` | `float: none` | — |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:float-inline-end`.

Die Angaben zu Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihm aktualisiert.

## Verwendung

### Logische Seiten

`float-inline-start` platziert das Element am Zeilenanfang, `float-inline-end` am Zeilenende. Bei links nach rechts laufender Schrift entspricht das dem linken bzw. rechten Rand. Bei rechts nach links laufender Schrift (`dir="rtl"`) sind die Seiten vertauscht. Legen Sie den Abstand zum Text ebenfalls logisch fest: `m-inline-end-*` bei `float-inline-start` und `m-inline-start-*` bei `float-inline-end`.

```html
<img class="float-inline-start w-e5 m-inline-end-2 m-bottom-1" src="photo.jpg" alt="Foto">
<p>Der Text umfließt das Bild auf der freien Seite und läuft darunter weiter.</p>
```

### Textumfluss nur auf breiten Bildschirmen

Auf schmalen Bildschirmen kann neben einem Bild zu wenig Platz für Text bleiben. Behalten Sie `float-none` als Grundwert bei und aktivieren Sie den Textumfluss erst ab der gewünschten Breite:

```html
<img class="float-none md:float-inline-start w-e8" src="photo.jpg" alt="Foto">
```

### Container und nachfolgender Block

Ein Float vergrößert die Höhe seines Elternelements nicht. Geben Sie dem Container [`flow-root`](/de/utilities/layout/display/), damit er den Float umschließt. Soll der nächste Block unter dem Float beginnen, geben Sie diesem Block [`clear-*`](/de/utilities/layout/clear/).

## Einschränkungen

- Auf direkten Kindern eines Flex- oder Grid-Containers hat `float` keine Wirkung. Verwenden Sie für ein Spaltenlayout [Flexbox](/de/utilities/layout/display/) oder Grid und für Textumfluss `float`.
- Diese Klassen unterstützen keine Zustandspräfixe.

## Siehe auch

- [Umbruch nach Floats](/de/utilities/layout/clear/)
- [Darstellung mit display](/de/utilities/layout/display/)
- [Außenabstand](/de/utilities/indents/margin/)
