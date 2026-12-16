---
title: "Avatare"
description: "Stellen Sie eine Person, eine Organisation oder ein Objekt mit Foto, Initialen oder Symbol dar."
profile: reference
---

# Avatare

:badge[sf-avatar]{variant=outline scheme=on-surface size=1/2} :badge[1.12.2]{variant=outline scheme=on-surface size=1/2}

Ein Avatar kennzeichnet eine Person, eine Organisation oder ein Systemobjekt durch Foto, Initialen oder Symbol. Er dient der Wiedererkennung. Für eine interaktive Aktion betten Sie ihn in einen Link oder eine Schaltfläche ein.

## Beispiel

:::example {id="components/avatars/overview" label="Avatare neben Namen"}
:::

## HTML-Struktur

Das Element erhält die Blockklasse `sf-avatar`, eine Klasse für den Inhaltstyp und eine Größenklasse wie `sf-avatar--size-1`.

- Inhalt – eines von drei: Foto `<img class="sf-avatar-image">`, Anfangsbuchstaben mit dem Modifikator `sf-avatar--text` oder Symbol `sf-icon` mit dem Modifikator `sf-avatar--placeholder`.
- Der Komponenten definiert Größe, Form und Farbe, aber nicht die Ausrichtung: Die Ausrichtung des Inhalts wird von den Hilfsfunktionen `flex items-cross-center content-main-center` festgelegt.
- Verstecken Sie den Avatar neben dem sichtbaren Namen gegenüber Hilfstechnologien (`aria-hidden="true"` auf dem Avatar, `alt=""` bei dem Foto).
- Machen Sie eine Link oder eine Schaltfläche ausschließlich aus einem Avatar für echte Übergänge oder Aktionen, z. B. das Öffnen des Profils: `<a class="sf-avatar">` oder `<button class="sf-avatar">`.

## Varianten

### Inhalt

`sf-avatar--text`, `sf-avatar--placeholder` • [Bezug](#css-klassen)

Ein Foto macht eine Person am einfachsten zu erkennen. Verwenden Sie Initialen (`sf-avatar--text`), wenn Sie den Namen kennen, aber kein Foto haben. Verwenden Sie ein Symbol (`sf-avatar--placeholder`) für einen Gast oder unbekanntes Objekt. Initialen und Symbole verwenden eine neutrale Füllung.

:::example {id="components/avatars/content" label="Foto, Initialen und Symbol"}
:::

### Größe

Die Skala `1/4`, `1/3`, `1/2`, `1`, `2` und `3` richtet Avatare auf die gleichen Größen aus. Wählen Sie eine Größe basierend auf der Dichte: `1/2` oder `1` für eine Liste oder Tabelle und `2` oder `3` für eine Profilkarte.

:::example {id="components/avatars/sizes" label="Avatargrößen"}
:::

### An die Zeilenhöhe anpassen

`sf-avatar--line-1/2`, `sf-avatar--line-1`, `sf-avatar--line-2` • [Bezug](#css-klassen)

Verwenden Sie `sf-avatar--line-1/2`, `sf-avatar--line-1` oder `sf-avatar--line-2` anstelle einer Größenklasse, um die Zeilenhöhe des Textes in der gleichen Größe zu erreichen. Dies funktioniert innerhalb eines Satzes, Kommentars oder Tabellenzelle.

:::example {id="components/avatars/line" label="Avatar in Zeilenhöhe"}
:::

### Form

`sf-avatar--square` • [Bezug](#css-klassen)

Verwenden Sie einen Kreis für eine Person. Verwenden Sie `sf-avatar--square`, um die Ecken mit dem Kontrollradius für Organisationen, Anwendungen und andere Objekte, wo ein kreisförmiges Profilfoto irreführend wäre, zu runden.

:::example {id="components/avatars/shapes" label="Runder und quadratischer Avatar"}
:::

### Status

`sf-online-indicator--online`, `sf-online-indicator--offline` • [Bezug](#css-klassen)

Der Indikator `sf-online-indicator` in der Ecke des Avatars zeigt die Verfügbarkeit: `sf-online-indicator--online` steht für online, `sf-online-indicator--offline` für offline. Das Badge `sf-avatar-badge sf-avatar-badge--company` kennzeichnet die zugehörige Organisation. Wählen Sie für Indikator und Badge dieselbe Größenstufe wie für den Avatar (`--size-1/4` bis `--size-3`). Mit `relative` am Avatar und `absolute bottom-0 inline-end-0` am Indikator positionieren Sie ihn in der Ecke. Da der Status allein durch Farbe erkennbar und der Avatar für assistive Technologien ausgeblendet ist, ergänzen Sie einen Text wie „Anna Berger ist online“.

:::example {id="components/avatars/status" label="Status"}
:::

### Zähler und Punkt

Platzieren Sie den Zähler für ungelesene Inhalte oder den Punkt für neue Inhalte direkt im Avatar. `<span class="sf-badge sf-badge--anchored" data-count="3"></span>` bzw. dasselbe Element mit `data-dot` muss ein direktes Kindelement von `sf-avatar` sein. Das Framework positioniert das Badge ohne zusätzliche Hilfsklassen. Sein Mittelpunkt liegt am oberen Ende der Inline-Achse, bei LTR rechts und bei RTL links. Beim runden Avatar liegt er in einem Winkel von 45° auf dem Kreis, beim eckigen Avatar mit `sf-avatar--square` auf dem entsprechenden Bogen der abgerundeten Ecke. Der Statusindikator bleibt unten, sodass beide sichtbar sind.

:::example {id="components/avatars/badge-sizes" label="Zähler und Punkt"}
:::

Die Größe des Abzeichens hängt von der Größe des Avatars ab.

| Größe des Avatar-Icons | Zähler | Punkt | Schlaufe |
|:---|:---|:---|:---|
| `sf-avatar--size-1/4`, `--size-1/3`, `--line-1/2`, `--line-1` | als Punkt dargestellt | 6px | 1px |
| `sf-avatar--size-1/2`, `--line-2` | als Punkt dargestellt | 8px | 2px |
| `sf-avatar--size-1` | 16 px hoch | 10px | 2px |
| `sf-avatar--size-2` | 20px | 12px | 2px |
| `sf-avatar--size-3` | 24px | 14px | 2px |

Die Werte gehen von einer Root-Schriftgröße von 16 px aus. Kleine Avatare (`1/4`, `1/3` und `1/2`) zeigen wegen des begrenzten Platzes einen Punkt statt Ziffern. Die genaue Zahl bleibt im zugänglichen Namen und im Tooltip erhalten. Eine Ziffer steht in einem Kreis, bei zwei oder drei wächst das Badge in der Breite. Übersteigt die Zahl den Grenzwert `data-cap` (Standard `99`), erscheint `99+`.

:::example {id="components/avatars/badge-kinds" label="Schwellenwert und Punkt"}
:::

Ziffern und Punkt bleiben für assistive Technologien ausgeblendet. Das Badge-Skript ergänzt `aria-label` des Avatars um einen Text wie „Anna Berger, 3 ungelesene Nachrichten“. Die russische Fassung unterscheidet insbesondere 1, 21 und 101 von 3, 5 und 120. Der Punkt meldet einen neuen Inhalt; auf Englisch lauten die Ausgaben „3 unread“ und „new“. Der zugängliche Name enthält stets die genaue Anzahl: Steht im Badge `99+`, kann der Name „Anna Berger, 120 ungelesene Nachrichten“ lauten. Bei `0` wird das Badge ausgeblendet und der ursprüngliche Name wiederhergestellt. Eigene Formulierungen legt `data-label` fest, siehe [Badge am Bezugselement](/de/components/feedback/badges/#badge-am-bezugselement).

Ein Ring in der umgebenden Oberflächenfarbe trennt das Abzeichen vom Avatar. Auf erhöhten Framework-Oberflächen, einschließlich Dropdowns, Kontextmenüs, Untermenüs, Admin-Menüs, Schubladen, Popovers, Modaldialogen und Toasts, passt der Ring automatisch zur Oberfläche in jedem Thema. Stellen Sie `--sf-badge-ring-color` für eine benutzerdefinierte Oberfläche ein.

### Beschriftung

Mit `sf-avatar-label-group` stehen der Name (`sf-avatar-label-group-title`) und eine zweite Zeile (`sf-avatar-label-group-text`) neben dem Avatar. Beide liegen in `sf-avatar-label-group-container`. Stimmen Sie `sf-avatar-label-group--size-*` auf die Avatargröße ab, damit Textgröße und Abstand dazu passen.

:::example {id="components/avatars/label" label="Avatar mit Beschriftung"}
:::

### Gruppe

`sf-avatar-group--size-xs` • [Bezug](#css-klassen)

Verwenden Sie `sf-avatar-group` für einen Stapel von Teilnehmern. Avatare überlappen sich innerhalb von `sf-avatar-group-avatars`. Stellen Sie die Überlappung mit `sf-avatar-group--size-xs`, `--size-sm` oder `--size-md` ein. Fügen Sie einen `sf-add-button` Wrapper um eine Umriss-Symbol-Schaltfläche hinzu, um die Gruppe mit einer Add-Aktion zu beenden.

:::example {id="components/avatars/group" label="Avatar-Gruppen"}
:::

### Karte

`sf-avatar-card--square`, `sf-avatar-card--portrait` • [Bezug](#css-klassen)

Verwenden Sie `sf-avatar-card`, um ein großes Foto mit einem Namen (`sf-avatar-card-title`) und einer Textzeile (`sf-avatar-card-row`) darunter zu zeigen. Verwenden Sie `sf-avatar-card--square` für ein 1:1 Bild und `sf-avatar-card--portrait` für 9:16. Utilities setzen die Kartenoberfläche und Polsterung.

:::example {id="components/avatars/cards" label="Karte"}
:::

### Farbe der Initialen

Nur für Initialen: `.sf-avatar--text.sf-hue-<Name>` verwendet einen der 16 Farbtöne der [statischen Palette](/de/guide/colour/palettes/#statische-palette). Die Rollen `--sf-hue-container` und `--sf-on-hue-container` liefern die gedämpfte Fläche und eine in beiden Farbschemata lesbare Schriftfarbe. Bilder und Platzhalter bleiben unverändert. `--sf-avatar-background-color` und `--sf-avatar-color` haben weiterhin Vorrang. Wie sich die Farbe auf dem Server aus dem Namen bestimmen lässt, zeigt der [Smart-Avatar](/de/smart/content/avatar/#farbe-der-initialen).

:::example {id="components/avatars/tones" label="Acht Farben für Initialen"}
:::

## Zustände

### Fokus

Der Avatar-Link `a.sf-avatar` und die Avatar-Taste `button.sf-avatar` zeigen eine dünne Akzentgrenze auf dem Schwebeband und einen Fokusring auf `:focus-visible`, wenn Benutzer Tab zu ihnen. Das Beispiel verwendet `focus-visible`, die der CSS wie `:focus-visible` behandelt.

:::example {id="components/avatars/state-focus" label="Avatar-Link mit Tastaturfokus"}
:::

## Barrierefreiheit

- Geben Sie ein aussagekräftiges Foto beschreibendes `alt`. Wenn der Name neben ihm erscheint, verwenden Sie `alt=""`.
- Verstecken Sie Anfangsbuchstaben, Abzeichen, Indikatoren und Befehle gegenüber Hilfstechnologien, sobald deren Bedeutung durch den angrenzenden Text bereits klar ist.
- Förderstatus sowohl im Text als auch durch die Anzeigefarbe. Schreiben Sie z.B. neben dem Avatar auch . Oder fügen Sie es in den zugänglichen Namen des Links ein.
- Geben Sie einem Avatar-Link einen zugänglichen Namen mit `aria-label` oder sichtbaren Text, wie z.B.       .Profil: Anna Bell. . .
- Gruppe — `role="group"` mit Namen und Anzahl: „Mitglieder: 3“; jeder Avatar innerhalb dieser Gruppe — `role="img"` mit dem Mitgliedsnamen in `aria-label`, wie der Smart-Component darstellt.
- Der Indikator, Abzeichen und Gruppenstapel verwenden logische Positionierung und Spiegel in rechts-nach-links Layouts.

## CSS-Klassen

**`sf-avatar`**

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-avatar` |
| Bestandteile | `sf-avatar-anchor`, `sf-avatar-badge`, `sf-avatar-badge--company`, `sf-avatar-badge--size-1`, `sf-avatar-badge--size-1/2`, `sf-avatar-badge--size-1/3`, `sf-avatar-badge--size-1/4`, `sf-avatar-badge--size-2`, `sf-avatar-badge--size-3`, `sf-avatar-badge--verified`, `sf-avatar-badge-glyph`, `sf-avatar-badge-plate`, `sf-avatar-card`, `sf-avatar-card--portrait`, `sf-avatar-card--square`, `sf-avatar-card-content`, `sf-avatar-card-image`, `sf-avatar-card-initials`, `sf-avatar-card-placeholder`, `sf-avatar-card-placeholder--text`, `sf-avatar-card-portrait`, `sf-avatar-card-row`, `sf-avatar-card-square`, `sf-avatar-card-title`, `sf-avatar-group`, `sf-avatar-group-avatars`, `sf-avatar-group-list`, `sf-avatar-group-list-item`, `sf-avatar-group-list-name`, `sf-avatar-group-more`, `sf-avatar-image`, `sf-avatar-label-group`, `sf-avatar-label-group--size-1`, `sf-avatar-label-group--size-1/2`, `sf-avatar-label-group--size-1/3`, `sf-avatar-label-group--size-1/4`, `sf-avatar-label-group--size-2`, `sf-avatar-label-group--size-3`, `sf-avatar-label-group-container`, `sf-avatar-label-group-text`, `sf-avatar-label-group-title`, `sf-avatar-text` |
| Modifikatoren | `sf-avatar--expressive`, `sf-avatar--line-1`, `sf-avatar--line-1/2`, `sf-avatar--line-2`, `sf-avatar--picture`, `sf-avatar--placeholder`, `sf-avatar--square`, `sf-avatar--text` |
| Größen | `sf-avatar--size-1`, `sf-avatar--size-1/2`, `sf-avatar--size-1/3`, `sf-avatar--size-1/4`, `sf-avatar--size-2`, `sf-avatar--size-3` |

**`sf-online-indicator`**

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-online-indicator` |
| Modifikatoren | `sf-online-indicator--away`, `sf-online-indicator--online` |
| Größen | `sf-online-indicator--size-1`, `sf-online-indicator--size-1/2`, `sf-online-indicator--size-1/3`, `sf-online-indicator--size-1/4`, `sf-online-indicator--size-2`, `sf-online-indicator--size-3` |

**`sf-add-button`**

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-add-button` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

### Anpassung

Diese CSS-Variablen bilden die öffentliche Schnittstelle zur Anpassung. Wie bei Attributen werden Umbenennungen und Entfernungen vorab im Änderungsprotokoll angekündigt. Das Framework setzt sie nicht selbst. Definieren Sie sie deshalb direkt an der Komponente (`.sf-avatar`) oder an einem übergeordneten Element. Sie gestalten den Grundzustand. Hover, Fokus, gedrückte und deaktivierte Zustände sowie Fehler bleiben sichtbar.

| Variable | Bedeutung | Standardwert |
|:---|:---|:---|
| `--sf-avatar-background-color` | Füllen Sie hinter Initialen oder einem Platzhalter. Ein Foto bedeckt es. | `var(--sf-surface-container)` (abhängig von Darstellung) |
| `--sf-avatar-color` | Farbe der Initialen und Platzhalter-Symbol. | `var(--sf-on-surface-variant)` |
| `--sf-avatar-border-color` | Ruhende Randfarbe. Hover hat seine eigene Farbe. | `transparent` |
| `--sf-avatar-border-width` | Rahmenbreite an allen Seiten. | `var(--sf-px)` |
| `--sf-avatar-radius` | Eckradius für runde und quadratische Varianten. | `var(--sf-radius-circle)` (abhängig von Darstellung) |

```css
.sf-avatar {
  --sf-avatar-radius: 0;
}
```

### Interner Aufbau

Die übrigen Variablen dienen dem internen Aufbau. Modifikatoren setzen sie und die Bestandteile der Komponente lesen sie aus. Namen und Aufbau können sich mit jeder Version ändern. Definieren Sie diese Variablen daher nicht im Projekt. Der Standardwert stammt aus der Grundregel für `.sf-avatar`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-avatar--background-color` | `var(--sf-avatar-background-color, transparent)` | `background-color` |
| `--sf-avatar--border-bottom-left-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-avatar--square`: `var(--sf-avatar-radius, var(--sf-avatar--square-radius))` | `border-end-start-radius` |
| `--sf-avatar--border-bottom-right-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-avatar--square`: `var(--sf-avatar-radius, var(--sf-avatar--square-radius))` | `border-end-end-radius` |
| `--sf-avatar--border-bottom-width` | `var(--sf-avatar-border-width, var(--sf-px))` | `border-bottom-width` |
| `--sf-avatar--border-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.disabled .sf-avatar`: `transparent` | `outline`, `border-color` |
| `--sf-avatar--border-inline-end-width` | `var(--sf-avatar-border-width, var(--sf-px))` | `border-inline-end-width` |
| `--sf-avatar--border-inline-start-width` | `var(--sf-avatar-border-width, var(--sf-px))` | `border-inline-start-width` |
| `--sf-avatar--border-style` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `:is(button, a).sf-avatar:not(:disabled):not(.disabled):hover`: `solid` | `border-style` |
| `--sf-avatar--border-top-left-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-avatar--square`: `var(--sf-avatar-radius, var(--sf-avatar--square-radius))` | `border-start-start-radius` |
| `--sf-avatar--border-top-right-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-avatar--square`: `var(--sf-avatar-radius, var(--sf-avatar--square-radius))` | `border-start-end-radius` |
| `--sf-avatar--border-top-width` | `var(--sf-avatar-border-width, var(--sf-px))` | `border-top-width` |
| `--sf-avatar--border-width` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `:is(button, a).sf-avatar:not(:disabled):not(.disabled):hover`: `var(--sf-px)` | `border-width` |
| `--sf-avatar--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-avatar--text:is(.sf-hue-red, .sf-hue-orange, .sf-hue-amber, .sf-hue-yellow, .sf-hue-lime, .sf-hue-green, .sf-hue-teal, .sf-hue-cyan, .sf-hue-sky, .sf-hue-blue, .sf-hue-indigo, .sf-hue-violet, .sf-hue-purple, .sf-hue-pink, .sf-hue-brown, .sf-hue-gray, .sf-hue-primary, .sf-hue-secondary, .sf-hue-tertiary)`: `var(--sf-avatar-color, var(--sf-on-hue-container))` | `color` |
| `--sf-avatar--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-avatar--size-1`: `var(--sf-text-size-1)` | `font-size` |
| `--sf-avatar--glyph-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-avatar .sf-icon`: `calc(var(--sf-b2)
      + clamp(var(--sf-a0), (var(--sf-avatar--width) - var(--sf-c2) + var(--sf-a1)) * 1000, var(--sf-a4))
      + clamp(var(--sf-a0), (var(--sf-avatar--width) - var(--sf-c6) + var(--sf-a1)) * 1000, var(--sf-a4))
      + clamp(var(--sf-a0), (var(--sf-avatar--width) - var(--sf-c8) + var(--sf-a1)) * 1000, var(--sf-a4))
      + clamp(var(--sf-a0), (var(--sf-avatar--width) - var(--sf-d1) + var(--sf-a1)) * 1000, var(--sf-a4))
      + clamp(var(--sf-a0), (var(--sf-avatar--width) - var(--sf-d3) + var(--sf-a1)) * 1000, var(--sf-a4)))` | `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width` |
| `--sf-avatar--height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-avatar--size-1`: `var(--sf-ui-1--control-height)` | `height` |
| `--sf-avatar--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-avatar--size-1`: `var(--sf-text-height-1)` | `line-height` |
| `--sf-avatar--square-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-avatar--square`: `var(--sf-radius--ui)` | `--sf-avatar--border-bottom-right-radius`, `--sf-avatar--border-bottom-left-radius`, `--sf-avatar--border-top-right-radius`, `--sf-avatar--border-top-left-radius` |
| `--sf-avatar--width` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-avatar--size-1`: `var(--sf-ui-1--control-height)` | `width`, `--sf-avatar--glyph-size`, `background-size` |
| `--sf-avatar-badge--border` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-px) solid` | `border`, `border-end-end-radius`, `border-end-start-radius`, `border-start-end-radius`, `border-start-start-radius`, `border-style`, `border-width`, `border-color` |
| `--sf-avatar-badge--border-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-surface-place)` | `border-color` |
| `--sf-avatar-badge--border-end-end-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-radius-circle)` | `border-end-end-radius` |
| `--sf-avatar-badge--border-end-start-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-radius-circle)` | `border-end-start-radius` |
| `--sf-avatar-badge--border-start-end-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-radius-circle)` | `border-start-end-radius` |
| `--sf-avatar-badge--border-start-start-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-radius-circle)` | `border-start-start-radius` |
| `--sf-avatar-badge--border-style` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `solid` | `border-style` |
| `--sf-avatar-badge--border-width` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-avatar .sf-avatar-badge.sf-avatar-badge--company`: `var(--sf-px)` | `border-width` |
| `--sf-avatar-badge--width` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-avatar-badge--size-1`: `var(--sf-micro--badge-1)` | `width`, `height` |
| `--sf-avatar-group--overlap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-avatar-group .sf-avatar-group-avatars > *`: `var(--sf-space-1/4)` | `margin-inline-start` |
| `--sf-avatar-group--ring` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-avatar-group .sf-avatar--size-1/4`: `var(--sf-micro--ring-1/4)` | `border`, `border-width` |
| `--sf-avatar-label-group--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-avatar-label-group`: `var(--sf-space-1/2)` | `gap` |
| `--sf-avatar-label-group-text--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-avatar-label-group--size-3 .sf-avatar-label-group-text`: `var(--sf-text-size-2)` | `font-size` |
| `--sf-avatar-label-group-text--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-avatar-label-group--size-3 .sf-avatar-label-group-text`: `var(--sf-text-height-2)` | `line-height` |
| `--sf-avatar-label-group-title--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-avatar-label-group--size-3 .sf-avatar-label-group-title`: `var(--sf-text-size-3)` | `font-size` |
| `--sf-avatar-label-group-title--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-avatar-label-group--size-3 .sf-avatar-label-group-title`: `var(--sf-text-height-3)` | `line-height` |
| `--sf-online-indicator--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-online-indicator--online`: `var(--sf-success)` | `background-image` |
| `--sf-online-indicator--height` | `var(--sf-micro--point-2)` | `height` |
| `--sf-online-indicator--ring-fill` | `color-mix(in srgb, var(--sf-surface-place-fill) 100%, var(--sf-surface-underlay) 0%)` | `outline` |
| `--sf-online-indicator--ring-width` | `var(--sf-micro--ring-2)` | `box-shadow`, `outline`, `--sf-dot-item--ring`, `border-width` |
| `--sf-online-indicator--width` | `var(--sf-micro--point-2)` | `width`, `--sf-dot-item--size` |

## Siehe auch

- [Smarte Komponente von Avatar](/de/smart/content/avatar/)
- [Smart-Komponente von Avataren](/de/smart/content/avatars/)
- [Tags](/de/components/content/tags/)
