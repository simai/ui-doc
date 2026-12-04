---
title: "Fortschrittsbalken"
description: "Zeigen Sie den Fortschritt eines Vorgangs an, wenn sich der erledigte Anteil in Prozent ausdrücken lässt."
profile: reference
---

# Fortschrittsbalken

:badge[sf-progress-bar]{variant=outline scheme=on-surface size=1/2} :badge[1.5.2]{variant=outline scheme=on-surface size=1/2}

Ein Fortschrittsbalken zeigt den erledigten Anteil eines Vorgangs zwischen 0 und 100 Prozent. Ist der Anteil unbekannt, verwenden Sie einen [Ladeindikator](/de/components/feedback/spinner/). Für einzelne Stufen eignet sich die [Fortschrittsskala](/de/components/feedback/progress-scale/).

## Beispiel

:::example {id="components/progress-bar/basic" label="Fortschritt mit Wert rechts"}
:::

## HTML-Struktur

`sf-progress-bar` enthält die Spur `sf-progress-bar-main`, darin liegt die Füllung `sf-progress-bar-progress`.

- Der Wert legt den Attribut `data-value` zwischen 0 und 100 fest. Der Komponentenskript legt die Füllbreite und die Zugänglichkeitseigenschaften fest; ohne Skript ist die Leiste leer.
- Der Block und die Spur besetzen die volle Reihenbreite. Eine Zahl auf der rechten Seite reduziert die Spurbreite um genau den Platz, den die Zahl benötigt.
- Die Prozentzahl wird selbst in `sf-progress-bar-text` angezeigt, falls die Position des Werts festgelegt ist. Die Angabe in der Layout-Datei ist nicht erforderlich.
- Alle Stäbe verwenden die gleiche neutrale Spurfüllung mit abgerundeten Enden bei jeder Dicke.
- Verwenden Sie `data-meter="true"`, um eine begrenzte Menge (`role="meter"`) anzuzeigen, wie z.B. Speicherplatz oder Quote verwendet. Die Summe ist immer für einen Meter bekannt, so dass `data-indeterminate` keine Wirkung hat, wenn `data-meter="true"`.
- Der Namen der Leiste wird durch `data-label` festgelegt; `data-value-text` ersetzt die Zahl im Bildschirmdialog, beispielsweise „3 Dateien von 5“.

## Varianten

### Status

Der Status bestimmt die Füllfarbe. Ohne Attribut wird die Primärfarbe verwendet. `data-tone` akzeptiert `neutral` (Grau, wie bei Statuspunkt und Badge), `info`, `success`, `warning` und `error`. Das Skript setzt anhand des Attributs die Klasse `sf-progress-bar--<Status>` und entfernt die übrigen Statusklassen. Setzen Sie den Status deshalb über das Attribut.

:::example {id="components/progress-bar/status" label="Zustände der Fortschrittsanzeige"}
:::

### Größe

`sf-progress-bar--size-1/3`, `sf-progress-bar--size-1/2`, `sf-progress-bar--size-1` • [Klassenreferenz](#css-klassen)

Fünf Größenschritte, `sf-progress-bar--size-1/3`, `sf-progress-bar--size-1/2`, `sf-progress-bar--size-1`, `sf-progress-bar--size-2` und `sf-progress-bar--size-3`, ändern die Spurstärke und die Schriftgröße der Nummer. Ohne eine Größenklasse gilt der Schritt `1`.

:::example {id="components/progress-bar/sizes" label="Größen des Fortschrittsbalkens"}
:::

### Position des Wertes

Verwenden Sie `data-position`, um den Text zu platzieren. Bei `top` erscheinen Name und Nummer an den gegenüberliegenden Enden einer Zeile über der Leiste. Bei `inline-end` erscheint die Zahl nach der Spur. Bei `none` erscheint nur die Leiste. Text sitzt immer außerhalb der Spur. Zeigen Sie die Zahl an, wenn der genaue Wert zählt.

:::example {id="components/progress-bar/position" label="Position des Wertes"}
:::

## Zustände

### Unbekannter Gesamtumfang

`sf-progress-bar--indeterminate` • [Klassenreferenz](#css-klassen)

Während der gesamte Arbeitsaufwand unbekannt ist, wird `data-indeterminate="true"` gesetzt. Das Skript wendet `sf-progress-bar--indeterminate` an, ein Füllsegment bewegt sich entlang der Strecke und die Zahl bleibt verborgen. Sobald die Summe bekannt ist, entfernen Sie das Attribut und setzen Sie `data-value`. Dieselbe Leiste füllt nun diesen Wert. Mit aktivierter reduzierter Bewegung bleibt das Segment ruhig.

:::example {id="components/progress-bar/indeterminate" label="Unbekannter Gesamtumfang"}
:::

### Pause

`sf-progress-bar--paused` • [Klassenreferenz](#css-klassen)

Setzen Sie `data-paused="true"`, wenn die Arbeit beendet ist. Das Skript wendet `sf-progress-bar--paused` an und friert das bewegte Segment auf einer unbestimmten Leiste ein. Eine unterbrochene Leiste verwendet die Warnfarbe, es sei denn, es gilt ein schwererer Status (`error` behält seine Fehlerfarbe). Ein Bildschirmleser kündigt an, 35%, pausiert, ohne einen benutzerdefinierten `data-value-text`.

:::example {id="components/progress-bar/paused" label="Vorgang pausiert"}
:::

## Barrierefreiheit

- Das Skript setzt `role="progressbar"`, `aria-valuemin="0"`, `aria-valuemax="100"` und `aria-valuenow` am Element und aktualisiert diese Angaben zusammen mit dem Wert.
- Geben Sie einen Namen mit `data-label` (z.B. "Uploading report") oder Link zu einem sichtbaren Label mit `aria-labelledby` an. Ohne einen Namen geben Bildschirmleser nur eine Zahl bekannt, was es schwierig macht, mehrere Balken zu unterscheiden.
- Wenn der Prozentsatz allein unklar ist, wird `data-value-text` gesetzt. Das Skript verwendet es für `aria-valuetext`.
- Geben Sie eine Region, die auf die Operation `aria-busy="true"` wartet, bis die Operation abgeschlossen ist.

## JavaScript

Auf der Seite laden Sie das Skript findet `.sf-progress-bar` Blöcke und Rendert sie von ihren Attributen. Um eine gerenderte Bar zu aktualisieren, rufen Sie `SF.ProgressBar.setState(element, state)`. Die Felder `value`, `status`, `textPosition`, `size`, `label`, `valueText`, `indeterminate`, `paused` und `meter` entsprechen den Attributen. `SF.ProgressBar.getState(element)` gibt die aktuellen Feldwerte zurück. Beide Funktionen akzeptieren den Block oder einen seiner Nachkommen.

:::example {id="components/progress-bar/update" label="Wert per Skript ändern"}
:::

```js
const bar = document.querySelector('#upload-progress');
SF.ProgressBar.setState(bar, {value: 100, status: 'success'});
```

Die Komponente registriert eine `ProgressBar` Klasse, die eine Bar aus Parametern baut. `SF.Loader` ist verfügbar, sobald das `sf-loader-init` Ereignis auf `window` feuert. `SF.Loader.ready('ProgressBar', callback)` gibt die Klasse an den einmal registrierten Callback weiter.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('ProgressBar', (ProgressBar) => {
  const bar = new ProgressBar({
    param: {value: 40, size: '1', textPosition: 'inline-end', label: 'Laden des Berichts'},
  });
  document.querySelector('#report').append(bar.render());
}));
```

Parameter: `value`, `size` (`1/3`, `1/2`, `1`, `2`, `3`), `textPosition`, `status`, `label`, `valueText`, `indeterminate`, `paused`, `meter`. Das Komponentenevent wird nicht ausgelöst.

## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-progress-bar` |
| Bestandteile | `sf-progress-bar-head`, `sf-progress-bar-label`, `sf-progress-bar-main`, `sf-progress-bar-progress`, `sf-progress-bar-text` |
| Modifikatoren | `sf-progress-bar--error`, `sf-progress-bar--indeterminate`, `sf-progress-bar--info`, `sf-progress-bar--inline`, `sf-progress-bar--neutral`, `sf-progress-bar--paused`, `sf-progress-bar--success`, `sf-progress-bar--warning` |
| Größen | `sf-progress-bar--size-1`, `sf-progress-bar--size-1/2`, `sf-progress-bar--size-1/3`, `sf-progress-bar--size-2`, `sf-progress-bar--size-3` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

### Anpassung

Diese CSS-Variablen bilden die öffentliche Schnittstelle zur Anpassung. Wie bei Attributen werden Umbenennungen und Entfernungen vorab im Änderungsprotokoll angekündigt. Das Framework setzt sie nicht selbst. Definieren Sie sie deshalb direkt an der Komponente (`.sf-progress-bar`) oder an einem übergeordneten Element. Sie gestalten den Grundzustand. Hover, Fokus, gedrückte und deaktivierte Zustände sowie Fehler bleiben sichtbar.

| Variable | Bedeutung | Standardwert |
|:---|:---|:---|
| `--sf-progress-bar-fill-color` | Füllen Sie Farbe. Wenn die Füllung nicht eingestellt ist, verwendet die Füllung die primäre Theme-Farbe oder die Farbe des aktuellen Status. | `var(--sf-primary)` (abhängig von Status) |
| `--sf-progress-bar-track-color` | Verfolgen Sie unter der Füllung. | `var(--sf-surface-container)` |
| `--sf-progress-bar-height` | Pfaddicke | `var(--sf-a8)` (abhängig von Größe) |
| `--sf-progress-bar-radius` | Ecken der Strecke und füllen. | `var(--sf-radius-circle)` |
| `--sf-progress-bar-color` | Sichtbarer Prozentsatz | `var(--sf-on-surface-variant)` |
| `--sf-progress-bar-gap` | Abstand zwischen der Strecke und dem Prozentsatz. | `var(--sf-space-1/3)` (abhängig von Größe) |
| `--sf-progress-bar-track-size` | Intrinsische Gleisbreite im Inline-Layout (64 bei unset). Die Zahl sitzt neben der Spur. | `var(--sf-d6)` (Variablen nach Inline-Layout) |

```css
.sf-progress-bar {
  --sf-progress-bar-radius: 0;
}
```

### Interner Aufbau

Die übrigen Variablen dienen dem internen Aufbau. Modifikatoren setzen sie und die Bestandteile der Komponente lesen sie aus. Namen und Aufbau können sich mit jeder Version ändern. Definieren Sie diese Variablen daher nicht im Projekt. Der Standardwert stammt aus der Grundregel für `.sf-progress-bar`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-progress-bar--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-progress-bar.sf-progress-bar--size-1`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-progress-bar--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-progress-bar--size-1`: `var(--sf-progress-bar-gap, var(--sf-space-1/3))` | `gap` |
| `--sf-progress-bar--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-progress-bar.sf-progress-bar--size-1`: `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-progress-bar--track-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-progress-bar.sf-progress-bar--inline`: `var(--sf-d6)` | `width` |
| `--sf-progress-bar-main--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-progress-bar .sf-progress-bar-main`: `var(--sf-progress-bar-track-color, var(--sf-surface-container))` | `background-color` |
| `--sf-progress-bar-main--border-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-progress-bar .sf-progress-bar-main`: `var(--sf-progress-bar-radius, var(--sf-radius-circle))` | `border-radius` |
| `--sf-progress-bar-main--height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-progress-bar--size-1 .sf-progress-bar-main`: `var(--sf-a8)` | `height` |
| `--sf-progress-bar-progress--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-progress-bar .sf-progress-bar-progress`: `var(--sf-progress-bar-fill-color, var(--sf-primary))` | `background-color` |
| `--sf-progress-bar-progress--border-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-progress-bar .sf-progress-bar-progress`: `var(--sf-progress-bar-radius, var(--sf-radius-circle))` | `border-radius` |

## Siehe auch

- [Fortschrittsskala](/de/components/feedback/progress-scale/)
- [Spinner](/de/components/feedback/spinner/)
- [Fortschrittsbalken intelligente Komponente](/de/smart/feedback/progress-bar/)
