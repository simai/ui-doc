---
title: "Farbe des Elementschattens"
description: "Farbige Schatten verschwinden im SIMAI Framework ab 2027-01-01: der Schatten trägt keine Farbe. Was soll stattdessen genommen werden."
---

# Farbe des Elementschattens

Klassen `shadow-{Farbe}` verlassen das SIMAI Framework ab **2027-01-01** und erhalten keine Ersetzung: im System der Schatten tragen die Schatten keine Farbe. Farbige Hintergrundbeleuchtung wird als Fokus oder als Status interpretiert, weshalb der Fokus das [Ring](/de/utilities/outline/ring/) anzeigt und der Status die Farbe des Elements selbst. Bis zu diesem Datum überzieht die Klasse noch beide Schatten ihres Elements – nämlich die Schatten, die von den Klassen [Elementschatten](/de/utilities/shadows/element-shadow/) gezeichnet werden. Erstellen Sie keine neuen Orte für diese Klassen.

## Beispiel

### Farbe der Oberfläche des hinteren Bereichs

Jedem Sample ist eine Farbklasse zugeordnet; der Schatten definiert `shadow-overlay`.

:::example {id="utilities/shadows/element-color" label="Schattentöne"}
:::

### Zustände

Der Präfix ändert die Farbe des Schattens nur im Zustand. Positionieren Sie den Mauszeiger auf die Schaltfläche, klicken Sie dann darauf und halten Sie sie gedrückt.

:::example {id="utilities/shadows/element-color-states" label="hover: und active:"}
:::

## Klassen

| Klasse | CSS | Werte |
| :--- | :--- | :--- |
| `shadow-primary` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-primary) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-primary) var(--sf-shadow--alfa-shade))` | — |
| `shadow-secondary` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-secondary) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-secondary) var(--sf-shadow--alfa-shade))` | — |
| `shadow-tertiary` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-tertiary) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-tertiary) var(--sf-shadow--alfa-shade))` | — |
| `shadow-error` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-error) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-error) var(--sf-shadow--alfa-shade))` | — |
| `shadow-warning` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-warning) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-warning) var(--sf-shadow--alfa-shade))` | — |
| `shadow-success` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-success) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-success) var(--sf-shadow--alfa-shade))` | — |
| `shadow-info` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-info) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-info) var(--sf-shadow--alfa-shade))` | — |
| `shadow-on-surface` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-on-surface) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-on-surface) var(--sf-shadow--alfa-shade))` | — |

Voraussetzungen ([was dies ist](/de/guide/utilities/conditions/)): Bildschirmbreite – nein; Zustände – `active:`, `hover:`. Beispielsweise: `active:shadow-primary`.

Klassen und Variablen stammen aus dem CSS des jeweiligen Releases und werden mit ihm aktualisiert.

## Variablen

Die Klassen verwenden diese Theme-Tokens. Änderungen wirken sich auf alle Klassen, Komponenten und Theme-Stile aus, die das Token verwenden. Setzen Sie den Wert deshalb im Projekt-Theme. Eine Übersicht finden Sie unter [Alle Tokens](/de/guide/colour/all-tokens/).

| Variable | Standardwert |
| :--- | :--- |
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-shadow--alfa-fill` | `24%` |
| `--sf-shadow--alfa-shade` | `8%` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |

## Anwendung

Anstelle der farbigen Schatten:

| Es war nötig | Was man nehmen sollte |
| :--- | :--- |
| Die ausgewählte Karte hervheben | Füllung `primary-container` oder Rahmen in der Farbe der Rolle |
| Fokus anzeigen | [Schlauch](/de/utilities/outline/ring/) |
| Zeige den Status (Fehler, Erfolg) an | Farbe des Elements selbst, etwa für Hintergrund, Rahmen oder Symbol |
| Die Akzent-Taste erheben | Die Stelle `shadow-raised` ohne Farbe |

Die Tabelle unter [Projekt aktualisieren](/de/guide/connection/updating/#neue-namen-für-schatten) zeigt, wie Sie ältere Seiten auf die neuen Schattenklassen umstellen.

## Einschränkungen

- Die Klasse ändert nur die Farben `--sf-shadow-key-color` und `--sf-shadow-ambient-color` auf ihrem Element; ohne Klasse zeichnet die Schatten nichts.
- Die Farbe der Schatten wirkt nicht auf [fallende Schatten](/de/utilities/shadows/drop-shadow/): Sie haben ihre eigenen Farbklasse, die am gleichen Datum enden.

## Siehe auch

- [Schein des Elements](/de/utilities/shadows/element-shadow/)
- [Oberfläche und Schatten](/de/guide/colour/elevation/)
