---
title: "Schwebende Aktionsschaltfläche"
description: "Heben Sie die wichtigste Aktion einer Ansicht als runde Schaltfläche mit Symbol hervor."
profile: reference
---

# Schwebende Aktionsschaltfläche

:badge[sf-fab]{variant=outline scheme=on-surface size=1/2} :badge[1.3.2]{variant=outline scheme=on-surface size=1/2}

Eine schwebende Aktionsschaltfläche (FAB) ist eine runde Schaltfläche mit Symbol für eine wichtige, häufig genutzte Aktion der aktuellen Ansicht, etwa einen Eintrag erstellen oder eine Nachricht verfassen. Für andere Aktionen ohne sichtbare Beschriftung eignet sich eine [Symbolschaltfläche](/de/components/actions/icon-buttons/).

## Beispiel

:::example {id="components/fab/overview" label="Schwebende Aktionsschaltfläche"}
:::

## HTML-Struktur

Verwenden Sie ein natives `<button type="button">` mit der Blockklasse `sf-fab`, den Klassen für Darstellung und Farbschema (`sf-fab--default sf-fab--primary`) sowie der Größenklasse (`sf-fab--size-1`). Darin steht das Symbol `<i class="sf-icon" aria-hidden="true">`.

- Geben Sie dem nicht markierten Button einen `aria-label`, der seine Aktion bezeichnet.
- Die Positionierung der Oberfläche bezüglich des Inhalts (`fixed`, Abstände an den Rand) bestimmt die Layout-Utilities: Die Klasse `sf-fab` kümmert sich ausschließlich um den Aussehen der Schaltfläche.
- Verwenden Sie höchstens eine schwimmende Aktionstaste pro Bildschirm.

## Varianten

### Darstellung und Farbschema

Kombinieren Sie eine Erscheinungsbild-Klasse mit einer Schema-Klasse. CSS unterstützt vier Kombinationen. Verwenden Sie `default primary` für eine Akzent-Füllung, die die Hauptaktion markiert. Verwenden Sie `default on-surface` für einen kontrastreichen Knopf, der in einem hellen Thema und Licht in einem dunklen Thema dunkel ist. Verwenden Sie `tonal primary` oder `tonal on-surface` für eine weichere Füllung, die den Fokus auf den Inhalt hält.

:::example {id="components/fab/variants" label="Darstellung und Farbschema"}
:::

### Größe

Größen `1`, `2` und `3` passen die inneren Abstände und das Symbol an. Größe `1` passt den meisten Bildschirmen, Größen `2` und `3` – größeren Touch-Interfaces.

:::example {id="components/fab/sizes" label="Größen der schwebenden Schaltfläche"}
:::

## Zustände

Die Schaltfläche reagiert selbst auf das Überfahren mit der Maus und auf das Drücken. Eine gefüllte schwebende Schaltfläche ist für Aktionen vorgesehen und kennt keinen dauerhaften Ein-Zustand. `active` und `aria-pressed` haben deshalb keine sichtbare Wirkung. Das Framework meldet dies in der Konsole. Für einen Ein-/Ausschalter verwenden Sie eine [Schaltfläche](/de/components/actions/buttons/) oder [Symbolschaltfläche](/de/components/actions/icon-buttons/) vom Typ `outline` oder `ghost`.

### Deaktiviert

Der native `disabled` verleiht jedem Element eine graue Hintergrundfarbe: die Schaltfläche erhält keinen Fokus und ist nicht aktivierbar. Der Klasse `disabled` werden nur die Effekte des Mauszeigers und des Klicks deaktiviert.

:::example {id="components/fab/state-disabled" label="Deaktiviert"}
:::

### Fokus

Die Tabierung auf eine Schaltfläche zeigt einen `:focus-visible` Ring. Klicken mit einer Maus nicht. Das Beispiel verwendet die `focus-visible` Klasse, die CSS wie `:focus-visible` behandelt.

:::example {id="components/fab/state-focus" label="Schwebende Schaltflächen mit Tastaturfokus"}
:::

## Barrierefreiheit

- Verwenden Sie `aria-label`, um die Aktion zu benennen, wie z.B. "Aufgabe erstellen" für ein Plus-Symbol.
- Geben Sie die dekorative Ikone `aria-hidden="true"`.
- Lassen Sie Raum am Rand der Seite, so dass eine feste Taste nicht bedeckt Text oder Felder.
- Tab-Ordnung folgt dem Markup. Legen Sie die Schaltfläche in der Nähe des Inhalts seine Aktion beeinflusst.

## JavaScript

Das HTML für `sf-fab` funktioniert ohne Skript. Die Klasse `Fab` stellt die Aktion „Nach oben“ bereit. Sie erzeugt eine unten am logischen Zeilenende fixierte Schaltfläche. Sobald die Seite um mehr als 200 Pixel gescrollt wurde, erscheint die Schaltfläche. Ein Klick führt zum Seitenanfang, bei reduzierter Bewegung ohne Animation. Konfigurieren Sie `icon` (standardmäßig der Aufwärtspfeil `arrow_upward`), `size`, `type` und `scheme`. Die unter `attrs` angegebenen Attribute werden übernommen. Ohne eigenes `aria-label` erhält die Schaltfläche den Namen „Nach oben“ in der Seitensprache. Die Komponente löst keine eigenen Ereignisse aus.

`SF.Loader` steht beim Ereignis `sf-loader-init` auf `window` zur Verfügung. `SF.Loader.ready('Fab', callback)` übergibt die Klasse, sobald sie registriert ist. Scrollen Sie den Text im Beispiel. Die Schaltfläche erscheint in der unteren Ecke. Der Code steht im Reiter JavaScript. Sein erster Teil wird nur für den Dokumentationsrahmen benötigt. Dort übernimmt der Textbereich das Scrollen, das sonst die Seite übernimmt.

:::example {id="components/fab/back-to-top" label="Schaltfläche „Nach oben“"}
:::

## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-fab` |
| Modifikatoren | `sf-fab--default`, `sf-fab--on-surface`, `sf-fab--primary`, `sf-fab--tonal` |
| Größen | `sf-fab--size-1`, `sf-fab--size-2`, `sf-fab--size-3` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

Die Modifikatoren setzen die Variablen, aus denen die Komponente ihr Erscheinungsbild ableitet. Diese Variablen sind interne Details und können sich ändern. Passen Sie das Projekt über die gemeinsamen Design-Tokens an. Die Darstellung einer Smart-Komponente können Sie darüber hinaus über ihre Vorlage anpassen (siehe [Komponentenvariablen](/de/guide/components/what-is/#komponentenvariablen)). Die Standardwerte stammen aus der Grundregel für `.sf-fab`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-fab--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-fab.sf-fab--default.sf-fab--primary`: `var(--sf-primary)` | `background-color` |
| `--sf-fab--box-shadow` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-fab:not(:disabled):not(.disabled).focus-visible`: `none` | `box-shadow` |
| `--sf-fab--focus-ink` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-fab.sf-fab--default.sf-fab--primary`: `var(--sf-on-primary)` | `--sf-fab--focus-inset` |
| `--sf-fab--focus-inset` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-fab:not(:disabled):not(.disabled).focus-visible`: `inset 0 0 0 var(--sf-focus--offset) var(--sf-fab--focus-ink, transparent)` | `box-shadow` |
| `--sf-fab--padding-bottom` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-fab--size-1`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-bottom` |
| `--sf-fab--padding-inline-end` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-fab--size-1`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-inline-end` |
| `--sf-fab--padding-inline-start` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-fab--size-1`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-inline-start` |
| `--sf-fab--padding-top` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-fab--size-1`: `var(--sf-ui-1--space-y-tightness-default)` | `padding-top` |

## Siehe auch

- [Icon-Tasten](/de/components/actions/icon-buttons/)
