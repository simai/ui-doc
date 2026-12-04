---
title: "Bildlaufleiste"
description: "Verwenden Sie einheitliche Bildlaufleisten mit reserviertem Platz. Sie erscheinen beim Scrollen und blenden sich in Ruhe aus."
profile: reference
---

# Bildlaufleiste

:badge[sf-scrollbar]{variant=outline scheme=on-surface size=1/2} :badge[1.5.2]{variant=outline scheme=on-surface size=1/2}

Alle scrollbaren Bereiche in SIMAI Framework erhalten automatisch dieselbe Bildlaufleiste. Sie ist 14 px breit: 4 px Abstand zum Inhalt, 6 px für den abgerundeten Schieber und 4 px bis zum äußeren Rand. Die Spur ist transparent. Der Schieber verwendet die Rahmenfarbe der Oberfläche (`--sf-outline`), beim Ziehen deren sekundäre Textfarbe. Der Platz bleibt auch bei ausgeblendeter Leiste reserviert, sodass sich der Text nicht verschiebt.

Standardmäßig erscheint die Scrollleiste, wenn die Region scrollt, der Zeiger nähert sich seiner Kante, oder Fokus ist in ihm. Es erscheint auch einmal, wenn die Region zuerst erscheint. Es versteckt sich nach einer Sekunde der Inaktivität. Touchscreens und erzwungen-Farben-Modus verwenden das System scrollbar. Firefox verwendet die gleiche Farbe und verstecken Verhalten, sondern bestimmt seine eigene Scrollleiste Breite.

`sf-scrollbar` wickelt ein `sf-scrollbar__viewport`. Es gibt dem Viewport einen Tastaturfokus-Stopp und einen zugänglichen Namen, verblasst Kanten, wo mehr Inhalt verfügbar ist, und Karten `data-mode` Keywords zu Scrollbar Klassen.

## Beispiel

:::example {id="components/scrollbar/overview" label="Liste mit Bildlaufleiste"}
:::

## HTML-Struktur

Der Wurzelknoten `sf-scrollbar` enthält als direktes Kindelement `sf-scrollbar__viewport`, in dem der eigentliche Inhalt steht.

- Die Höhe (für horizontale Scrollung die Breite) wird vom externen Szenario festgelegt, nicht vom Komponenten: Die Scrollregion scrollt innerhalb dieser.
- Nur die direkten `sf-scrollbar__viewport` Kinderrollen.
- Geben Sie der Region einen zugänglichen Namen mit `aria-label` oder `aria-labelledby`.

## Varianten

### Darstellung des Balkens

Klassen werden der Scrollbereichs zugewiesen und werden miteinander kombiniert; bei `sf-scrollbar` werden die gleichen Wörter über einen Leerzeichen in `data-mode` angegeben, beispielsweise `data-mode="thin flush"`.

| Klasse | `data-mode` Schlüsselwort | Funktion | Wo einsetzen |
|:---|:---|:---|:---|
| `scrollbar-always` | `always` | Sichtbar immer | Tabellen, Protokolle, Codes und lange Feeds |
| `scrollbar-thin` | `thin` | fein: 2, am Rand – 6 | Seitennavigation und Inhaltsverzeichnis |
| `scrollbar-flush` | `flush` | ohne Spacer am Ende | Grenzlose Regionen am Rand eines Fensters oder einer Platte |
| `scrollbar-square` | `square` | ohne abgerundete Formen | Rechteckige Regionen und Medien |
| `scrollbar-hidden` | `hidden` | nicht anzeigen | Zeilen von Chips oder Tabulatoren mit verblassenden Kanten oder Pfeilen |

Verwenden Sie die Standardeinstellungen für Menüs, Optionslisten, Seitenfelder, Dialoge, umrandete Listen, Textfelder und die Seite selbst.

:::example {id="components/scrollbar/modes" label="Standard-Bildlaufleiste sowie always, thin und hidden"}
:::

### Achse

Verwenden Sie `data-axis="horizontal"` für einen horizontalen Streifen. Das Ansichtsfenster scrollt seitlich, und das horizontale Fade folgt der Schreibrichtung.

:::example {id="components/scrollbar/horizontal" label="Horizontaler Bildlauf"}
:::

## Verwendung

### Verlauf am Rand

Wenn mehr Inhalt jenseits einer Kante liegt, verblasst die Kante, um anzuzeigen, dass der Benutzer weiter scrollen kann. Das Skript markiert diese Kanten in `data-sf-scrollbar-more` (`start`, `end` oder `both`). Das Fade erstreckt sich nach innen um `--sf-scrollbar-fade-size` (Standard `--sf-space-2`). Ein Rand hat keine Fade, wenn der Benutzer es erreicht oder der gesamte Inhalt passt. Stellen Sie die Größe auf `0px`, um das Fade für eine Region zu deaktivieren.

### Frühere Bezeichnungen

Diese Namen funktionieren bis 2027-01-01. `SF.deprecations` zeichnet ihre Verwendung zusammen mit dem Ersatz auf:

| Bisher | Schreiben |
|:---|:---|
| `data-mode="overlay"`, `data-mode="standard"` | Lassen Sie das Attribut zur Verwendung des Standardverhaltens aus. |
| `data-mode="persistent"` | `data-mode="always"` |
| `data-sf-scrollbar` | `data-mode` |
| `scroll-hover` | Die Scrollleiste versteckt sich automatisch. |
| `scroll-subtle`, `scroll-bg-*`, farbspezifische `scroll-*` | Die Farbe kommt von der Oberfläche. |
| `scroll-radius-1…4`, `scroll-bg-radius-1…4` | Die Klasse für abgerundete Enden weglassen oder `scrollbar-square` verwenden. |
| `scroll-1…4`, `scroll-bg-1…4` | Die Klasse für die Standardbreite weglassen oder `scrollbar-thin` verwenden. |
| Klasse `scrollbar` | Jede scrollbare Region hat eine Scrollleiste. |

## Barrierefreiheit

- Die `sf-scrollbar__viewport` Region erhält die `region` Rolle und, wenn kein Tabindex vorhanden ist, `tabindex="0"`. Sein zugänglicher Name kommt von seinem `aria-label` oder `aria-labelledby`, dann die Wrapper . `aria-label`, dann .Scroll . Benutzer können mit den Pfeiltasten, Seite nach oben, Seite nach unten, zu Hause und Ende scrollen.
- Vermeiden Sie `scrollbar-hidden`, wenn die Scrollleiste die einzige Anzeige für mehr Inhalt ist. Halten Sie einen Rand des geclippten Inhalts sichtbar.
- Mit aktivierter reduzierter Bewegung erscheint und versteckt sich die Scrollleiste ohne Animation.

## JavaScript

Das Skript findet `.sf-scrollbar` roots auf Seitenlast und in Markup hinzugefügt später. `SF.Scrollbar.init(target)` initialisiert Wurzeln in `target`, und `SF.Scrollbar.destroy(root)` entfernt Ereignishandler. Das Skript schreibt `data-sf-scrollbar-overflow` (`true`, wenn der Inhalt überläuft) und `data-sf-scrollbar-more` auf der Wurzel. Die Komponente sendet keine Ereignisse aus.

## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-scrollbar` |
| Bestandteile | `sf-scrollbar__viewport` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

Die Modifikatoren setzen die Variablen, aus denen die Komponente ihr Erscheinungsbild ableitet. Diese Variablen sind interne Details und können sich ändern. Passen Sie das Projekt über die gemeinsamen Design-Tokens an. Die Darstellung einer Smart-Komponente können Sie darüber hinaus über ihre Vorlage anpassen (siehe [Komponentenvariablen](/de/guide/components/what-is/#komponentenvariablen)). Die Standardwerte stammen aus der Grundregel für `.sf-scrollbar`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-scrollbar--fade-direction` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-scrollbar__viewport`: `to bottom` | `mask-image` |
| `--sf-scrollbar--fade-end` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-scrollbar__viewport`: `0px` | `mask-image` |
| `--sf-scrollbar--fade-start` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-scrollbar__viewport`: `0px` | `mask-image` |

## Siehe auch

- [Inhaltsverzeichnis](/de/smart/navigation/contents/)
