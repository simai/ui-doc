---
title: "Weiterführender Link"
description: "Ergänzen Sie einen Link um einen Navigationspfad, eine Quellenangabe oder eine kurze Erläuterung."
profile: reference
---

# Weiterführender Link

:badge[sf-reference-link]{variant=outline scheme=on-surface size=1/2} :badge[1.4.3]{variant=outline scheme=on-surface size=1/2}

Ein weiterführender Link ergänzt das Ziel um eine kurze Erläuterung, etwa Pfad, Quelle oder Datensatzkennung. Die gesamte Karte ist anklickbar. Für einen Verweis im Fließtext ohne Erläuterung verwenden Sie einen [normalen Link](/de/components/navigation/link/).

## Beispiel

:::example {id="components/reference-link/overview" label="Weiterführender Link mit Pfad"}
:::

## HTML-Struktur

`sf-reference-link` enthält `sf-reference-link__main` mit dem Symbol `sf-reference-link__icon` und dem Link `sf-reference-link__link`. Anschließend folgt `sf-reference-link__meta` für den Pfad oder die Datensatznummer. Die früheren Namen `sf-reference-link-left` und `sf-reference-link-text` werden ebenfalls unterstützt.

- Verwenden Sie ein natives `<a href>`. Sein Klickziel erstreckt sich über die gesamte Karte.
- Das Symbol und die Erklärung sind optional. Markieren Sie ein dekoratives Symbol mit `aria-hidden="true"`.
- Die Komponente hat kein JavaScript für sich.

## Varianten

### Größe

`sf-reference-link--size-1/2` • [Bezug](#css-klassen)

Ohne eine Größenklasse passt die Karte zu einer Spalte. Der Pfad oder die Datensatznummer richtet sich unter dem Namen in einer einzigen Zeile der gedämpften Größe 1/2 Text. Lange Namen wickeln sich auf zwei Linien und enden in einer Ellipse. Verwenden Sie `sf-reference-link--size-1/2`, `--size-1` oder `--size-2`, um den Link und die Erklärung auf eine Linie mit Polsterung und Typografie übereinstimmenden Feldern dieser Größe zu setzen.

:::example {id="components/reference-link/sizes" label="Größen des weiterführenden Links"}
:::

### An der Textzeile ausrichten

`sf-reference-link--line-1/2` • [Bezug](#css-klassen)

Verwenden Sie `sf-reference-link--line-1/2`, `--line-1` oder `--line-2`, um die Polsterung zu entfernen und den Link auf einer Zeile in der entsprechenden Textzeilenhöhe, z.B. im Text oder in einer Liste, zu halten.

:::example {id="components/reference-link/line" label="An der Textzeile ausrichten"}
:::

### Ohne Rahmen

`sf-reference-link--plain` • [Bezug](#css-klassen)

`sf-reference-link--plain` entfernt den Rand, Hintergrund und die Polsterung und passt den Link zu seinem Text. Verwenden Sie ihn innerhalb eines Datensatzfeldes oder einer Tabellenzelle, die bereits einen Rahmen hat. Eine zweite Grenze könnte wie eine separate Steuerung aussehen.

:::example {id="components/reference-link/plain" label="Link mit und ohne Rahmen"}
:::

### Im Fließtext

`sf-reference-link--inline` • [Bezug](#css-klassen)

Mit `sf-reference-link--inline` am äußeren `<span>` fügt sich der Link ohne Rahmen und Innenabstände in einen Satz ein. Er übernimmt die Textgröße und bricht mit dem Text um. Setzen Sie Symbol und erstes Wort ohne Leerzeichen dazwischen gemeinsam in `sf-reference-link__start`. So steht das Symbol in schmalen Zeilen nicht allein am Zeilenende. Im Fließtext bleibt der Name in `sf-reference-link__label` unterstrichen. Die Nummer in `sf-reference-link__number` erscheint gedämpft und bleibt zusammen. In Karten und Listenzeilen erscheint die Unterstreichung nur beim Überfahren und bei Tastaturfokus. Die Farbe für besuchte Textlinks gilt nur innerhalb von `data-sf-visited="on"`.

:::example {id="components/reference-link/inline" label="Weiterführender Link im Text"}
:::

## Zustände

Die Karte handhabt Schwebe- und Druckzustände, indem sie ihre Hintergrund- und Randfarben ändert.

### Gelöscht oder kein Zugriff

`sf-reference-link--gone` • [Bezug](#css-klassen)

Wenn der Datensatz gelöscht wurde oder der Benutzer keinen Zugriff hat, lassen Sie den Link weg. Wenden Sie `sf-reference-link--gone` auf das Root an, verwenden Sie `link_off` für das Symbol und geben Sie den Grund in `sf-reference-link__reason` nach dem Namen an, wie z.B. "Deleted".

:::example {id="components/reference-link/gone" label="Gelöschter Eintrag und Eintrag ohne Zugriffsrecht"}
:::

### Deaktiviert

Klasse `disabled` oder `aria-disabled="true"` dämpft die Karte. Statt `<a>` verwenden Sie einen nicht interaktiven Element ohne `href`: die Klasse verhindert den Übergang über die Link.

:::example {id="components/reference-link/state-disabled" label="Deaktiviert"}
:::

### Fokus

Wenn Benutzer auf den Link tab, umgibt der Fokusring die gesamte Karte. Das Beispiel gilt `focus-visible` für den Link, den der CSS wie `:focus-visible` behandelt.

:::example {id="components/reference-link/state-focus" label="Weiterführender Link mit Tastaturfokus"}
:::

## Barrierefreiheit

- Linktext schreiben, der das Ziel beschreibt. Ein Pfad in der Erklärung kann keinen zugänglichen Namen ersetzen.
- Fügen Sie `rel="noopener"`, `<i class="sf-reference-link__tab sf-icon" aria-hidden="true">arrow_outward</i>` nach dem Text hinzu, und fügen Sie den optisch versteckten `sf-reference-link__tab-words` Text hinzu (öffnet sich in einem neuen Tab) für Bildschirmleser. Die intelligente Komponente fügt dies automatisch hinzu.
- Von einem deaktivierten Link `href` weglassen, so dass er keinen Fokus erhält.
- Im kontrastreichen Modus verwendet der Fokusring die System-Highlight-Farbe.

## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-reference-link` |
| Bestandteile | `sf-reference-link-left`, `sf-reference-link-text`, `sf-reference-link__copy`, `sf-reference-link__icon`, `sf-reference-link__label`, `sf-reference-link__link`, `sf-reference-link__main`, `sf-reference-link__meta`, `sf-reference-link__number`, `sf-reference-link__reason`, `sf-reference-link__start`, `sf-reference-link__tab`, `sf-reference-link__tab-words` |
| Modifikatoren | `sf-reference-link--copy`, `sf-reference-link--gone`, `sf-reference-link--inline`, `sf-reference-link--line-1`, `sf-reference-link--line-1/2`, `sf-reference-link--line-2`, `sf-reference-link--plain` |
| Größen | `sf-reference-link--size-1`, `sf-reference-link--size-1/2`, `sf-reference-link--size-2` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

### Anpassung

Diese CSS-Variablen bilden die öffentliche Schnittstelle zur Anpassung. Wie bei Attributen werden Umbenennungen und Entfernungen vorab im Änderungsprotokoll angekündigt. Das Framework setzt sie nicht selbst. Definieren Sie sie deshalb direkt an der Komponente (`.sf-reference-link`) oder an einem übergeordneten Element. Sie gestalten den Grundzustand. Hover, Fokus, gedrückte und deaktivierte Zustände sowie Fehler bleiben sichtbar.

| Variable | Bedeutung | Standardwert |
|:---|:---|:---|
| `--sf-reference-link-background-color` | Ausruhen Karte füllen. Hover, gepresst, und deaktiviert Staaten haben ihre eigenen Füllungen. | `transparent` |
| `--sf-reference-link-border-color` | Ausruhen der Kartengrenze. Hover und behinderte Staaten haben ihre eigenen Grenzen. | `var(--sf-outline-variant)` |
| `--sf-reference-link-radius` | Eckenradius der Karte. | `var(--sf-radius--ui)` |
| `--sf-reference-link-link-color` | Farbe des Links | `var(--sf-link)` |
| `--sf-reference-link-padding-inline` | Padding am Start und Ende der Karte. Für `plain` freigegeben. | `var(--sf-space-1)`, je nach Größe, Linienmodus und Aussehen |
| `--sf-reference-link-padding-block` | Padding über und unter dem Karteninhalt. Für `plain` freigegeben. | `var(--sf-space-1)`, je nach Größe, Linienmodus und Aussehen |
| `--sf-reference-link-gap` | Lücke zwischen dem Link und dem folgenden Text. | `var(--sf-space-1)`, je nach Größe und Linienmodus |

```css
.sf-reference-link {
  --sf-reference-link-radius: 0;
}
```

### Interner Aufbau

Die übrigen Variablen dienen dem internen Aufbau. Modifikatoren setzen sie und die Bestandteile der Komponente lesen sie aus. Namen und Aufbau können sich mit jeder Version ändern. Definieren Sie diese Variablen daher nicht im Projekt. Der Standardwert stammt aus der Grundregel für `.sf-reference-link`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-reference-link--accent` | `var(--sf-primary)` | `color` |
| `--sf-reference-link--background-color` | `var(--sf-reference-link-background-color, transparent)` | `background-color` |
| `--sf-reference-link--border-color` | `var(--sf-reference-link-border-color, var(--sf-outline-variant))` | `border-color` |
| `--sf-reference-link--font-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-reference-link.sf-reference-link--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-reference-link--gap` | `var(--sf-space-1)` | `gap`, `padding-inline-end` |
| `--sf-reference-link--line-height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-reference-link.sf-reference-link--size-1/2`: `var(--sf-text-height-1/2)` | `line-height`, `height`, `block-size`, `width`, `inline-size`, `font-size`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `padding-inline-start` |
| `--sf-reference-link--link` | `var(--sf-link)` | `color` |
| `--sf-reference-link--main-gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-reference-link.sf-reference-link--line-1/2`: `var(--sf-space-1/4)` | `gap`, `padding-inline-start` |
| `--sf-reference-link--padding-block` | `calc((var(--sf-ui-3--control-height) - var(--sf-text-height-1)) / 2 - var(--sf-px))` | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-reference-link--padding-inline` | `var(--sf-space-1)` | `padding-inline`, `padding-inline-end`, `inset-inline-end` |

## Siehe auch

- [Link](/de/components/navigation/link/)
- [Bezugslink Smart Component](/de/smart/content/reference-link/)
