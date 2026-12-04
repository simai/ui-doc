---
title: "Fortschrittsskala"
description: "Stellen Sie den Fortschritt mit zehn Segmenten dar, eines pro zehn Prozentpunkte."
profile: reference
---

# Fortschrittsskala

:badge[sf-progress-scale]{variant=outline scheme=on-surface size=1/2} :badge[1.8.0]{variant=outline scheme=on-surface size=1/2}

Die Skala gliedert den Fortschritt in zehn Abschnitte, einen je zehn Prozentpunkte. So lassen sich etwa die Profilvervollständigung oder Einrichtungsschritte anschaulicher darstellen. Bei kontinuierlich wechselnden Werten eignet sich ein [Fortschrittsbalken](/de/components/feedback/progress-bar/). Mit `data-steps` lassen sich zwei bis zehn Stufen darstellen, etwa „4 von 5“.

## Beispiel

:::example {id="components/progress-scale/basic" label="Skala bei 60 Prozent"}
:::

## HTML-Struktur

Für die Skala genügt ein leerer Block `sf-progress-scale` mit den entsprechenden Attributen. Das Skript ergänzt den Container `sf-progress-scale-container` mit zehn Segmenten `sf-progress-scale-block` und die Beschriftung `sf-progress-scale-text` für den Prozentwert.

- Mit `data-value` setzen Sie einen Wert von 0 bis 100. Jeder vollständig erreichte Zehnerschritt füllt ein Segment. Bei 31 % sind drei Segmente gefüllt, das vierte kommt bei 40 % hinzu.
- Verwenden Sie `data-meter="true"` für eine begrenzte Menge (`role="meter"`) anstatt Aufgabenfortschritt.
- `data-size` bestimmt die Größe, `data-tone` den Status. Das Skript setzt anhand dieser Attribute die Klassen `sf-progress-scale--size-*`, `sf-progress-scale--<Status>` und `sf-progress-scale--<Die Dozenten>` und entfernt die übrigen. Setzen Sie diese Klassen nicht manuell.
- Stellen Sie `data-steps` von 2 auf 10 ein, um die vielen Segmente anzuzeigen (siehe [Level](#ebene)).
- `data-warning-at` und `data-error-at` setzen prozentuale Schwellenwerte. Die erste gilt für die Warnfarbe und die zweite für die Fehlerfarbe, es sei denn, `data-tone` gibt einen schwerwiegenderen Status an.
- `data-show-text="false"` versteckt das numerische Etikett.
- Setzen Sie den Namen der Skala mit `data-label` und liefern Sie alternative Formulierungen für Bildschirmleser mit `data-value-text`.

## Varianten

### Status

Status bestimmt die Farbe der ausgefüllten Bereiche. Ohne Attribut haben die Bereiche die Standardfarbe der Thema. `data-tone` nimmt `neutral` (grau), `info`, `success`, `warning` und `error` an.

:::example {id="components/progress-scale/status" label="Zustände der Skala"}
:::

### Ebene

`sf-progress-scale--level` • [Klassenreferenz](#css-klassen)

Stellen Sie `data-steps` zwischen 2 und 10 ein, um ein Niveau anstatt einen Prozentsatz zu zeigen. Mit `data-steps="5"` und `data-value="80"` leuchten vier Segmente auf, das Etikett zeigt 4 von 5. Ein Screenreader kündigt 4 von 5. Segment zählt rund nach unten, wie es Prozentsätze tun. Verwenden Sie `data-value-text` für einen beschreibenden Wert, wie z.B.     .Good , für Passwortstärke. Das Skript gilt `sf-progress-scale--level` automatisch.

:::example {id="components/progress-scale/level" label="Stufe auf einer Skala mit fünf Segmenten"}
:::

### Größe

Fünf Stufen `data-size` – `1/3`, `1/2`, `1`, `2` und `3` – ändern die Höhe der Abschnitte und die Schriftgröße der Beschriftung, nicht die Anzahl der Abschnitte. Standardmäßig – `1`.

:::example {id="components/progress-scale/sizes" label="Größen der Skala"}
:::

### Im Fließtext

`sf-progress-scale--line-1/2`, `sf-progress-scale--line-1`, `sf-progress-scale--line-2` • [Klassenreferenz](#css-klassen)

`sf-progress-scale--line-1/2`, `sf-progress-scale--line-1` und `sf-progress-scale--line-2` passen die Skala in eine Textzeile im entsprechenden Größenschritt. Der Block nimmt die Linienhöhe ein und das Etikett sitzt rechts neben den Segmenten, wobei die Höhe der Tabellen- oder Listenzeilen erhalten bleibt.

:::example {id="components/progress-scale/line" label="Skala im Fließtext"}
:::

## Barrierefreiheit

- Das Skript setzt `role="progressbar"`, `aria-valuemin="0"`, `aria-valuemax="100"` und `aria-valuenow` am Element. Den Container der Segmente blendet es mit `aria-hidden="true"` vor assistiven Technologien aus.
- Setzen Sie den Namen mit `data-label` oder verknüpfen Sie ein sichtbares Etikett mit `aria-labelledby`. Ohne Namen, geben Sie nur die Nummer bekannt.
- Wenn ein Prozentsatz unklar ist, verwenden Sie `data-value-text` für einen Wert wie -3 von 10 Schritten. . . Es wird `aria-valuetext`.

## JavaScript

Das Script findet `.sf-progress-scale` Blöcke auf Seitenlast und in anschließend eingefügtem Markup. Aktualisieren Sie eine gerenderte Skala mit `SF.ProgressScale.setState(element, state)`. Die Felder `value`, `size`, `status`, `showText`, `label`, `valueText`, `meter`, `steps`, `warningAt` und `errorAt` entsprechen den Attributen. `SF.ProgressScale.getState(element)` gibt die aktuellen Werte zurück.

:::example {id="components/progress-scale/update" label="Wert per Skript ändern"}
:::

```js
const scale = document.querySelector('#profile-progress');
SF.ProgressScale.setState(scale, {value: 80});
```

Die Komponente registriert die `ProgressScale` Klasse. `SF.Loader` ist verfügbar, wenn `sf-loader-init` auf `window` feuert. `SF.Loader.ready('ProgressScale', callback)` gibt die Klasse an den Callback weiter, sobald er registriert ist.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('ProgressScale', (ProgressScale) => {
  const scale = new ProgressScale({param: {value: 30, size: '1', label: 'Profilfüllen'}});
  document.querySelector('#profile').append(scale.render());
}));
```

Parameter: `value`, `size`, `status`, `showText`, `label`, `valueText`, `meter`, `steps`, `warningAt`, `errorAt`. Das Komponentenevent wird nicht ausgelöst.

## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-progress-scale` |
| Bestandteile | `sf-progress-scale-block`, `sf-progress-scale-container`, `sf-progress-scale-text` |
| Modifikatoren | `sf-progress-scale--10`, `sf-progress-scale--100`, `sf-progress-scale--20`, `sf-progress-scale--30`, `sf-progress-scale--40`, `sf-progress-scale--50`, `sf-progress-scale--60`, `sf-progress-scale--70`, `sf-progress-scale--80`, `sf-progress-scale--90`, `sf-progress-scale--error`, `sf-progress-scale--info`, `sf-progress-scale--level`, `sf-progress-scale--line-1`, `sf-progress-scale--line-1/2`, `sf-progress-scale--line-2`, `sf-progress-scale--neutral`, `sf-progress-scale--success`, `sf-progress-scale--warning` |
| Größen | `sf-progress-scale--size-1`, `sf-progress-scale--size-1/2`, `sf-progress-scale--size-1/3`, `sf-progress-scale--size-2`, `sf-progress-scale--size-3` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

### Anpassung

Diese CSS-Variablen bilden die öffentliche Schnittstelle zur Anpassung. Wie bei Attributen werden Umbenennungen und Entfernungen vorab im Änderungsprotokoll angekündigt. Das Framework setzt sie nicht selbst. Definieren Sie sie deshalb direkt an der Komponente (`.sf-progress-scale`) oder an einem übergeordneten Element. Sie gestalten den Grundzustand. Hover, Fokus, gedrückte und deaktivierte Zustände sowie Fehler bleiben sichtbar.

| Variable | Bedeutung | Standardwert |
|:---|:---|:---|
| `--sf-progress-scale-fill-color` | Füllen Sie die Farbe für abgeschlossene Segmente. Wenn sie nicht gesetzt werden, verwenden sie die primäre Themenfarbe oder die aktuelle Statusfarbe. | `var(--sf-primary)` (abhängig von Status) |
| `--sf-progress-scale-track-color` | Nicht gefüllte Segmente. | `var(--sf-surface-container)` |
| `--sf-progress-scale-segment-gap` | Abstand zwischen den zehn Segmenten. | `var(--sf-a2)` |
| `--sf-progress-scale-radius` | Ecken jedes Segments | `var(--sf-radius-1/3)` |
| `--sf-progress-scale-color` | Sichtbarer Prozentsatz | `var(--sf-on-surface-variant)` |
| `--sf-progress-scale-gap` | Abstand zwischen den Segmenten und dem Prozentsatz. | `var(--sf-space-1/4)` (abhängig von Größe) |

```css
.sf-progress-scale {
  --sf-progress-scale-radius: 0;
}
```

### Interner Aufbau

Die übrigen Variablen dienen dem internen Aufbau. Modifikatoren setzen sie und die Bestandteile der Komponente lesen sie aus. Namen und Aufbau können sich mit jeder Version ändern. Definieren Sie diese Variablen daher nicht im Projekt. Der Standardwert stammt aus der Grundregel für `.sf-progress-scale`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-progress-scale--fill-color` | `var(--sf-progress-scale-fill-color, var(--sf-primary))` | `background-color` |
| `--sf-progress-scale--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-progress-scale--size-1/3`: `var(--sf-text-size-1/4)` | `font-size` |
| `--sf-progress-scale--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-progress-scale--size-1/3`: `var(--sf-progress-scale-gap, var(--sf-space-1/4))` | `gap` |
| `--sf-progress-scale--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-progress-scale--size-1/3`: `var(--sf-text-height-1/4)` | `line-height` |
| `--sf-progress-scale-container--height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-progress-scale--size-1/3 .sf-progress-scale-container`: `var(--sf-a4)` | `height` |

## Siehe auch

- [Fortschrittsbalken](/de/components/feedback/progress-bar/)
- [Fortschrittsskala intelligente Komponente](/de/smart/feedback/progress-scale/)
