---
title: "Elementschatten"
description: "Setzt dem Element seinen Platz: auf der Seite, angehoben, aufklappbar oder Fenster."
---

# Elementschatten

Die Klassen `shadow-{Ort}` versehen die Box eines Elements mit dem Schatten seiner Oberflächenebene. Verwenden Sie für ein schwebendes Panel beispielsweise `bg-surface-popup shadow-overlay`. Wie Hintergrund und Schatten zusammenspielen, erklärt [Oberflächen](/de/guide/colour/surfaces/).

## Beispiel

### Vier Orte

Jedem Beispiel ist eine Schattengruppe zugeordnet. Wechseln Sie die Website-Thematik: in der dunklen Thematik ist die Schattenlänge kürzer, und der Platz zeigt die Oberfläche.

:::example {id="utilities/shadows/element-shadow" label="shadow-flat … shadow-modal"}
:::

### Ausrichtung

Mit dem Präfix `hover:` ändert sich die Schatten beim Hinzufügen. Positionieren Sie den Zeiger auf die Karte: Sie hebt sich an.

:::example {id="utilities/shadows/element-shadow-hover" label="hover:shadow-raised"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `shadow-flat` | `--sf-place-shadow: 0 0 transparent; box-shadow: var(--sf-ring-shadow, var(--sf-shadow-flat))` | — |
| `shadow-raised` | `--sf-place-shadow: 0 var(--sf-px) var(--sf-a2) var(--sf-shadow-key-color), 0 var(--sf-a2) var(--sf-a8) var(--sf-shadow-ambient-color); box-shadow: var(--sf-ring-shadow, 0 0 transparent), var(--sf-place-shadow)` | — |
| `shadow-overlay` | `--sf-place-shadow: 0 var(--sf-a2) var(--sf-a4) var(--sf-shadow-key-color), 0 var(--sf-a8) var(--sf-b6) var(--sf-shadow-ambient-color); box-shadow: var(--sf-ring-shadow, 0 0 transparent), var(--sf-place-shadow)` | — |
| `shadow-modal` | `--sf-place-shadow: 0 var(--sf-a4) var(--sf-a8) var(--sf-shadow-key-color), 0 var(--sf-b6) var(--sf-c6) var(--sf-shadow-ambient-color); box-shadow: var(--sf-ring-shadow, 0 0 transparent), var(--sf-place-shadow)` | — |

Frühere Klassennamen und ihre aktuellen Entsprechungen finden Sie unter [Projekt aktualisieren](/de/guide/connection/updating/#frühere-klassennamen).

Voraussetzungen ([was dies ist](/de/guide/utilities/conditions/)): Bildschirmbreite — nein; Zustände — `hover:`. Beispielsweise: `hover:shadow-flat`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-ring-shadow` | vom Theme festgelegt |
| `--sf-shadow-flat` | `none` |
| `--sf-px` | `1px` |
| `--sf-a2` | `0.125rem` |
| `--sf-shadow-key-color` | `light-dark(var(--sf-black--alfa-16), var(--sf-black--alfa-28))` |
| `--sf-a8` | `0.5rem` |
| `--sf-shadow-ambient-color` | `light-dark(var(--sf-black--alfa-8), var(--sf-transparent))` |
| `--sf-a4` | `0.25rem` |
| `--sf-b6` | `1rem` |
| `--sf-c6` | `2rem` |

## Anwendung

| Klasse | Platz | Wohin? |
| :--- | :--- | :--- |
| `shadow-flat` | auf der Seite | Schatten entfernen; Rand des Elements – Linie `--sf-outline-variant` |
| `shadow-raised` | hochgezogenes | Kartelle mit Zeiger, Header bei Scrollen, Schieberegler, Markierung |
| `shadow-overlay` | popup- | Menü, Dropdown-Liste, Popover, Hinweis, Benachrichtigung |
| `shadow-modal` | Fenster | Dialog und Schleife über der Dunkelung |

Jeder Klasse wird eine Schatten mit zwei Farben der Thematik gezeichnet: kurzer, schließender `--sf-shadow-key-color` und breiter, verstreuter `--sf-shadow-ambient-color`. Verschiebungen und Blende sind Stufen einer Skala der Größen; Werte und die Komponenten, die dort stehen, sind im Handbuch [Oberfläche und Schatten](/de/guide/colour/elevation/).

```html
<a class="block bg-surface-card radius-surface p-3 border border-outline-variant hover:shadow-raised transition" href="/catalog/">…</a>
```

## Einschränkungen

- In der dunklen Thematik gibt es keine verschwommene Schatten, bleibt nur die kurze Schlüssel. Für die aufgeklappten Panel nehmen Sie ein paar Stellen – `bg-surface-popup shadow-overlay`: in der dunklen Thematik zeigt der Platz eine helle Oberfläche.
- Schatten und [Ring](/de/utilities/outline/ring/) – eine Eigenschaft `box-shadow`: auf einem Element bleibt das, was später im CSS festgelegt ist.
- Das Familien-Element verfügt über keinen Präfix für die Bildschirmbreite.

## Siehe auch

- [Hintergrundfarbe](/de/utilities/background/background-color/)
- [Fallende Schatten](/de/utilities/shadows/drop-shadow/)
- [Oberfläche und Schatten](/de/guide/colour/elevation/)
