---
title: "Am Ankerelement ausrichten"
description: "SF.Position richtet ein eigenes Bedienfeld an einer Schaltfläche oder einem Feld aus. Bei Platzmangel wechselt es die Seite oder rückt vom Fensterrand nach innen."
---

# Am Ankerelement ausrichten

Dropdownlisten, Menüs, Datumsauswahl und Tooltips öffnen sich an der zugehörigen Schaltfläche. Am Fensterrand wechseln sie die Seite oder rücken nach innen. `SF.Position` bietet dieses Verhalten für eigene Panels. Das Panel bleibt beim Scrollen und bei Größenänderungen am Ankerelement ausgerichtet.

## Aufruf

```js
const anchored = SF.Position.anchor(button, panel, {side: 'block-end', align: 'start'});
await anchored.update();   // Aktuell neu berechnen
anchored.side;             // Seite, an der die Platte angebracht wurde
anchored.stop();           // Paneele freigeben
```

| Konfiguration | Wirkung |
| :--- | :--- |
| `side` | Seite des Anker: `block-end` (von unten, Standard), `block-start`, `inline-start`, `inline-end`. In der Schrift von rechts nach links werden die Seiten reflektiert. |
| `align` | Ausrichtung entlang des Anchors: `start` (Standard), `center`, `end`. |
| `offset` | Abstand zum Anker: Anzahl der Pixel oder Länge des CSS, einschließlich Variablen (Standardwert `var(--sf-space-1\/4)`). |
| `alignmentOffset` | Verschiebung entlang der Kante des Anchors. |
| `padding` | Abstand zu den Randen des Fensters (Standardwert `var(--sf-space-1\/2)`). |
| `flip`, `shift` | Drehen Sie auf die andere Seite, falls nicht Platz ist, und schieben Sie nach innen in das Fenster. Beide Funktionen sind aktiv. |
| `matchWidth` | Breite der Platte in Richtung Anker. |
| `fitHeight` | Die Höhe des Bereichs, der im Fenster bleibt, begrenzen (eingeschaltet). |
| `autoUpdate` | Überwachen der Scroll-Position und der Größen (aktiviert). |
| `topLayer` | Die Leiste an die Oberfläche der Seite bringen, solange sie angehängt (einschaltet) ist. |
| `onPosition({side, placement, x, y})` | Wird nach jedem Berechnungsauftrag ausgelöst. |

`anchor` gibt `{update(), stop(), side}` zurück. Solange die Palette angebunden ist, besitzt sie `data-sf-side` mit der aktuellen Seite. `stop()` gibt die von der Bindung erstellten Styles zurück und entfernt die Palette aus dem oberen Schicht.

Andere Mitglieder: `resolveLength(value, context)` – Länge des CSS in Pixeln; `logicalSide` und `physicalPlacement` – Übersetzung zwischen der logischen Seite und der Bildschirmseite; `anchorReference`, `referenceRect` und `liftToTopLayer` – Teile, aus denen `anchor` zusammengesetzt ist.

## Verfügbarkeit

Kern: Sofort nach Ausführung von `core.js` ist eine Wartezeit nicht erforderlich.

## Beispiel

Die Leiste ist einmal an die Schaltfläche „Anker“ gebunden. Scrollen Sie die Rahmen: die Leiste folgt der Schaltfläche; an der unteren Kante des Fensters wird sie oben angebracht, an der rechten Kante wird sie nach innen verschoben. In der Leiste ist die Seite, die im letzten Berechnung gewählt wurde. Beispielcode – auf der Registerkarte JavaScript: ein Aufruf `SF.Position.anchor`.

:::example {id="guide/functions/position" label="Am Ankerelement ausrichten" preview=sandbox log_console=true}
:::

## Sonderfälle

- Ein Knoten ohne sein Rechteck – ein smartes Element mit `display: contents`, beispielsweise `sf-button` – wird gemessen an dem, was es zeichnet.
- `anchor` wirft `TypeError` aus, wenn der Anker kein Element oder die Panel kein HTML-Element ist. Unbekannte Seiten oder Ausrichtung führen zur Abweichung der Berechnung (`update()`) mit `TypeError`.
- Die Grenzen der Höhe und Breite aus den Panel-Stilen werden beibehalten: Die Anbindung kann sie nur unter das Fenster reduzieren.

## Siehe auch

- [Fenster und Leiste](/de/guide/smart-components/layers/) – oberster Schicht und Reihenfolge der Leisten.
- [Fensterleiste](/de/smart/overlays/popover/) – fertige Leiste am Anker.
