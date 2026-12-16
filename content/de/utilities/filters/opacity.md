---
title: "Deckkraft"
description: "Macht das gesamte Element zusammen mit dem Inhalt halbdurchsichtig."
---

# Deckkraft

Die Klassen `opacity-*` ändern die Deckkraft des gesamten Elements einschließlich Hintergrund, Text, Rahmen und untergeordneten Elementen. Damit können Sie beispielsweise Elemente abschwächen oder beim Überfahren mit dem Mauszeiger einblenden.

## Beispiel

### Skala

Schrittnummer – Zehnerstellen der Unsicherheit: `opacity-3` – 30 %, `opacity-full` – 100 %.

:::example {id="utilities/filters/opacity" label="Deckkraftstufen"}
:::

### Beim Hinzufügen

Positionieren Sie den Mauszeiger auf die Schaltfläche: Sie wird unsichtbar.

:::example {id="utilities/filters/opacity-hover" label="hover:opacity-full"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `opacity-1` | `opacity: var(--sf-opacity-10, 0.1)` | — |
| `opacity-2` | `opacity: var(--sf-opacity-20, 0.2)` | — |
| `opacity-3` | `opacity: var(--sf-opacity-30, 0.3)` | — |
| `opacity-4` | `opacity: var(--sf-opacity-40, 0.4)` | — |
| `opacity-5` | `opacity: var(--sf-opacity-50, 0.5)` | — |
| `opacity-6` | `opacity: var(--sf-opacity-60, 0.6)` | — |
| `opacity-7` | `opacity: var(--sf-opacity-70, 0.7)` | — |
| `opacity-8` | `opacity: var(--sf-opacity-80, 0.8)` | — |
| `opacity-9` | `opacity: var(--sf-opacity-90, 0.9)` | — |
| `opacity-full` | `opacity: 1` | — |
| `opacity-0` | `opacity: 0` | — |

Voraussetzungen ([was dies ist](/de/guide/utilities/conditions/)): Bildschirmbreite – nein; Zustände – `hover:`. Beispielsweise: `hover:opacity-1`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-opacity-10` | `10%` |
| `--sf-opacity-20` | `20%` |
| `--sf-opacity-30` | `30%` |
| `--sf-opacity-40` | `40%` |
| `--sf-opacity-50` | `50%` |
| `--sf-opacity-60` | `60%` |
| `--sf-opacity-70` | `70%` |
| `--sf-opacity-80` | `80%` |
| `--sf-opacity-90` | `90%` |

## Anwendung

### Skala

| Klasse | Token | Untransparenz |
| :--- | :--- | ---: |
| `opacity-0` | — | 0 |
| `opacity-1` … `opacity-9` | `--sf-opacity-10` … `--sf-opacity-90` | 10% … 90% |
| `opacity-full` | — | 1 |

### Transparenz eines Elements oder einer Farbe

`opacity-*` macht das gesamte Inhalt sofort transparent, einschließlich des Textes. Wenn der Hintergrund nur halbtransparent sein soll, nehmen Sie eine halbtransparente Hintergrundrolle (`bg-*-state-*`, `bg-*-container`), während den Text als nicht transparent beibehalten – so wird der Kontrast erhalten.

```html
<button class="opacity-6 hover:opacity-full transition" type="button">Weitere Informationen</button>
```

## Einschränkungen

- Ein transparenter Element, selbst `opacity-0`, beansprucht Platz, erhält Klicks und Fokus und ist für den Bildschirmleser hörbar. Um das Element keinen Klick zu beanspruchen, fügen Sie [`pointer-events-none`](/de/utilities/forms/pointer-events/) hinzu; um es vollständig zu verbergen, entfernen Sie es aus dem Fluss und aus dem Zugriffsbäum.
- Der Text auf einem halbdurchsichtigen Element verliert seinen Kontrast: überprüfen Sie ihn in heller und dunkler Thematik.
- Ein Wert kleiner `1` erzeugt für das Element einen neuen Überlappendatenkontext.

## Siehe auch

- [Transparenz des Elements](/de/utilities/filters/filter-opacity/)
- [Transparenz](/de/guide/colour/transparency/)
- [Farbmischung](/de/utilities/filters/mix-blend-mode/)
