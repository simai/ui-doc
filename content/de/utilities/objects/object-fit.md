---
title: "Bilder und Videos einpassen"
description: "Gibt an, wie ein Bild oder ein Video in einen Bereich mit definierten Abmessungen passt: vollständig, mit Ausschneidung, mit Dehnung oder im ursprünglichen Format."
---

# Bilder und Videos einpassen

Die Klassen `object-*` setzen `object-fit` für ersetzte Elemente wie `<img>` und `<video>`. Verwenden Sie sie, wenn das Element eine feste Breite und Höhe besitzt und das Seitenverhältnis der Datei davon abweicht.

## Beispiel

### Möglichkeiten der Einbindung

Das gleiche Bild im Verhältnis 4:3 befindet sich in identischen breiten Bereichen; nur die Klasse ändert sich. Der punktfrische Rahmen ist die Grenze des Elements.

:::example {id="utilities/objects/object-fit" label="contain, cover, fill, none, scale-down"}
:::

### Bildschirmbreite

Mit dem Präfix der Klasse wird die Breite ab der angegebenen Breite und größer berücksichtigt. Ändern Sie die Fensterbreite: ab der Breite `md` passt das Bild nicht mehr vollständig in den Bereich und füllt ihn mit Ausschnitten.

:::example {id="utilities/objects/object-fit-responsive" label="object-contain md:object-cover"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `object-contain` | `object-fit: contain` | — |
| `object-cover` | `object-fit: cover` | — |
| `object-fill` | `object-fit: fill` | — |
| `object-none` | `object-fit: none` | — |
| `object-scale-down` | `object-fit: scale-down` | — |

[Bedingungen](/de/guide/utilities/conditions/): Breakpoints `sm:`, `md:`, `lg:`, `xl:` und `xxl:`. Zustandspräfixe stehen nicht zur Verfügung. Beispiel: `sm:object-contain`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Anwendung

### Wie wird ausgewählt?

- `object-cover` — Umschläge, Vorschaubilder und Avatare: Der Bereich wird ohne Verzerrungen gefüllt und überschüssige Teile werden abgeschnitten.
- `object-contain` — Logos, Schemata und Produkte, die nicht abgeschnitten werden dürfen: Das Bild ist vollständig sichtbar, an den Rändern bleiben Abstandfelder.
- `object-fill` dehnt das Bild an das Feld an und verändert die Proportionen.
- `object-none` zeigt das Bild im ursprünglichen Format; den sichtbaren Bereich wählen Sie mit den Klassen [Objektpositionierung](/de/utilities/objects/object-position/).
- `object-scale-down` verringert das Bild wie `object-contain`, aber vergrößert ein kleines Bild nicht über den ursprünglichen Größe hinaus.

Die Klasse wird nur dann angewendet, wenn dem Element Breite und Höhe zugewiesen sind:

```html
<img class="w-full h-e6 object-cover" src="cover.jpg" alt="Titelseite des Artikels">
<img class="w-e6 h-e6 object-contain" src="logo.svg" alt="Logo">
```

### Zusammen mit der Position

Vom Standard aus ist das Bild zentriert. Um beim Ausschneiden den gewünschten Teil zu behalten, fügen Sie eine Positionsklasse hinzu:

```html
<img class="w-full h-e6 object-cover object-top" src="portrait.jpg" alt="Porträt">
```

## Einschränkungen

- Klassen wirken auf ersetzbare Elemente (`<img>`, `<video>`, `<object>` und ähnliche), nicht auf Hintergrundbilder und normale Blocks.
- Diese Klassen unterstützen keine Zustandspräfixe.

## Siehe auch

- [Positionierung des Objekts](/de/utilities/objects/object-position/)
