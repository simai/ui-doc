---
title: "Was ist eine Hilfsklasse?"
description: "Mit Hilfsklassen gestalten Sie Elemente und ordnen sie im Layout an, ohne eigenes CSS zu schreiben."
---

# Was ist eine Hilfsklasse?

Mit Hilfsklassen gestalten Sie Elemente und ordnen sie im Layout an, ohne eigenes CSS zu schreiben. Hier erfahren Sie, wie eine Hilfsklasse aufgebaut ist und wofür Sie sie einsetzen können.

## Definition

Eine **Hilfsklasse** ist eine CSS-Klasse, die den Wert einer einzelnen Eigenschaft festlegt. Beispiele sind Abstand, Breite, Hintergrundfarbe und Ausrichtung eines Flexcontainers.

```html
<div class="p-2 bg-surface-container radius-2">…</div>
```

Hier legen drei Hilfsklassen das Aussehen fest: `p-2` den Innenabstand, `bg-surface-container` den Hintergrund und `radius-2` den Eckenradius. Eigenes CSS ist dafür nicht erforderlich.

### Beispiel

Auch die Anordnung lässt sich so festlegen. Im Beispiel definieren Klassen auf demselben Element einen Flexcontainer mit Zeilenumbruch, den Abstand zwischen den Elementen, den Innenabstand, den Hintergrund und die abgerundeten Ecken.

:::example {id="guide/utility-panel" label="Abstände und Anordnung"}
:::

**Komponentenmodifikatoren** wie `sf-menu--horizontal` wählen eine Variante der Komponente. Wie sich ihre Aufgabe von Hilfsklassen unterscheidet, zeigt der Abschnitt [Aufbau einer Komponente](/de/guide/components/what-is/#aufbau-aus-wurzelelement-teilen-modifikatoren-und-zuständen).

## Wozu dienen Hilfsklassen?

- **Direkt im Markup kombinieren.** Sie gestalten ein Element mit vorhandenen Klassen. Dafür brauchen Sie weder einen neuen Klassennamen noch eine eigene CSS-Regel, die Sie später pflegen müssen.
- **Werte aus dem Designsystem.** Jede Hilfsklasse verwendet einen Tokenwert. So entspricht `p-2` dem Wert `var(--sf-space-2)` und `bg-primary` dem Wert `var(--sf-primary)`. Ändert sich das Farbschema oder die Skala, übernehmen alle betroffenen Elemente die Änderung.
- **Responsive Varianten an derselben Stelle.** Ein Präfix wie in `md:flex-row` beschreibt das Verhalten ab einer bestimmten Breite direkt neben der Basisklasse.
- **Bedarfsgerechtes Laden.** Der Loader erkennt die Klassen auf der Seite und lädt die benötigten Module. Siehe [Wie Hilfsklassen geladen werden](/de/guide/utilities/loading/).

## Hilfsklassen ohne Präfix

Komponentenklassen beginnen mit dem Präfix `sf-`, etwa `sf-button` und `sf-menu`. **Hilfsklassen haben kein Präfix.** Das hält häufig verwendete Namen wie `flex`, `p-2`, `hidden` und `container` kurz.

Kurze, allgemeine Namen wie `hidden`, `container`, `table` und `content` können mit Projektklassen oder Klassen anderer Bibliotheken kollidieren. Falls Ihr Projekt schon eine Klasse `.container` verwendet, prüfen Sie beim Einbinden des Frameworks, welche Regeln auf sie wirken.

**Siehe auch:** [Aufbau einer Komponente und ihre Modifikatoren](/de/guide/components/what-is/#aufbau-aus-wurzelelement-teilen-modifikatoren-und-zuständen) und [Wie Hilfsklassen geladen werden](/de/guide/utilities/loading/).
