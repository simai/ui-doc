---
title: "Inhaltsverzeichnis"
description: "Die bisherige Klasse für Inhaltsverzeichnisse wird zum 1. Januar 2027 eingestellt. Verwenden Sie für das Inhaltsverzeichnis einer Seite sf-contents."
profile: reference
---

# Inhaltsverzeichnis

:badge[sf-outline]{variant=outline scheme=on-surface size=1/2} :badge[1.2.0]{variant=outline scheme=on-surface size=1/2}

`sf-outline` wird aus SIMAI Framework entfernt, weil der Name mit der Farbrolle `--sf-outline` übereinstimmt. Die Klassen behalten ihre Darstellung bis zum 1. Januar 2027. Die erste Verwendung auf einer Seite wird in `SF.deprecations` vermerkt. Für das [Inhaltsverzeichnis](/de/smart/navigation/contents/) einer Seite verwenden Sie `<sf-contents>`. Es markiert beim Scrollen den aktuellen Abschnitt automatisch.

| Bisher | Neu |
|:---|:---|
| `nav.sf-outline` mit `sf-outline__list` Listen | `<sf-contents>` |

Die folgende Referenz beschreibt das bisherige HTML für Seiten, auf denen die Komponente bereits verwendet wird.

## Beispiel

:::example {id="components/outline/overview" label="Inhaltsverzeichnis der Seite"}
:::

## HTML-Struktur

`nav.sf-outline` enthält die Liste `ul.sf-outline__list`. In `li` steht der Link `sf-outline__link`. Ein verschachteltes `ul.sf-outline__list` innerhalb von `li` bildet die nächste eingerückte Ebene.

- Geben Sie dem `<nav>` root einen zugänglichen Namen, um das Inhaltsverzeichnis von der Hauptnavigation der Site zu unterscheiden.
- Passen Sie die Listenhierarchie mit den Überschriften an. Ein `h2` ist ein Top-Level-Eintrag und ein `h3` ist verschachtelt.
- Verbindung zu jeder Position `id` (z. B. `href="#install"`).
- Die Komponente funktioniert ohne JavaScript. Die Anwendung markiert den aktuellen Abschnitt.

## Zustände

### Aktueller Bereich

Ein Link mit `aria-current="location"` verwendet den `--sf-primary-container-active` Hintergrund und die `--sf-on-primary-container` Textfarbe, ohne Streifen am Anfang der Zeile. Setzen Sie dieses Attribut nur auf dem Link zum aktuellen Abschnitt auf dem Bildschirm. Das `data-sf-outline-active` Attribut gibt einen Link das gleiche Aussehen, aber Bildschirmleser nicht ankündigen.

:::example {id="components/outline/state-current" label="Gewöhnlicher und aktueller Link"}
:::

### Fokus

Wenn der Benutzer zu einem Link Tabs, `:focus-visible` zeigt einen Fokusring. Das Beispiel verwendet die `focus-visible` Klasse, die die Komponente Stile auf die gleiche Weise wie `:focus-visible`.

:::example {id="components/outline/state-focus" label="Link mit Tastaturfokus"}
:::

## Barrierefreiheit

- Geben Sie dem `nav` ein `aria-label` wie z.B. -Page-Inhalte, um es von anderen Navigationsregionen zu unterscheiden.
- Stellen Sie `aria-current="location"` ein, damit Bildschirmleser den aktuellen Abschnitt ankündigen können.
- Links in der gleichen Reihenfolge wie Überschriften auf der Seite.
- Jede verschachtelte Ebene wird am logischen Anfang der Zeile eingerückt. Die Einrückung spiegelt sich in rechts-nach-links Text.

## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Bestandteile | `sf-outline__link`, `sf-outline__list` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

Die Modifikatoren setzen die Variablen, aus denen die Komponente ihr Erscheinungsbild ableitet. Diese Variablen sind interne Details und können sich ändern. Passen Sie das Projekt über die gemeinsamen Design-Tokens an. Die Darstellung einer Smart-Komponente können Sie darüber hinaus über ihre Vorlage anpassen (siehe [Komponentenvariablen](/de/guide/components/what-is/#komponentenvariablen)). Die Standardwerte stammen aus der Grundregel für `.sf-outline`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-outline--color` | `var(--sf-on-surface-variant)` | `color` |
| `--sf-outline--current-background` | `var(--sf-primary-container-active)` | `background-color` |
| `--sf-outline--current-color` | `var(--sf-on-primary-container)` | `color` |
| `--sf-outline--current-indicator` | `var(--sf-transparent)` | `border-inline-start-color` |
| `--sf-outline--gap` | `var(--sf-space-1/3)` | `gap`, `padding-top`, `padding-block-start` |
| `--sf-outline--hover-background` | `var(--sf-surface-container-hover)` | `background-color` |
| `--sf-outline--hover-color` | `var(--sf-on-surface)` | `color` |
| `--sf-outline--indent` | `var(--sf-space-2)` | `padding-inline-start` |
| `--sf-outline--indicator-width` | `var(--sf-a2)` | `padding-inline-start`, `border-inline-start-width` |
| `--sf-outline--link-padding-block` | `var(--sf-space-1/4)` | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-outline--link-padding-inline` | `var(--sf-space-1)` | `padding-inline`, `padding-inline-start` |

## Siehe auch

- [Bildlaufleiste](/de/components/tools/scrollbar/)
- [Inhaltsverzeichnis (`<sf-contents>`)](/de/smart/navigation/contents/)
