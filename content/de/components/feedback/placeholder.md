---
title: "Platzhalter"
description: "Erklären Sie, warum ein Bereich leer ist: Es fehlen Daten, die Suche ergab keine Treffer oder der Bereich enthält noch keine Inhalte."
profile: reference
---

# Platzhalter

:badge[sf-placeholder]{variant=outline scheme=on-surface size=1/2} :badge[1.2.0]{variant=outline scheme=on-surface size=1/2}

Ein Platzhalter erklärt, warum ein Bereich leer ist: Es liegen keine Daten vor, die Suche hat nichts gefunden oder der Bereich wurde noch nicht gefüllt. Verwenden Sie während des Ladens einen [Ladeplatzhalter](/de/components/feedback/skeleton/). Die [Smart-Komponente für leere Zustände](/de/smart/feedback/empty-state/) bietet einen Ladeindikator bzw. einen Ring mit Prozentwert im Symbolbereich sowie vordefinierte Gründe und Aktionen (`kind="processing"`, `value`).

## Beispiel

:::example {id="components/placeholder/basic" label="Leerer Bereich mit Aktion"}
:::

## HTML-Struktur

`sf-placeholder` enthält das Bild `sf-placeholder__visual` und den Inhaltsbereich `sf-placeholder__content`. Auf `sf-placeholder__header` mit `sf-placeholder__title` und `sf-placeholder__description` folgt `sf-placeholder__actions`.

- Der Block, `sf-placeholder__content` und `sf-placeholder__title` werden benötigt.
- Verwenden Sie `sf-placeholder__description`, um den Grund zu erklären oder einen nächsten Schritt vorzuschlagen.
- `sf-placeholder__visual` hält eine Illustration oder ein großes Symbol. Es ist ein direktes Kind des Blocks und schrumpft nicht.
- Wenn der Benutzer die Situation beheben kann, legen Sie einen deutlich beschrifteten Knopf in `sf-placeholder__actions`.
- Die Komponente funktioniert ohne JavaScript.

## Varianten

### Anordnung

`sf-placeholder--column`, `sf-placeholder--row` • [Klassenreferenz](#css-klassen)

Das Standard-Layout `sf-placeholder--column` zentriert die Abbildung über den Text. Verwenden Sie sie für einen leeren Zustand in der Mitte eines Abschnitts. Verwenden Sie `sf-placeholder--row` für einen weiten Bereich wie den Platz über einer Tabelle, um die Abbildung neben dem Text zu platzieren und den Text auf den Inline-Start auszurichten.

:::example {id="components/placeholder/overview" label="Anordnungen des Platzhalters"}
:::

### Leere Liste, keine Treffer und Fehler

Die gleiche Markierung deckt drei häufige Fälle ab. In einem neuen Abschnitt, verwenden Sie den Titel, um zu erklären, was dort gehört, und eine primäre Schaltfläche, um den ersten Eintrag zu erstellen. Für eine Suche ohne Ergebnisse, erwähnen Sie die Abfrage und geben Sie eine Schaltfläche, um es zu löschen.

:::example {id="components/placeholder/states" label="Leerer Bereich, keine Suchergebnisse und Ladefehler"}
:::

## Barrierefreiheit

- Verwenden Sie ein Heading-Element (`h2`–`h4`) auf der Ebene section-s, so dass der leere Zustand in der Seiten-Heading-Struktur erscheint.
- Die Illustration ist dekorativ. Geben Sie dem Icon `aria-hidden="true"` oder dem Bild ein leeres `alt`.
- Wenn ein leeres Zustands angezeigt wird, nachdem eine Benutzeraktion (Suche, Filter) durchgeführt wurde, melden Sie dies über ein Feld mit `role="status"` um den Fill-Element.
- Beschriften Sie die Schaltfläche mit der Aktion, wie z.B.     .Create project. . . .Ein Staatslabel wie .Empty .

## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-placeholder` |
| Bestandteile | `sf-placeholder__actions`, `sf-placeholder__content`, `sf-placeholder__description`, `sf-placeholder__header`, `sf-placeholder__title`, `sf-placeholder__visual` |
| Modifikatoren | `sf-placeholder--column`, `sf-placeholder--row` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

Die Modifikatoren setzen die Variablen, aus denen die Komponente ihr Erscheinungsbild ableitet. Diese Variablen sind interne Details und können sich ändern. Passen Sie das Projekt über die gemeinsamen Design-Tokens an. Die Darstellung einer Smart-Komponente können Sie darüber hinaus über ihre Vorlage anpassen (siehe [Komponentenvariablen](/de/guide/components/what-is/#komponentenvariablen)). Die Standardwerte stammen aus der Grundregel für `.sf-placeholder`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-placeholder--background-color` | `var(--sf-transparent)` | `background-color` |
| `--sf-placeholder--color` | `var(--sf-on-surface)` | `color` |
| `--sf-placeholder--description-color` | `var(--sf-on-surface-variant)` | `color` |
| `--sf-placeholder--description-height` | `var(--sf-text--height)` | `line-height` |
| `--sf-placeholder--description-size` | `var(--sf-text--size)` | `font-size` |
| `--sf-placeholder--gap` | `var(--sf-space-1)` | `gap` |
| `--sf-placeholder--title-height` | `var(--sf-heading-4--height)` | `line-height` |
| `--sf-placeholder--title-size` | `var(--sf-heading-4--size)` | `font-size` |
| `--sf-placeholder-actions--gap` | `var(--sf-gap--actions)` | `gap` |
| `--sf-placeholder-content--gap` | `var(--sf-placeholder-right--gap, var(--sf-space-1))` | `gap` |
| `--sf-placeholder-header--gap` | `var(--sf-placeholder-top--gap, var(--sf-space-1/3))` | `gap` |

## Siehe auch

- [Skeleton](/de/components/feedback/skeleton/)
- [Featured icon](/de/components/content/featured-icon/)
