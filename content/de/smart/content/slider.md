---
title: "Inhaltsslider"
description: "Zeigt eine Folge von Folien mit Pfeilen, Navigationspunkten und Miniaturansichten."
---

# Inhaltsslider

:badge[sf-slider]{variant=outline scheme=on-surface size=1/2} :badge[1.5.0]{variant=outline scheme=on-surface size=1/2}

Der Inhaltsslider zeigt Folien nacheinander. Die Navigation erfolgt per Pfeil, Punkt, Miniaturansicht oder Wischgeste. Verwenden Sie ihn für Inhalte, die sich gut der Reihe nach ansehen lassen. Inhalte zum direkten Vergleich sollten nebeneinander stehen.

Die Variante mit CSS-Klassen finden Sie unter [Inhaltsslider](/de/components/overlays-media/slider/). `<sf-slider>` erzeugt das umgebende Markup und fügt die Navigation hinzu.

## Beispiel

:::example {id="smart-components/slider/overview" label="Ergebnis" preview=sandbox log="change" log_console=true log_open=false}
:::

## Markup

Jedes direkte Kind mit `slot="slide"` bildet eine Folie:

```html
<sf-slider>
  <article slot="slide">Erste Folie</article>
  <article slot="slide">Zweite Folie</article>
</sf-slider>
```

Halten Sie Überschrift, Text und Aktion einer Karte in einem solchen Element zusammen. Leerzeichen und Kommentare zwischen den Elementen zählen nicht als Folien. `slide-class` ergänzt Utility-Klassen an der Hülle jeder Folie.

## Varianten

### Bilder und Karten

`root-class` • [Referenz](#attribute)

Der Slider hat zwei Varianten mit unterschiedlichen Positionen für die Navigation.

- **Bilder:** Ohne zusätzliche Klasse liegen Pfeile und Punkte auf schattierten Flächen über dem Bild. Sie bleiben auf verschiedenen Motiven sichtbar. Der Folienbereich behält ab dem ersten Rendern das Seitenverhältnis `ratio`.
- **Karten:** Mit `root-class="sf-slider--content"` stehen Nachrichten, Bewertungen oder Produkte über einer Navigationszeile. Die Positionsanzeige steht am Anfang und die dezenten Pfeile am Ende. Der Rand der nächsten Karte zeigt an, dass sich die Reihe weiterschieben lässt.

:::example {id="smart-components/slider/navigation-position" label="Bilder und Karten"}
:::

### Pfeile

`arrows`, `button-type`, `button-size` • [Referenz](#attribute)

`arrows` aktiviert die Pfeile und ist standardmäßig eingeschaltet. Ohne `button-type` erscheinen dezente graue Symbolschaltflächen. `button-type` bietet die Alternativen `primary`, `dark` und `light`. `button-size` bestimmt die Größe.

:::example {id="smart-components/slider/arrows" label="Pfeilvarianten"}
:::

### Punkte und Zähler

`dots`, `dots-type` • [Referenz](#attribute)

`dots` aktiviert die Punkte standardmäßig. Die Punkte messen 8 px, die aktuelle Position ist 24 × 8 px breit. Bis sieben Folien erscheinen Punkte, ab acht ein Zähler wie „2 / 12“. Über Bildern haben die Punkte eine Hintergrundfläche, unter Karten nicht. Für farbige Hintergründe gibt `dots-type` die Fläche vor.

:::example {id="smart-components/slider/dots-type" label="Punkte und Zähler"}
:::

### Miniaturansichten

`thumbs`, `thumbs-class`, `thumb-class` • [Referenz](#attribute)

`thumbs` ergänzt eine Leiste mit Miniaturansichten unter den Folien. Enthält eine Folie ein Bild oder Video, erscheint dieses in der Miniatur. Ansonsten wird die Folie kopiert. Mit `thumbs-class` und `thumb-class` setzen Sie Utility-Klassen an der Leiste und an jeder einzelnen Miniatur.

:::example {id="components/slider/smart-thumbnails" label="Slider mit Miniaturleiste"}
:::

### Endlosschleife

`loop` • [Referenz](#attribute)

`loop` verbindet das Ende der Folge mit dem Anfang.

:::example {id="smart-components/slider/loop" label="Slider mit Enden und Endlosschleife"}
:::

### Gestaltung

`slide-class`, `thumbs-class`, `thumb-class` • [Referenz](#attribute)

`root-class`, `slide-class`, `thumbs-class` und `thumb-class` akzeptieren Utility-Klassen von SIMAI Framework, etwa für Farbrollen, Abstände und Rundungen. Der Radius einer Karte im Rahmen ergibt sich aus dem Rahmenradius abzüglich des Innenabstands, mindestens 4 px. Bei reinen Gestaltungsänderungen bleiben Folie und Fokus erhalten.

:::example {id="components/slider/smart-customization" label="Gestaltung"}
:::

## Zustände

### Am Anfang oder Ende

`loop` • [Referenz](#attribute)

Ohne `loop` beginnt und endet die Folge an der ersten und letzten Folie. Dort ist der Pfeil in die jeweilige Richtung deaktiviert.

:::example {id="smart-components/slider/state-edge" label="Slider auf der ersten Folie"}
:::

## Verhalten

### Automatische Wiedergabe und Pause

`data-autoplay`, `data-autoplay-delay`

`data-autoplay="true"` aktiviert die automatische Wiedergabe. `data-autoplay-delay` bestimmt die Pause zwischen Folien in Millisekunden. Der Slider zeigt dafür „Wiedergabe anhalten“. Ohne sichtbare Pausenschaltfläche läuft die Wiedergabe nicht automatisch. Die Beschriftung nennt die nächste Aktion, nach dem Anhalten also „Wiedergabe starten“. Tastaturfokus im Slider stoppt die Wiedergabe bis zum erneuten Start. Überfahren oder eine ausgeblendete Registerkarte pausieren sie vorübergehend. Bei reduzierter Bewegung in den Systemeinstellungen wechselt die Folie sofort und die automatische Wiedergabe startet nicht.

:::example {id="smart-components/slider/autoplay" label="Automatische Wiedergabe mit Pause"}
:::

### Bewegung

`space-between`, `speed` • [Referenz](#attribute)

Ohne `space-between` und `speed` stammen Abstand und Übergangsdauer aus den Tokens von SIMAI Framework. Zahlen in diesen Attributen überschreiben die Tokens.

### Steuerung per Code

`slideNext()` und `slidePrev()` blättern vorwärts und rückwärts. Beim Wechsel steigt `change` auf. In `event.detail` ist `activeIndex` der Index der aktuellen Folie, `previousIndex` der früheren und `realIndex` der Index ohne die Kopien durch `loop`. `refresh()` berechnet die Anordnung nach einer Größenänderung des Containers neu.

:::example {id="smart-components/slider/from-code" label="Navigation per Code" preview=sandbox log="change" log_open=false}
:::

## Barrierefreiheit

- Der Slider ist eine Region mit der Rollenbeschreibung „Karussell“. Screenreader benennen die Region und melden etwa „Folie, 2 von 5“. Benennen Sie die Region mit `aria-label`, etwa „Unternehmensnachrichten“. Standard ist „Folien“.
- Die automatische Wiedergabe benötigt eine sichtbare Pausenschaltfläche. Während sie läuft, werden Folienwechsel nicht angekündigt.
- Navigationspunkte haben einen `Tab`-Stopp. Danach wechseln Links- und Rechtspfeil zwischen den Folien.
- Pfeile haben eigene Tabstopps mit zugänglichen Namen wie „Vorherige Folie“ und „Nächste Folie“. Punkte heißen „Zu Folie N“.
- Unsichtbare Folien sind für Fokus und assistive Technologien ausgeblendet. Links und Schaltflächen darin liegen außerhalb der Tab-Reihenfolge.
- Wichtige Informationen sollten nicht ausschließlich in automatisch wechselnden Folien stehen.

## Referenz

### Attribute

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `button-type` | Zeichenfolge | `secondary` | — | Pfeildarstellung: `secondary` zeigt standardmäßig dezente graue Symbolschaltflächen mit schattiertem Hintergrund auf Bildern oder `tonal on-surface` unter Karten. `primary` füllt sie mit `primary`, `dark` mit `on-surface` und `light` nutzt `ghost on-surface`. |
| `button-size` | Zeichenfolge | `1` | `1/3`, `1/2`, `1`, `2`, `3` | Größe der Pfeilschaltflächen wie bei `sf-icon-button`. |
| `dots` | Ja/Nein | ja | — | — |
| `dots-type` | Zeichenfolge | `primary-container` | `primary-container`, `primary`, `surface-container`, `surface-inverse`, `primary-dark`, `primary-light`, `light`, `dark`, `clear` | Farbrolle der Fläche hinter den Punkten. Ohne Angabe liegt auf Bildern eine schattierte Fläche, unter Karten keine. Punkte messen 8 px, die aktuelle Position 24 × 8 px. Ab acht Folien erscheint ein Zähler. Bei `primary-container`, `primary`, `surface-container` und `surface-inverse` sind die Punktfarben `on-primary-container`, `on-primary`, `on-surface` und `on-surface-inverse`. Bis 1. Januar 2027 werden alte Namen abgebildet: `primary-dark` auf `primary-container`, `primary-light` auf `primary`, `light` und `clear` auf `surface-container` und `dark` auf `surface-inverse`. |
| `dots-size` | Zeichenfolge | `2` | `1`, `2` | Größenstufe der Punkte. |
| `thumbs` | Ja/Nein | nein | — | — |
| `thumbs-class` | Zeichenfolge | leer | — | — |
| `thumb-class` | Zeichenfolge | leer | — | — |
| `arrows` | Ja/Nein | ja | — | — |
| `loop` | Ja/Nein | nein | — | — |
| `space-between` | Zahl | `12` | — | — |
| `speed` | Zahl | `450` | — | — |
| `slide-class` | Zeichenfolge | leer | — | — |
| `ratio` | Zeichenfolge | `16/9` | `16/9`, `4/3`, `3/2`, `1/1`, `21/9`, `auto` | Der Bildbereich behält vom ersten Rendern an das Seitenverhältnis und verhindert dadurch Layoutverschiebungen. `auto` verwendet die eigene Höhe der Folien. Karten (`root-class="sf-slider--content"`) richten sich immer nach ihrer Höhe. |
| `indicator` | Zeichenfolge | `under` | `under`, `inside` | Position der Punkte bzw. des Zählers ab acht Folien und der Pausenschaltfläche bei Bild- oder Startseitenslidern. `under` (Standard) steht mit Abstand unter dem Bild. `inside` steht ohne Hintergrund oder Abdunklung um `--sf-space-2` über dem unteren Bildrand, der Zähler in der Endecke. Karten (`root-class="sf-slider--content"`) und Slider mit Miniaturen lassen die Anzeige unter dem Bild. |
| `indicator-ink` | Zeichenfolge | `auto` | `auto`, `light`, `dark`, `outline` | Farbe der Anzeige bei `indicator="inside"`. `auto` misst den Bildstreifen unter den Punkten beim Folienwechsel, Bildladen und Größenwechsel. Es wählt hell (`--sf-on-surface-media`) oder dunkel (`--sf-surface-media-active`) für den besseren Kontrast und wechselt mit `--sf-duration-normal`. Nicht messbare Bilder (etwa von extern ohne CORS, Videos, CSS-Hintergründe oder noch ungeladene Bilder), Streifen mit Helligkeitsunterschieden ab 3:1 und Streifen mit einem besten Kontrast unter 3:1 verwenden `outline`. `light` oder `dark` erzwingt die jeweilige Farbe. `outline` zeigt helle Punkte mit dunklem 1-px-Rand. Mindestens eine der beiden Farben erreicht überall 3:1. `--sf-slider-indicator-ink` hat Vorrang. |
| `aria-label` | Zeichenfolge | leer | — | — |

#### Gemeinsame Attribute aller Komponenten

| Attribut | Typ | Standardwert | Werte | Wirkung |
|:---|:---|:---|:---|:---|
| `template` | Zeichenfolge | `default` | — | Name der Darstellungsvorlage. `default` ist die integrierte Vorlage. |
| `root-class` | Zeichenfolge | leer | — | Eigene CSS-Klassen für das gerenderte Element. |
| `root-style` | Zeichenfolge | leer | — | Eigene Stile für das gerenderte Element, etwa `max-width: 20rem`. |

Zu jedem Attribut gehört eine Eigenschaft des Elements mit demselben Namen in camelCase. Beispielsweise entspricht `icon-start` der Eigenschaft `iconStart`. Die Eigenschaft zum Attribut `template` heißt `templateName`.

### Methoden

| Methode | Rückgabewert | Wirkung |
|:---|:---|:---|
| `refresh()` | Objekt | Bindet den Slider nach geänderten Folien erneut ein. Übergibt Datenattribute und erstellt Swiper neu, ohne registrierte Ereignisse zu verlieren. Liefert das Tag. |
| `slideNext()` | Objekt | Wechselt zur nächsten Folie wie der Vorwärtspfeil. Liefert das Tag. |
| `slidePrev()` | Objekt | Wechselt zur vorherigen Folie wie der Rückwärtspfeil. Liefert das Tag. |
| `getSlider()` | Objekt oder leer | Die verwendete Swiper-Instanz oder `null` vor dem Einbinden. |

### Ereignisse

Die Ereignisse entstehen am Element und steigen im DOM auf. Die Verben folgen dem [gemeinsamen Vokabular](/de/guide/smart-components/names/). Gemeinsame Ereignisse stehen unter [Komponentenmodell](/de/guide/smart-components/model/#basisschnittstelle).

| Ereignis | `detail` | Auslöser |
|:---|:---|:---|
| `change` | `{ activeIndex: number, realIndex: number, previousIndex: number }` | — |

### Komponentendaten

| | |
|:---|:---|
| Tag | `<sf-slider>`, Vertrag `smart.slider`, Version `1.5.0` |
| Auslieferung | Framework-Ausgabe `ui-da57c86bfa12` |
| [Reifegrad](/de/guide/smart-components/quality/) | Erprobung: Die Komponente ist dokumentiert und mit einem eigenen Szenario geprüft. In Produkten steht die Prüfung noch aus. Sie kann sich in späteren Ausgaben ändern. |
| Vor dem Laden | Blockförmiger Platzhalter, den der Server mit `data-sf-skeleton="block"` ausgibt. Weitere Informationen unter [Ladeplatzhalter](/de/guide/smart-components/first-paint/#ladeplatzhalter). |
| Barrierefreiheit | Wird als Seitenregion gelesen. Empfohlen ist eine Beschriftung oder `aria-label`. Tastatur: `Tab`. |
| Quelle | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/slider` |
| Klassenregel | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-slider` |

## Siehe auch

- [Inhaltsslider mit CSS-Klassen](/de/components/overlays-media/slider/) – Derselbe Slider in statischem Markup.
