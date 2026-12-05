---
title: "Schaltflächengruppe"
description: "Fassen Sie zusammengehörige Schaltflächen zu einer Gruppe mit gemeinsamem Außenrahmen zusammen."
profile: reference
---

# Schaltflächengruppe

:badge[sf-button-group]{variant=outline scheme=on-surface size=1/2} :badge[1.7.2]{variant=outline scheme=on-surface size=1/2}

Eine Schaltflächengruppe fasst verwandte Aktionen für dasselbe Objekt zusammen. Benachbarte Rahmen gehen ineinander über, die äußeren Ecken behalten ihren Radius. Soll genau ein Wert gewählt werden, verwenden Sie den [segmentierten Umschalter](/de/smart/actions/segmented/). Er kann als Schaltflächengruppe oder als vertiefte Leiste mit hervorgehobener Auswahl dargestellt werden.

## Beispiel

:::example {id="components/button-group/overview" label="Schaltflächengruppe"}
:::

## HTML-Struktur

Der Container `<div class="sf-button-group">` enthält als direkte Kindelemente [Schaltflächen](/de/components/actions/buttons/) mit der Klasse `sf-button`.

- Knöpfe liegen als direkte Kinder des Containers: eine Gruppe verbindet nur diese. Symbolknöpfe `sf-icon-button` verbinden sich genauso wie beschriftete Knöpfe.
- Der Container benötigt ein überschaubares Label – `aria-label` oder `aria-labelledby`. Die Rolle `group` setzt der Komponenten-Script selbst, falls keine Rolle vorhanden ist.
- Das Skript weist `segment-start`, `segment-middle` und `segment-end` nach Knopffolge zu und aktualisiert sie als Schaltflächen hinzugefügt oder entfernt werden. Überlassen Sie diese Klassen dem Skript.
- Verwenden Sie eine Größe und ein Farbschema in einer Gruppe. Jeder Stil teilt sich eine dünne graue äußere Grenze und eine einzelne Trennlinie an jedem verbinden. Knopfstile ändern nur die Füllung, so dass auch eine transparente Schaltfläche erscheint innerhalb einer Gruppe skizziert.
- Für einen Knopf mit einem Menü, verwenden Sie eine [Split-Taste](/de/components/actions/buttons/#schaltfläche-mit-menü).

## Varianten

### Ausrichtung

Die Schaltflächen bilden standardmäßig eine Zeile. Legen Sie `data-orientation="vertical"` auf den Container, um sie zu stapeln. Die Schaltflächen füllen die Gruppenbreite und teilen einen äußeren Rand, der gut in einer schmalen Seitenleiste funktioniert. Das Skript erkennt auch `aria-orientation="vertical"` und kopiert seinen Wert auf `data-orientation`.

:::example {id="components/button-group/orientation" label="Ausrichtung"}
:::

### Symbolschaltflächen

Gruppen-Symbol-Tasten, um eine Formatierungs-Symbolleiste zu erstellen. Neben Schaltflächen teilen sich einen einzigen Rand, mit quadratischen inneren Ecken und dem üblichen äußeren Radius. Sie können Icon-Tasten und beschriftete Tasten der gleichen Größe mischen.

:::example {id="components/button-group/icon-buttons" label="Symbolschaltflächen als Gruppe"}
:::

### Wenn die Breite nicht ausreicht

Wenn eine Gruppe ihre Containerbreite überschreitet, wechselt sie auf eine Spaltenbreite mit der gleichen geteilten Umriss- und Einzelteiler-Spalte wie eine vertikale Gruppe. Sie kehrt in eine Zeile zurück, wenn Platz vorhanden ist. Die Gruppe scrollt nie horizontal. Das Einstellen von `data-orientation` deaktiviert die automatische Neuausrichtung.

Mit `overflow="more"` bleibt die Gruppe einzeilig. Passen Schaltflächen nicht mehr in die Zeile, erscheint am Ende ein gleich großes Segment „Mehr“ (⋯) im selben Stil. Sein Menü enthält die Symbole und Namen der ausgeblendeten Schaltflächen. Ein Klick auf den Menüeintrag aktiviert die ursprüngliche Schaltfläche. Ohne weitere Angaben verschwinden die hinteren Schaltflächen zuerst. Mit `priority` können Sie die Reihenfolge ändern. `priority="1"` ist die höchste Priorität. Je größer die Zahl, desto früher verschwindet die Schaltfläche. Schaltflächen ohne Angabe verschwinden zuerst, solche mit `priority="pin"` bleiben immer sichtbar. Die primäre und die gedrückte Schaltfläche bleiben ebenfalls sichtbar. Das Skript kennzeichnet ausgeblendete Schaltflächen selbst mit `sf-button-group-out`.

:::example {id="components/button-group/overflow" label="Schmaler Container mit Spalte und „Mehr“"}
:::

## Zustände

### Gedrückte Schaltfläche

Eine Schaltfläche mit `aria-pressed="true"` oder der Klasse `active` liegt über ihren Nachbarn. Dadurch bleibt ihr Rahmen an den gemeinsamen Kanten sichtbar. Verwenden Sie `aria-pressed` für Umschaltflächen, die eine Option unabhängig von den anderen ein- oder ausschalten. Bei der Auswahl des Farbschemas über `sf-theme-button` mit `data-theme` verwaltet das Framework diesen Zustand selbst. Die Schaltfläche des gewählten Modus erscheint gedrückt (siehe [Farbschema](/de/components/tools/theme/)).

:::example {id="components/button-group/state-pressed" label="Gruppe von Umschaltflächen"}
:::

### Fokus

Wenn ein Benutzer auf einen Button tabs, erscheint sein Fokusring innerhalb seiner eigenen Grenzen und über den gemeinsamen Grenzen. Nachbarsegmente können ihn nicht clipen. Klicken mit einer Maus zeigt den Ring nicht an. Das Beispiel verwendet die Klasse `focus-visible`, die CSS wie `:focus-visible` behandelt.

:::example {id="components/button-group/state-focus" label="Schaltfläche in einer Gruppe mit Tastaturfokus"}
:::

## Barrierefreiheit

- Ein benannter Container mit der `group`-Rolle sagt assistive Technologie, dass die Tasten verwandt sind.
- Jeder Knopf bleibt ein separater Tab-Stopp und behält seine native Aktion. Die Gruppe fängt keine Pressen ab.
- Für eine einzelne Auswahl bietet die Smart Button Group einen `radiogroup` mit einem Tab-Stopp. Reserve `toolbar` für eine Symbolleiste mit voller Pfeiltastennavigation.
- Das Skript behält `aria-orientation` nur für Rollen, die es unterstützen (`toolbar`, `radiogroup`, `tablist`, `menu`, `listbox` und `tree`). Es entfernt das Attribut aus einem `group`.
- Die äußeren Ecken und Segmentrande spiegeln sich in rechts-nach-links-Layouts.

## JavaScript

Auf der Seite laden, findet das Skript `.sf-button-group` Elemente, legt ihre Rolle, Orientierung und Segment Klassen, und Uhren für Änderungen an ihren Kindern. Zwei Funktionen unterstützen Markup später eingefügt.

- `SF.ButtonGroup.init(target)` initialisiert alle Gruppen innerhalb von `target` (Standards auf `document`) und `target` selbst, wenn es sich um eine Gruppe handelt.
- `SF.ButtonGroup.sync(group)` berechnet einmalig die Rolle, Orientierung und Segmentklassen für eine Gruppe neu.

Die Komponente sendet keine Ereignisse aus. Das `SF.ButtonGroup` Objekt wird mit dem Komponentenskript verfügbar. Der Loader lädt es, wenn er `.sf-button-group` findet. `SF.Loader` ist verfügbar, wenn `window` `sf-loader-init` feuert. `SF.Loader.ready('ButtonGroup', callback)` ruft die Funktion auf, sobald die Komponente registriert ist.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('ButtonGroup', () => {
  SF.ButtonGroup.init(document.querySelector('#toolbar-area'));
}));
```

## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-button-group` |
| Bestandteile | `sf-button-group-message`, `sf-button-group-message--size-1/2`, `sf-button-group-message--size-1/3`, `sf-button-group-message--size-2`, `sf-button-group-out` |
| Modifikatoren | `sf-button-group--invalid` |

Das gleiche Stylesheet enthält die Spurklassen für die [Segmentierte Steuerung](/de/smart/actions/segmented/#hinweise-zur-implementierung). Die `sf-segmented` Komponente setzt diese Klassen automatisch: `sf-button-group--backdrop-color`, `sf-button-group--backdrop-media`, `sf-button-group--folded`, `sf-button-group--full-width`, `sf-button-group--on-surface`, `sf-button-group--plate-raised`, `sf-button-group--primary`, `sf-button-group--radius-default`, `sf-button-group--radius-rounded`, `sf-button-group--radius-square`, `sf-button-group--secondary`, `sf-button-group--segmented`, `sf-button-group--size-1/2`, `sf-button-group--size-1/3`, `sf-button-group--size-2`, `sf-button-group--size-3`, `sf-button-group-count`, `sf-button-group-icon-only`, `sf-button-group-label--hidden`, `sf-button-group-narrow`, `sf-button-group-plate`, `sf-button-group-segment`. Knopfgruppen brauchen sie nicht.

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

### Anpassung

Diese CSS-Variablen bilden die öffentliche Schnittstelle zur Anpassung. Wie bei Attributen werden Umbenennungen und Entfernungen vorab im Änderungsprotokoll angekündigt. Das Framework setzt sie nicht selbst. Definieren Sie sie deshalb direkt an der Komponente (`.sf-button-group`) oder an einem übergeordneten Element. Sie gestalten den Grundzustand. Hover, Fokus, gedrückte und deaktivierte Zustände sowie Fehler bleiben sichtbar.

| Variable | Bedeutung | Standardwert |
|:---|:---|:---|
| `--sf-button-group-background-color` | Restfüllung der segmentierten Strecke. | `var(--sf-surface-container)` (abhängig von Darstellung) |
| `--sf-button-group-padding` | Interne Ausnutzung der Pfadlinie des segmentierten Designs an allen Seiten, der Abstand zwischen den Segmenten; die Rundung der Platte bleibt konzentrisch. | `var(--sf-a4)` (abhängig von Darstellung und Größe) |
| `--sf-button-group-radius` | Eckradius der Leiste. Standardmäßig verwendet sie denselben Systemradius wie benachbarte Schaltflächen. Für das Segment und die Auswahlmarkierung wird der Innenabstand von diesem Radius abgezogen. Damit die Ecken konzentrisch bleiben, beträgt der Radius mindestens `a2`. Ein ausdrücklich gesetztes Attribut `radius` hat Vorrang. | `var(--sf-button-radius, var(--sf-radius--ui))` (abhängig von Darstellung und Größe) |
| `--sf-button-group-color` | Farbe der Beschriftung und der Ikone des nicht ausgewählten Abschnitts im ruhigen Zustand; Farben bei Hervorhebung, Klick und Unzugänglichkeit bleiben konstant. | `var(--sf-on-surface-container-variant)` (abhängig von Darstellung) |
| `--sf-button-group-plate-background-color` | Füllen Sie den Indikator unter dem ausgewählten Segment. Der deaktivierte Zustand behält seine eigene Füllung. | `var(--sf-place--plate, light-dark(var(--sf-surface-raised), var(--sf-surface-container-active)))` (abhängig von Darstellung und Farbschema) |
| `--sf-button-group-plate-color` | Beschriftung, Symbol und Zählfarbe auf dem ausgewählten Segment-Indikator. | `var(--sf-place--on-plate, var(--sf-on-surface))` (abhängig von Darstellung und Farbschema) |
| `--sf-button-group-count-color` | Zählen Sie Farbe in einem nicht ausgewählten Segment. Die ausgewählte Zahl verwendet die Farbe des Inhalts von Indicator. | `currentColor` (abhängig von Darstellung) |

```css
.sf-button-group {
  --sf-button-group-radius: 0;
}
```

### Interner Aufbau

Die übrigen Variablen dienen dem internen Aufbau. Modifikatoren setzen sie und die Bestandteile der Komponente lesen sie aus. Namen und Aufbau können sich mit jeder Version ändern. Definieren Sie diese Variablen daher nicht im Projekt. Der Standardwert stammt aus der Grundregel für `.sf-button-group`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-button-group--count-gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-button-group.sf-button-group--segmented`: `var(--sf-ui-1--text-space-x)` | `margin-inline-start` |
| `--sf-button-group--padding` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-button-group.sf-button-group--segmented`: `var(--sf-button-group-padding, calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-ui-1--space-y-tightness-low)))` | `--sf-button-group--plate-inner-radius`, `gap`, `padding`, `--sf-button-group--segment-padding-block`, `--sf-button-group--segment-padding-inline-start`, `--sf-button-group--segment-padding-inline-end` |
| `--sf-button-group--plate-fill` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-button-group--segmented.sf-button-group--primary`: `var(--sf-button-group-plate-background-color, var(--sf-primary))` | `--sf-button--background-color`, `background-color` |
| `--sf-button-group--plate-inner-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-button-group.sf-button-group--segmented`: `max(var(--sf-a2), calc(var(--sf-button-group--plate-radius) - var(--sf-button-group--padding)))` | `border-radius` |
| `--sf-button-group--plate-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-button-group.sf-button-group--segmented`: `var(--sf-button-group-radius, var(--sf-button-radius, var(--sf-radius--ui)))` | `--sf-button-group--radius`, `--sf-button-group--plate-inner-radius` |
| `--sf-button-group--plate-shadow` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-button-group--segmented.sf-button-group--primary`: `none` | `--sf-button--box-shadow`, `box-shadow` |
| `--sf-button-group--plate-variant` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-button-group--segmented.sf-button-group--plate-raised`: `var(--sf-on-surface-raised-variant)` | `--sf-on-surface-variant` |
| `--sf-button-group--radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-button-group.sf-button-group--segmented`: `var(--sf-button-group--plate-radius)` | `border-radius` |
| `--sf-button-group--segment-padding-block` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-button-group--segmented > .sf-button-group-segment`: `max(calc(var(--sf-px) * 0), calc(var(--sf-button--padding-top) - var(--sf-button-group--padding)))` | `padding-top`, `padding-bottom`, `padding-block`, `padding-left`, `padding-right`, `padding-inline` |
| `--sf-button-group--segment-padding-inline-end` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-button-group--segmented > .sf-button-group-segment`: `max(calc(var(--sf-px) * 0), calc(var(--sf-button--padding-inline-end) - var(--sf-button-group--padding)))` | `padding-inline-end` |
| `--sf-button-group--segment-padding-inline-start` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-button-group--segmented > .sf-button-group-segment`: `max(calc(var(--sf-px) * 0), calc(var(--sf-button--padding-inline-start) - var(--sf-button-group--padding)))` | `padding-inline-start` |
| `--sf-button-group--text-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-button-group.sf-button-group--segmented`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-button-group--text-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-button-group.sf-button-group--segmented`: `var(--sf-text-size-1)` | `font-size` |

## Siehe auch

- [Knopf](/de/components/actions/buttons/)
- [Segmentierte Steuerung intelligente Komponente](/de/smart/actions/segmented/)
