---
title: "Statuspunkt"
description: "Kennzeichnen Sie mit einem farbigen Punkt Verfügbarkeit, Aktivität oder Ergebnis eines Objekts."
profile: reference
---

# Statuspunkt

:badge[sf-dot]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

Der Statuspunkt zeigt durch seine Farbe, ob eine Person oder ein Dienst verfügbar ist, ob ein Vorgang läuft oder wie er ausgegangen ist. Er eignet sich für Listenzeilen und andere Stellen, an denen ein beschriftetes [Badge](/de/components/feedback/badges/) zu viel Platz beansprucht.

## Beispiel

:::example {id="components/dot/basic" label="Statuspunkt neben der Beschriftung"}
:::

## HTML-Struktur

Der Block `sf-dot` enthält ein einzelnes Element mit der Klasse `sf-dot-item`.

- `sf-dot` ist ein Inline-Container mit einer Größe zum Kreis, ohne äußere Polsterung. Setzen Sie Größe, Status und Form auf diesem Container.
- Legen Sie das Etikett in `sf-dot` nach `sf-dot-item`. Die Inline-Etikettenlücke ist 12 px oder 8 px in einer kompakten Region oder auf einem Telefon. Verstecken Sie `sf-dot-item` vor Bildschirmlesern, so dass sie das Etikett lesen.
- `sf-dot-item` zeichnet den Punkt. Ohne ihn ist der Block leer.
- Ohne eine Statusklasse verwendet der Punkt die primäre Farbe. Der Standard-Größenschritt ist `1`.

## Varianten

### Status

`sf-dot--info`, `sf-dot--success`, `sf-dot--warning`, `sf-dot--error` • [Klassenreferenz](#css-klassen)

Setzen Sie die Punktfarbe mit `sf-dot--info`, `sf-dot--success`, `sf-dot--warning` oder `sf-dot--error`. Verwenden Sie `sf-dot--neutral` für keinen Status. Wählen Sie eine Klasse, die den tatsächlichen Zustand des Elements beschreibt. Ohne Modifikator verwendet der Punkt die primäre Themenfarbe (`sf-dot--primary`). Im Standard-Thema ist dies das gleiche blau wie `info`, also verwenden Sie `info`, wenn Sie Status angeben.

:::example {id="components/dot/tones" label="Statusvarianten des Punkts"}
:::

### Größe

`sf-dot--size-1/4`, `sf-dot--size-1/3`, `sf-dot--size-1/2`, `sf-dot--size-1`, `sf-dot--size-2`, `sf-dot--size-3` • [Klassenreferenz](#css-klassen)

Sechs Schritte verändern den Durchmesser der Punkt. Nehmen Sie den Schritt, der an der Punkt steht. Ein färbiger Punkt ist nie kleiner als 6 px.

| Stufe | `1/4` | `1/3` | `1/2` | `1` | `2` | `3` |
|:---|:---|:---|:---|:---|:---|:---|
| Durchmesser, px | 6 | 6 | 6 | 8 | 12 | 16 |

:::example {id="components/dot/overview" label="Größen des Statuspunkts"}
:::

### Form

`sf-dot--ring`, `sf-dot--hollow` • [Klassenreferenz](#css-klassen)

Form verstärkt die Statusfarbe. Der Standard-Solid-Punkt markiert einen ready oder enabled State oder einen allgemeinen Status. Um den aktuellen Eintrag zu markieren, verwenden Sie `sf-dot--ring`: einen Punkt, der von einem passenden Ring mit einer Lücke umgeben ist, die den Hintergrund anzeigt. Verwenden Sie `sf-dot--hollow` für einen bevorstehenden Artikel oder einen Auswärtsstatus. Er zeichnet einen ungefüllten Ring innerhalb desselben Durchmessers. Ein hohlen Punkt ist grau, es sei denn, ein Status setzt seine Farbe.

:::example {id="components/dot/forms" label="Drei Punktformen"}
:::

## Barrierefreiheit

- Die Farbe überträgt den Sinn nicht allein. Bei einer Punkt muss eine sichtbare Beschriftung vorhanden sein – dann ist der Punkt dekorativ und erhält `aria-hidden="true"`.
- Wenn keine sichtbaren Beschriftung vorliegt, weisen Sie dem Block den Rolle `role="img"` zu und geben ein sichtbares Name über `aria-label` aus, verstecken Sie `sf-dot-item` über `aria-hidden="true"`.
- Im erzwungenen Farbmodus verwendet der Punkt die Systemtextfarbe und eine kontrastierende Kontur.

:::example {id="components/dot/label" label="Punkte mit zugänglichem Namen"}
:::

## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-dot` |
| Bestandteile | `sf-dot-item` |
| Modifikatoren | `sf-dot--error`, `sf-dot--hollow`, `sf-dot--info`, `sf-dot--neutral`, `sf-dot--primary`, `sf-dot--ring`, `sf-dot--success`, `sf-dot--tertiary`, `sf-dot--warning` |
| Größen | `sf-dot--size-1`, `sf-dot--size-1/2`, `sf-dot--size-1/3`, `sf-dot--size-1/4`, `sf-dot--size-2`, `sf-dot--size-3` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

Die Modifikatoren setzen die Variablen, aus denen die Komponente ihr Erscheinungsbild ableitet. Diese Variablen sind interne Details und können sich ändern. Passen Sie das Projekt über die gemeinsamen Design-Tokens an. Die Darstellung einer Smart-Komponente können Sie darüber hinaus über ihre Vorlage anpassen (siehe [Komponentenvariablen](/de/guide/components/what-is/#komponentenvariablen)). Die Standardwerte stammen aus der Grundregel für `.sf-dot`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-dot-item--background-color` | `var(--sf-primary)` | `box-shadow`, `background-color` |
| `--sf-dot-item--border-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-dot .sf-dot-item`: `var(--sf-radius-circle)` | `border-radius` |
| `--sf-dot-item--ring` | `var(--sf-a2)` | `box-shadow`, `gap`, `outline`, `outline-offset` |
| `--sf-dot-item--size` | `var(--sf-a8)` | `height`, `block-size`, `width`, `inline-size` |

## Siehe auch

- [Bades](/de/components/feedback/badges/)
