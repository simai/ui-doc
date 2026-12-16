---
title: "Skelettansicht"
description: "Reservieren Sie während des Ladens Platz in der Form des späteren Inhalts."
profile: reference
---

# Skelettansicht

:badge[sf-skeleton]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

Ein Ladeplatzhalter reserviert Platz in der Form des erwarteten Inhalts, etwa für Textzeilen, einen Avatar oder ein Bild. So verschiebt sich die Oberfläche beim Ersetzen nicht. Bei kurzen Vorgängen ohne bekannte Geometrie eignet sich ein [Ladeindikator](/de/components/feedback/spinner/). Wenn keine Daten vorliegen, verwenden Sie einen [Platzhalter für leere Zustände](/de/components/feedback/placeholder/).

## Beispiel

:::example {id="components/skeleton/basic" label="Profil wird geladen"}
:::

## HTML-Struktur

Der Container `sf-skeleton` enthält Platzhalterelemente der Klasse `sf-skeleton-text`.

- `sf-skeleton` stapelt Formen vertikal ohne Lücken und trägt die Animationsklasse. Ohne Animationsklasse bleiben die Formen still.
- `sf-skeleton-text` zeichnet eine Form. Setzen Sie seine Höhe mit `sf-skeleton-text--size-*` und seine Breite mit Breite Dienstprogramme (`w-full`, `w-1/2`) oder Framework Abmessungen.
- Die Form wird über Klassen an der Figur selbst bestimmt: `sf-skeleton-circle`, `sf-skeleton-square`, `sf-skeleton-rounded`, `sf-skeleton-icon`.
- Verstecken Sie den Container mit `aria-hidden="true"` vor Bildschirmlesern und markieren Sie die Region, die auf Inhalte mit `aria-busy="true"` wartet.

## Varianten

### Form

Ohne Formklasse stellt der Platzhalter eine Textzeile mit dem Eckenradius von Schaltflächen und Feldern (`--sf-radius--ui`) dar. `sf-skeleton-circle` ergibt einen Kreis für Avatare oder Symbole, `sf-skeleton-square` ein Quadrat mit Bedienelementradius für Schaltflächen oder Miniaturen. `sf-skeleton-rounded` ergibt einen Block mit Kartenradius (`--sf-radius--surface`) für Karten oder Bilder. Ohne Breiten- und Höhenangabe ist die Form quadratisch. In Größe `1` ist sie so hoch wie eine Schaltfläche. `sf-skeleton-icon` setzt die Breite gleich der Höhe. Das eignet sich für ein quadratisches Symbol oder zusammen mit `sf-skeleton-circle` für einen Avatar.

:::example {id="components/skeleton/overview" label="Formen der Ladeplatzhalter"}
:::

### Größe

`sf-skeleton-text--size-1/7`, `sf-skeleton-text--size-7` • [Klassenreferenz](#css-klassen)

Die Klassen `sf-skeleton-text--size-1/7` bis `sf-skeleton-text--size-7` bestimmen die Höhe anhand der Schriftgrößenskala. Für eine Textzeile wählen Sie die Stufe des späteren Texts. Der Streifen ist so hoch wie ein Großbuchstabe: 0,727 der Schriftgröße, auf eine gerade Pixelzahl gerundet. Bei Schriftgrößen von 12, 14, 16, 20 und 24 px ergibt das 8, 10, 12, 14 und 18 px. Jeder Streifen steht vertikal zentriert in einer Zeilenbox der entsprechenden Höhe. Mehrere Streifen reservieren so exakt den Raum des späteren Textblocks. Kreise, Quadrate, Symbole und Figuren mit festgelegter Höhe belegen jeweils ihre tatsächliche Höhe. `--sf-skeleton-text--height` bestimmt die Schriftgröße, von der Streifen, Symbole und Figuren ohne eigene Größe abgeleitet werden. `--sf-skeleton-text--line` bestimmt unabhängig davon die Zeilenhöhe. Die Stufen `1/7`, `1/6` und `1/5` sind dünner als jede Schriftstufe und eignen sich für Trennstriche oder Linien unter Überschriften.

:::example {id="components/skeleton/sizes" label="Größen der Abbildung"}
:::

### Animation

`sf-skeleton--animation-pulse`, `sf-skeleton--animation-wave`, `sf-skeleton--animation-none` • [Klassenreferenz](#css-klassen)

Die Behälterklasse steuert Bewegung für jede Form. `sf-skeleton--animation-pulse` variiert sanft die Deckkraft, `sf-skeleton--animation-wave` fegt ein Highlight über jede Form und `sf-skeleton--animation-none` hält sie still. Das System reduzierte Bewegungspräferenz deaktiviert sowohl Puls- als auch Wellenanimationen.

:::example {id="components/skeleton/motion" label="Animation des Ladeplatzhalters"}
:::

## Barrierefreiheit

- Verbergen Sie Formen von Bildschirmlesern mit `aria-hidden="true"` und halten Sie sie aus der Fokus-Ordnung heraus.
- Stellen Sie `aria-busy="true"` auf die Region, während der Inhalt geladen wird, dann `aria-busy="false"` nach dem Austausch. Wenn das Laden spürbar lange dauert, geben Sie es mit `sr-only` Text oder einer `role="status"` Region bekannt.
- Nach dem Versagen, ersetzen Sie das Skelett durch eine klare Botschaft und eine Aktion, um sich zu erholen.
- Im erzwungenen Farbmodus verwenden Shapes die Systemtextfarbe und das Highlight ist deaktiviert.

## JavaScript

Die Komponente registriert eine `Skeleton` Klasse, die den Container baut und aus Parametern formt. `SF.Loader` ist verfügbar, wenn `sf-loader-init` auf `window` feuert. `SF.Loader.ready('Skeleton', callback)` gibt die Klasse an den Callback weiter, sobald er registriert ist.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Skeleton', (Skeleton) => {
  const skeleton = new Skeleton({param: {count: 3, size: '1', width: '100%, 80%, 60%', animation: 'wave'}});
  document.querySelector('#comments').append(skeleton.render());
}));
```

Zu den Parametern gehören `count` (1–20 Formen), `size` (Höhenschritt), `width` und `height` (kommatrennte Werte, eine pro Form, als Prozentsatz oder Framework Dimensionen wie `d2`), `animation` (Standard `pulse`, oder `wave` oder `none`) und `variant` (`text`, `circle`, `square` oder `rounded`). Stellen Sie `type: 'icon'` für eine quadratische Form. Der Container erhält `aria-hidden="true"` automatisch. Die Komponente versendet keine Ereignisse.

## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-skeleton` |
| Bestandteile | `sf-skeleton-circle`, `sf-skeleton-icon`, `sf-skeleton-rounded`, `sf-skeleton-square`, `sf-skeleton-text`, `sf-skeleton-text--size-1`, `sf-skeleton-text--size-1/2`, `sf-skeleton-text--size-1/3`, `sf-skeleton-text--size-1/4`, `sf-skeleton-text--size-1/5`, `sf-skeleton-text--size-1/6`, `sf-skeleton-text--size-1/7`, `sf-skeleton-text--size-2`, `sf-skeleton-text--size-3`, `sf-skeleton-text--size-4`, `sf-skeleton-text--size-5`, `sf-skeleton-text--size-6`, `sf-skeleton-text--size-7` |
| Modifikatoren | `sf-skeleton--animation-none`, `sf-skeleton--animation-pulse`, `sf-skeleton--animation-wave` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

### Anpassung

Diese CSS-Variablen bilden die öffentliche Schnittstelle zur Anpassung. Wie bei Attributen werden Umbenennungen und Entfernungen vorab im Änderungsprotokoll angekündigt. Das Framework setzt sie nicht selbst. Definieren Sie sie deshalb direkt an der Komponente (`.sf-skeleton`) oder an einem übergeordneten Element. Sie gestalten den Grundzustand. Hover, Fokus, gedrückte und deaktivierte Zustände sowie Fehler bleiben sichtbar.

| Variable | Bedeutung | Standardwert |
|:---|:---|:---|
| `--sf-skeleton-background-color` | Platzhalter Bars und Formen. | `var(--sf-skeleton-base)` |
| `--sf-skeleton-highlight-color` | Highlight, das entlang einer Bar in der Wellenanimation fegt. | `var(--sf-surface-container-active)` (Variablen durch Animation) |
| `--sf-skeleton-radius` | Bar Ecken. Kreise bleiben rund. | `var(--sf-radius--ui)` |
| `--sf-skeleton-gap` | Gap zwischen wiederholten Balken. Textlinien stapeln ohne diese Lücke. | `0` |
| `--sf-skeleton-animation-duration` | Dauer eines Pulses oder einer Welle. | `calc(var(--sf-duration-slow) * 3)` (Variablen durch Animation) |

```css
.sf-skeleton {
  --sf-skeleton-radius: 0;
}
```

### Interner Aufbau

Die übrigen Variablen dienen dem internen Aufbau. Modifikatoren setzen sie und die Bestandteile der Komponente lesen sie aus. Namen und Aufbau können sich mit jeder Version ändern. Definieren Sie diese Variablen daher nicht im Projekt. Der Standardwert stammt aus der Grundregel für `.sf-skeleton`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-skeleton-duration` | `calc(var(--sf-duration-slow) * 3)` | `animation` |
| `--sf-skeleton-highlight` | `var(--sf-surface-container-active)` | `background-image` |
| `--sf-skeleton-text--bar` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-skeleton-text`: `calc(var(--sf-skeleton-text--height) * 0.727)` | `height`, `block-size`, `margin-top`, `margin-bottom`, `margin-block` |
| `--sf-skeleton-text--box` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-skeleton-text--size-1`: `var(--sf-ui-1--control-height)` | `width`, `inline-size`, `height`, `block-size` |
| `--sf-skeleton-text--height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-skeleton-text--size-1`: `var(--sf-text-size-1)` | `--sf-skeleton-text--bar`, `height`, `block-size`, `margin-top`, `margin-bottom`, `margin-block`, `width`, `inline-size` |
| `--sf-skeleton-text--icon` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-skeleton-text--size-1`: `var(--sf-text-height-1)` | `width`, `inline-size`, `height`, `block-size` |
| `--sf-skeleton-text--line` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-skeleton-text--size-1`: `var(--sf-text-height-1)` | `margin-top`, `margin-bottom`, `margin-block` |

## Siehe auch

- [Spinner](/de/components/feedback/spinner/)
- [Platzhalter](/de/components/feedback/placeholder/)
- [Smart-Komponente von Skeleton](/de/smart/feedback/skeleton/)
