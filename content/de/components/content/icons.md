---
title: "Symbole"
description: "Verwenden Sie Material Symbols mit den Größen, Schriftschnitten und Farben des Frameworks."
profile: reference
---

# Symbole

:badge[sf-icon]{variant=outline scheme=on-surface size=1/2} :badge[1.4.2]{variant=outline scheme=on-surface size=1/2}

Ein Symbol erleichtert das Erkennen einer Aktion oder eines Bereichs, etwa ein Papierkorb für „Löschen“ oder ein Zahnrad für „Einstellungen“. Verwenden Sie es neben einer Beschriftung oder allein in einer Schaltfläche, wenn es eindeutig verständlich ist. Für ein Symbol auf farbiger Fläche eignet sich das [hervorgehobene Symbol](/de/components/content/featured-icon/).

## Beispiel

:::example {id="components/icons/overview" label="Bedeutung des Symbols"}
:::

## HTML-Struktur

Das Beispiel verwendet `<i class="sf-icon" aria-hidden="true">favorite</i>`. Das Element trägt die Klasse `sf-icon` und enthält den Namen des Symbols.

- Verwenden Sie einen Namen aus dem Material-Symbole-Katalog, der in lateinischen Buchstaben mit `_` geschrieben ist, wie `arrow_upward` oder `check_circle`.
- Ohne eine Größenklasse verwendet das Symbol die Größe `3`. Innerhalb von Schaltflächen, Feldern und anderen Komponenten legt die Komponente die Symbolgröße fest.
- Das Symbol erbt seine Textfarbe (`currentColor`). Wenden Sie ein Farbprogramm auf das Symbol oder dessen Eltern an, um es zu ändern.
- Der Klasse `sf-icon-loaded` wird der Icon-Loader des Frameworks zugewiesen, sobald der Schrifttyp bereit ist; zuvor ist die Ikone nicht sichtbar und ersetzt den Symbol durch den Namen. Diesen Klasse schreiben Sie nicht manuell in der Struktur.

## Varianten

### Schriftfamilie

`sf-icon--rounded`, `sf-icon--sharp` • [Bezug](#css-klassen)

Die Standardfamilie ist umrissen. Verwenden Sie `sf-icon--rounded` für abgerundete, mit abgerundeten Strichenden oder `sf-icon--sharp` für Sharp, mit scharfen Ecken. Halten Sie die gleiche Familie über eine Schnittstelle.

:::example {id="components/icons/families" label="Symbolfamilien"}
:::

### Schriftschnitt

`sf-icon--weight-thin` • [Bezug](#css-klassen)

Verwenden Sie `sf-icon--weight-thin`, `-extra-light`, `-light`, `-regular` (Standard), `-medium`, `-semi-bold` oder `-bold`, um das Gewicht des Strichs zu bestimmen.

:::example {id="components/icons/weights" label="Symbolstile"}
:::

### Füllfarbe

`sf-icon--filled` • [Bezug](#css-klassen)

Verwenden Sie `sf-icon--filled` für ein gefülltes Symbol. Ein ausgefülltes Symbol kann neben einer nicht ausgewählten Umrissstruktur einen ausgewählten Zustand anzeigen, wie z.B. einen gespeicherten Favoriten.

:::example {id="components/icons/fill" label="Umrisssymbol und ausgefülltes Symbol"}
:::

### Größe

Ohne eine Größenklasse entspricht ein Symbol einer Größe 1 Knopf-Symbol: 24 px, oder 20 auf Telefonen. Klassen `sf-icon--size-1/4` bis `sf-icon--size-7` verwenden die Legacy-Symbol-Skala. Größen `1` bis `4` Match-Tastengrößen 1/3, 1/2, 1 und 2 (16, 20, 24 und 28 px auf dem Desktop). Andere Größen fallen einen Schritt auf Telefonen. Diese Nummerierung bleibt der Standard bis 2027-01-01.

:::example {id="components/icons/sizes" label="Symbolgrößen nach früherer Skala"}
:::

Die neuen Icongrößen folgen der Kontrollgrößenskala. `data-sf-icon-scale="ladder"` auf einer Region oder auf `<html>` einstellen. Die Klassen `sf-icon--size-1/3`, `1/2`, `1`, `2` und `3` geben 16, 20, 24, 28 und 36 px. Telefone und kompakte Regionen lassen jede Größe um einen Schritt (12, 16, 20, 24 und 28) fallen, wobei jeder Schritt deutlich ist. Die optische Größe folgt der Symbolgröße.

:::example {id="components/icons/ladder" label="Größen im Vergleich"}
:::

Ein Inline-Symbol sitzt in der Mitte der Linie, ohne ihre Höhe zu erhöhen. Die Lücke zwischen einem Icon und seinem Label ist 12 px (`gap-1/2`), oder 8 px auf Telefonen und in kompakten Regionen. Im Inneren laufenden Text, die Lücke zwischen einem Symbol und einem Wort ist 4 px.

### Farbe

Verwenden Sie Farbprogramme: `color-on-surface` für Primärtext, `color-on-surface-variant` für Sekundärtext, `color-primary` für einen Akzent und `color-success`, `color-warning` und `color-error` für Status.

:::example {id="components/icons/color" label="Symbolfarben"}
:::

### Drehung

`sf-icon--rotate-315` • [Bezug](#css-klassen)

`sf-icon--rotate-45` bis `sf-icon--rotate-315` drehen das Symbol um seine Mitte in 45° Schritten, so dass ein Pfeil in jede Richtung zeigen kann.

:::example {id="components/icons/rotation" label="Symbol drehen"}
:::

## Barrierefreiheit

- Ein Symbol neben Text mit `aria-hidden="true"` ausblenden.
- Bedeutende Ikone ohne Beschriftung erhält `role="img"` und kurze `aria-label`; Ikone innerhalb einer Schaltfläche bleibt unsichtbar, der Name erhält die Schaltfläche.
- Status mit angrenzendem Text oder einem zugänglichen Namen sowie Symbolfarbe kommunizieren.
- Auf den rechten nach linken Seiten spiegeln die Framework Richtungssymbole wie Pfeile, Chevrone, Senden und Undo. Überschreiben Sie dieses Verhalten mit `data-mirror="off"`, `"on"` oder `"auto"` auf dem Icon.
- In dunklen Themen verwenden Ikonen etwas dünnere Striche (GRAD-Achse −25), um Lichtstriche zu kompensieren, die schwerer erscheinen als ein dunkler Hintergrund.

## JavaScript

Der Loader ermittelt die Symbole auf der Seite und fordert beim Symboldienst eine Schrift an, die nur die benötigten Zeichen enthält. Jede Anforderung liefert eine Schrift mit allen bis dahin gefundenen Symbolen. Wird später mit nachgeladenen Daten ein weiteres Symbol eingeblendet, etwa für einen Baumknoten oder einen Menüeintrag vom Server, ist eine zweite Anforderung nötig. Deklarieren Sie solche Symbole vorab, damit sie bereits in der ersten Anforderung enthalten sind:

```html
<script>
  window.SF_BOOT_CONFIG = {
    icons: {preload: ['article', 'library_books', {icon: 'star', filled: true}]},
  };
</script>
```

Jeder Eintrag ist ein Symbolname oder ein `{icon, weight, filled, grade, opticalSize, type}` Objekt. Komponenten, die Symbole zur Laufzeit entdecken, übergeben die gleichen Arten von Einträgen an `SF.Loader.preloadIcons([...])`.

Solange der Schriftart geladen wird, wird an der Seite-Root der Attribut `data-sf-icons="subset-pending"` gesetzt und die Ikonen werden nicht gerendert; dieser Attribut und die Klasse `sf-icon-loaded` sind der Status des Loaders, sie werden nicht manuell gesetzt.

### Ohne Symboldienst

Icon-Service beschleunigt nur die Ladenzeit, ist aber nicht erforderlich. Vier Einstellungen ersetzen ihn; Loader liest sie beim Start, daher werden sie vor `core.js` festgelegt:

```html
<script>
  window.sfPath = '/fw/';
  window.SF_BOOT_CONFIG = {icons: {enabled: false}};
</script>
```

- Mit `icons.enabled = false` entfallen Schriftteilsätze, Netzwerkanforderung und Wartezustand `subset-pending`. Das Symbol-Stylesheet lädt stattdessen die vollständige, mitgelieferte Schrift Material Symbols aus `<sfPath>/component/icons/fonts/`. Das eignet sich für Anwendungen ohne Internetzugang. Die Schrift ist etwa 409 KB groß. Sobald sie geladen ist, erhält das Symbol `sf-icon-loaded` und wird eingeblendet. Ligaturtexte wie `error` oder `upload_file` blitzen dadurch nicht auf. Dasselbe gilt für später hinzugefügte Symbole und für `<sf-icon>`.
- `icons.subsetHost = 'https://icons.example.com'` verwendet den gleichen Mechanismus mit Ihrem eigenen Subsetting-Dienst.
- `icons.fallbackFonts = {outlined, rounded, sharp}` (oder `icons.fallbackFontUrl` für eine einzelne Schriftart) setzt die Position der vollständigen Schriftarten, die außerhalb von `<sfPath>/component/icons/fonts/` gespeichert sind.
- `icons.staticSubset = {icons: [...], weights, fill, grade, optical_size, type}` liefert eine Build-Time-Icon-Liste. Der Loader stellt eine Anfrage für genau diese Icons, ohne die Seite zu scannen. Diese Option erfordert immer noch Zugriff auf den Service.

Die Lieferung enthält Schriften, auf deren lokale Pfade hindeutet: `component/icons/fonts/MaterialSymbols-Outlined.woff2` und zwei OTF-Dateien für die Schriftarten `rounded` und `sharp`.

## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-icon` |
| Bestandteile | `sf-icon-bold`, `sf-icon-extra-light`, `sf-icon-filled`, `sf-icon-light`, `sf-icon-loaded`, `sf-icon-medium`, `sf-icon-regular`, `sf-icon-rounded`, `sf-icon-semi-bold`, `sf-icon-shape`, `sf-icon-solid`, `sf-icon-thin` |
| Modifikatoren | `sf-icon--filled`, `sf-icon--rotate-135`, `sf-icon--rotate-180`, `sf-icon--rotate-225`, `sf-icon--rotate-270`, `sf-icon--rotate-315`, `sf-icon--rotate-90`, `sf-icon--rounded`, `sf-icon--sharp`, `sf-icon--weight-bold`, `sf-icon--weight-extra-light`, `sf-icon--weight-light`, `sf-icon--weight-medium`, `sf-icon--weight-regular`, `sf-icon--weight-semi-bold`, `sf-icon--weight-thin` |
| Größen | `sf-icon--size-1`, `sf-icon--size-1/2`, `sf-icon--size-1/3`, `sf-icon--size-1/4`, `sf-icon--size-2`, `sf-icon--size-3`, `sf-icon--size-4`, `sf-icon--size-5`, `sf-icon--size-6`, `sf-icon--size-7` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

### Anpassung

Diese CSS-Variablen bilden die öffentliche Schnittstelle zur Anpassung. Wie bei Attributen werden Umbenennungen und Entfernungen vorab im Änderungsprotokoll angekündigt. Das Framework setzt sie nicht selbst. Definieren Sie sie deshalb direkt an der Komponente (`.sf-icon`) oder an einem übergeordneten Element. Sie gestalten den Grundzustand. Hover, Fokus, gedrückte und deaktivierte Zustände sowie Fehler bleiben sichtbar.

| Variable | Bedeutung | Standardwert |
|:---|:---|:---|
| `--sf-icon-color` | Farbe des Symbols dort, wo der umgebende Komponente kein eigenes Farbprofil vorgibt (Knopf, Feld und Menü bestimmen die Farbe ihrer Icons); sonst `currentColor`. | `currentColor` |
| `--sf-icon-glyph-size` | Schriftgröße, Breite und Höhe des Symbols. | `var(--sf-icon-size-3)` (abhängig von Größe) |
| `--sf-icon-weight` | Schriftgewichtsachse (wght), von 100 bis 700. | `var(--sf-weight--regular)`, je nach Gewicht |
| `--sf-icon-fill` | Schriftfüllachse (FILL): 0 für Umriss, 1 für Feststoff. | `0`, je nach Füllung |
| `--sf-icon-line-height` | Kleinschreibung des Zeichens. | `1` |

```css
.sf-icon {
  --sf-icon-color: currentColor;
}
```

### Interner Aufbau

Die übrigen Variablen dienen dem internen Aufbau. Modifikatoren setzen sie und die Bestandteile der Komponente lesen sie aus. Namen und Aufbau können sich mit jeder Version ändern. Definieren Sie diese Variablen daher nicht im Projekt. Der Standardwert stammt aus der Grundregel für `.sf-icon`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-icon--fill` | `0` | `font-variation-settings` |
| `--sf-icon--font-family` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `:root[data-sf-icons=subset-pending] .sf-icon`: `"Material Symbols Outlined Subset"` | `font-family` |
| `--sf-icon--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-icon--size-1/4`: `var(--sf-icon-size-1/4)` | `font-size`, `width`, `inline-size` |
| `--sf-icon--grade` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.theme-dark`: `-25` | `font-variation-settings` |
| `--sf-icon--height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-icon--size-1/4`: `var(--sf-icon-size-1/4)` | `height`, `vertical-align` |
| `--sf-icon--ladder-1` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `[data-sf-icon-scale=ladder]`: `var(--sf-c0)` | `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height` |
| `--sf-icon--ladder-2` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `[data-sf-icon-scale=ladder]`: `var(--sf-c2)` | `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height` |
| `--sf-icon--ladder-3` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `[data-sf-icon-scale=ladder]`: `var(--sf-c4)` | `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height` |
| `--sf-icon--line-height` | `1` | `line-height` |
| `--sf-icon--optical-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-icon--size-1/4`: `20` | `font-variation-settings` |
| `--sf-icon--text-middle` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `:where(:has(> .sf-icon))`: `var(--sf-text--middle)` | `vertical-align` |
| `--sf-icon--weight` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-icon--weight-thin`: `var(--sf-weight--thin)` | `font-weight` |
| `--sf-icon--width` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-icon--size-1/4`: `var(--sf-icon-size-1/4)` | `width` |

## Siehe auch

- [Featured icon](/de/components/content/featured-icon/)
- [Icon-Tasten](/de/components/actions/icon-buttons/)
- [Icons smart component](/de/smart/content/icons/)
