---
title: "Flagge"
description: "Zeigen Sie Länderflaggen als Bild, damit sie auf allen Systemen gleich aussehen."
profile: reference
---

# Flagge

:badge[sf-flag]{variant=outline scheme=on-surface size=1/2} :badge[1.3.0]{variant=outline scheme=on-surface size=1/2}

Die Flagge kennzeichnet ein Land, etwa im Telefonnummernfeld, in einer Länderliste oder neben einer Adresse oder einem Preis. Flaggen-Emojis stammen aus der Systemschrift und sehen je nach Betriebssystem anders aus. Unter Windows können stattdessen zwei Buchstaben erscheinen. Die Bilddateien des Frameworks sehen auf allen Systemen gleich aus.

## Beispiel

:::example {id="components/flag/overview" label="Länderflaggen"}
:::

## HTML-Struktur

Für die Flagge genügt ein leeres `<span class="sf-flag sf-flag--rect" data-country="ru">`.

- Setzen Sie `data-country` auf einen Zwei-Buchstaben-Ländercode ISO 3166-1 alpha-2. Das Skript fügt das `<img>` Bild ein.
- Verwenden Sie `sf-flag--rect` oder `sf-flag--circle`, um das Asset- und Seitenverhältnis auszuwählen. Die Standardeinstellung ist rechteckig.
- Verwenden Sie `data-alt`, um dem Bild eine Textalternative zu geben. Ohne sie ist die Flagge dekorativ (siehe Barrierefreiheit).
- Verwenden Sie `data-lazy="false"`, um die Datei sofort zu laden. Standardmäßig laden Sie Flags, während sie sich dem Ansichtsfenster nähern, so dass eine lange Länderliste nur Bilder in der Nähe anfordert.
- Mit `data-flag-base` am Element oder an einem Vorfahren wählen Sie einen eigenen Satz von Flaggen. Er muss dieselbe Struktur wie der Framework-Satz besitzen: `<Basis>/rect/<Code>.svg`, `<Basis>/circle/<Code>.svg` und `<Basis>/index.json` mit den Codes für jede Form. Ohne Attribut stammt der Pfad aus der Framework-Laufzeitumgebung.

## Varianten

### Form

`sf-flag--rect`, `sf-flag--circle` • [Bezug](#css-klassen)

`sf-flag--rect` zeigt eine rechteckige Flagge mit 28 × 20 px. Dies ist die Standardform für Felder, Listen und Tabellen. `sf-flag--circle` ergibt eine runde Darstellung mit 24 × 24 px, etwa neben Avataren. Runde Flaggen haben eigene Grafiken. Dadurch bleiben bei Nepal die Form der Flagge und bei Singapur Halbmond und Sterne erkennbar. Die Klasse wählt die Grafik aus, ein `border-radius` genügt dafür nicht. Fehlt für den Ländercode die gewünschte Variante, verwendet das Skript die andere Form und passt die Klasse an.

Jede Form unterstützt 247 Codes. Für 37 Codes stammt das Kunstwerk von [flag-icons](https://github.com/lipis/flag-icons) unter der MIT-Lizenz, angepasst an diese Set-Palette. Ihre kreisförmigen Versionen werden aus den Rechtecken geschnitten. Siehe die Komponente .`flags/index.json` für Attribution.

:::example {id="components/flag/shapes" label="Rechteckige und runde Flagge"}
:::

### Größe

Mit der öffentlichen Variable `--sf-flag-size` stellen Sie die Höhe ein. Die Breite ergibt sich aus dem Seitenverhältnis. Die rechteckige Flagge ist standardmäßig so hoch wie eine Textzeile der Stufe 1/2 (20 px, mobil und bei kompakter Darstellung 16 px). Die runde Flagge entspricht Stufe 1 (24 bzw. 20 px). Für eigene Größen wählen Sie eine Stufe der Skala, etwa `var(--sf-text-height-1)`, und setzen die Variable direkt am Element oder in Ihrem Stylesheet. Der frühere Name `--sf-flag--size` wird weiterhin unterstützt.

:::example {id="components/flag/sizes" label="Flaggengrößen"}
:::

## Zustände

### Ohne Bild

Solange die Datei nicht hochgeladen oder der Code nicht festgelegt ist, behält der Element die Größe und zeigt eine neutrale Hintergrundfarbe: die Zeile springt nicht, wenn das Bild eintritt.

:::example {id="components/flag/state-empty" label="Flagge ohne Bild"}
:::

## Barrierefreiheit

- Ohne `data-alt` erhält das Bild `aria-hidden="true"` und einen leeren `alt`: ein Bildschirmleser überspringt es. So ist es korrekt, wenn der Name eines Landes oder ein Code daneben steht.
- Stellen Sie `data-alt` nur dann auf den Ländernamen, wenn das Bild Informationen von sich aus übermittelt, zum Beispiel neben einem Telefonanrufcode.
- Flaggen identifizieren Länder. Eine Sprache kann in mehreren Ländern verwendet werden und ein Land kann mehrere Sprachen haben. Zeigen Sie den Ländernamen neben einer Flagge. In einem Sprachauswahl, zeigen Sie jede Sprache . Name in dieser Sprache und gelten `lang` auf seinem Etikett.
- Abgerundete Ecken und der dünne Rand folgen dem Thema. Der `--sf-outline-variant` Rand hält weiße Flaggen auf der Seite sichtbar.

:::example {id="components/flag/accessibility" label="Flaggen mit Beschriftungen"}
:::

## JavaScript

Das Skript initialisiert Flags auf der Seite laden und wenn neue Flags eingefügt werden. Das `SF.Flag` Objekt wird mit dem Komponenten-Skript verfügbar, das der Loader lädt, wenn er `.sf-flag` auf der Seite findet. Die Komponente sendet keine Ereignisse aus.

- `SF.Flag.render(element)` zeichnet das Flag neu. Rufen Sie `render` nach dem Ändern von `data-country` oder der Form auf, da das Skript diese Änderungen nicht beobachtet.
- `SF.Flag.mount(element)` und `SF.Flag.mountAll(root)` initialisieren eine Flagge oder alle Flaggen innerhalb von `root`, unter Beachtung fauler Belastung.

`SF.flag` bezieht sich auf dasselbe Objekt.

```js
const flag = document.querySelector('#phone-country');
flag.dataset.country = 'de';
SF.Flag.render(flag);
```

## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-flag` |
| Modifikatoren | `sf-flag--circle`, `sf-flag--rect` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

### Anpassung

Diese CSS-Variablen bilden die öffentliche Schnittstelle zur Anpassung. Wie bei Attributen werden Umbenennungen und Entfernungen vorab im Änderungsprotokoll angekündigt. Das Framework setzt sie nicht selbst. Definieren Sie sie deshalb direkt an der Komponente (`.sf-flag`) oder an einem übergeordneten Element. Sie gestalten den Grundzustand. Hover, Fokus, gedrückte und deaktivierte Zustände sowie Fehler bleiben sichtbar.

| Variable | Bedeutung | Standardwert |
|:---|:---|:---|
| `--sf-flag-size` | Höhe der Flagge auf der Größenskala, zum Beispiel `var(--sf-icon-size-3)`. Die Breite ergibt sich aus dem Seitenverhältnis. Standardmäßig entspricht die Höhe der Bilddatei: 20 px beim Rechteck (28 × 20 px) und 24 px beim Kreis. | `var(--sf-icon-size-2)` |
| `--sf-flag-radius` | Rechteck-Eckradius. Ein Kreis bleibt rund, wenn die Variable ausgeschaltet ist. | `var(--sf-radius--ui)` |
| `--sf-flag-outline-color` | Dünner Rand, der eine weiße Flagge von einer weißen Seite trennt. | `var(--sf-outline-variant)` |
| `--sf-flag-outline-width` | Breite des innerhalb der Bildkante gezeichneten Rands. | `var(--sf-px)` |
| `--sf-flag-placeholder-color` | Platzhalter füllen, während das Flaggenbild geladen wird. | `var(--sf-surface-container)` |

```css
.sf-flag {
  --sf-flag-radius: 0;
}
```

### Interner Aufbau

Die übrigen Variablen dienen dem internen Aufbau. Modifikatoren setzen sie und die Bestandteile der Komponente lesen sie aus. Namen und Aufbau können sich mit jeder Version ändern. Definieren Sie diese Variablen daher nicht im Projekt. Der Standardwert stammt aus der Grundregel für `.sf-flag`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-flag--default-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-flag--circle`: `var(--sf-text-height-1)` | `--sf-flag--height` |
| `--sf-flag--height` | `var(--sf-flag-size, var(--sf-flag--size, var(--sf-flag--default-size, var(--sf-text-height-1/2))))` | `vertical-align`, `height`, `block-size`, `width`, `inline-size` |
| `--sf-flag--outline-color` | `var(--sf-flag-outline-color, var(--sf-outline-variant))` | `outline` |
| `--sf-flag--outline-width` | `var(--sf-flag-outline-width, var(--sf-px))` | `outline`, `outline-offset` |
| `--sf-flag--radius` | `var(--sf-flag-radius, var(--sf-radius--ui))` | `border-radius` |

## Siehe auch

- [Ländercode](/de/components/forms/country-code/)
