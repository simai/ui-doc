---
title: "Inhaltsslider"
description: "Zeigen Sie gleichrangige Folien einzeln mit Pfeilschaltflächen, Navigationspunkten und Vorschaubildern."
profile: reference
---

# Inhaltsslider

:badge[sf-slider]{variant=outline scheme=on-surface size=1/2} :badge[2.2.0]{variant=outline scheme=on-surface size=1/2}

Der Inhalts-Slider zeigt Bilder, Karten oder andere gleichrangige Folien einzeln. Pfeile und Navigationspunkte wechseln die Folie. Verwenden Sie ihn, wenn nicht alle Inhalte gleichzeitig sichtbar sein müssen. Für Inhalte, die man gemeinsam überblicken soll, eignen sich Listen und Raster.

Verwenden Sie den klassenbasierten Schieberegler für statische Markup- und Servervorlagen. Der [smart slider](/de/smart/content/slider/) (`<sf-slider>`) gibt das gleiche Markup und fügt eine Thumbnail-Galerie hinzu. Das Karussell, `sf-carousel`, ist der Schieberegler [früherer Name](/de/components/overlays-media/carousel/). Verwenden Sie die [swipe engine](/de/components/tools/swiper/) direkt für eine benutzerdefinierte Spur, die weder Schiebepfeile noch Punkte benötigt.

## Beispiel

:::example {id="components/slider/overview" label="Slider mit Pfeilschaltflächen"}
:::

## HTML-Struktur

Die Folienstruktur ist als `sf-slider` → `sf-slider-main swiper` → `swiper-wrapper` → `swiper-slide` → `sf-slider-slide` verschachtelt. Daneben steht `sf-slider-controls` mit den Pfeilen `sf-slider-arrows` und Navigationspunkten `sf-slider-dots`.

- Das Komponenten-Skript findet jedes `.sf-slider` und initialisiert es mit der [Swipe Engine](/de/components/tools/swiper/) aus der `swiper` Komponente. Der Motor benötigt die Klassen `swiper`, `swiper-wrapper` und `swiper-slide`.
- Pfeile – Schaltflächen mit Ikone (`sf-icon-button`) mit den Klassen `sf-slider-button-prev` und `sf-slider-button-next` sowie eigenen `aria-label`.
- Punkte – leer `sf-slider-dots ... sf-slider-pagination`: die Punkt-Knopf-Elemente `sf-slider-dots-dot` werden in der Anzahl der Slides vom Skript hinzugefügt.
- Ziehen Sie mit einer Maus, einem Finger oder einem Stift. Nach dem Ziehen von mehr als 15 % der Schieberbreite oder dem schnellen Wischen gelangen Sie zum angrenzenden Schieber. Andernfalls schnappt sich die Spur zurück. Vertikale Bewegung scrollt die Seite. Ein Ziehen aktiviert keinen Link unter dem Zeiger, und Felder innerhalb eines Schiebers behalten ihre Tastatursteuerungen. Stellen Sie `data-swiper-allow-touch-move="false"` zum Deaktivieren von Ziehen oder `data-swiper-simulate-touch="false"` zum Deaktivieren von Mausziehen ein.
- Das Skript macht versteckte Dias `inert`, so dass ihre Links und Buttons keinen Fokus erhalten können.
- Die Miniaturen `sf-slider-thumbnail` in der Leiste `sf-slider-thumbnails` sind Schaltflächen. Jede übernimmt ihren Namen aus dem `alt`-Text des Bildes. `aria-current` kennzeichnet die angezeigte Folie. Die ganze Leiste ist mit einem Tabulatorschritt erreichbar. Mit den Pfeiltasten, Pos1 und Ende wechseln Sie die Folie. Eine fertige Galerie mit Miniaturen bietet der [Smart-Slider](/de/smart/content/slider/).
- Verwenden Sie `data-ratio` (`16/9`, `4/3`, `3/2`, `1/1` oder `21/9`), um das Bild in einem festen Seitenverhältnis zu halten.
- `data-autoplay` wechselt die Folien automatisch, sofern daneben eine sichtbare Pausenschaltfläche `sf-slider-rotation` vorhanden ist. Ohne diese Schaltfläche läuft die Wiedergabe nicht an. Solange der Fokus im Slider liegt, pausiert der Folienwechsel. Bei der Systemeinstellung für reduzierte Bewegung startet er nicht. Die Schaltflächentexte legen Sie mit `data-pause-label` und `data-play-label` fest.

## Varianten

### Position der Navigation

`sf-slider--content` • [Bezugsklasse](#css-klassen)

Ohne Modifikator liegen Pfeile und Punkte über den Folien, etwa bei Bildern. `sf-slider--content` platziert sie in einer Zeile unter den Folien und lässt diesen ihre natürliche Höhe, etwa bei Karten mit Text und Aktionen. Die nächste Karte bleibt angeschnitten sichtbar. Standardmäßig werden 1,15 Karten angezeigt, ab der Breite `sm` sind es 2,2. Mit `data-slides-per-view` können Sie die Anzahl festlegen.

:::example {id="components/slider/content" label="Position der Navigation"}
:::

### Pfeile

`sf-slider-arrows`, `sf-slider-arrows--plate`, `sf-slider-arrows--light`, `sf-slider-arrows--dark` • [Klassenreferenz](#css-klassen)

Die Ebene `sf-slider-arrows` gibt Karten auf dem Seitenhintergrund subtile Pfeile ohne Unterlage. `sf-slider-arrows--plate` platziert jeden Pfeil auf eine erhöhte Popup-Oberfläche mit einem Schatten, so dass er über einem Bild sichtbar bleibt. `sf-slider-arrows--light` verwendet helle Kreise mit dunklen Pfeilen in beiden Themen. Hover und gedrückte Zustände erscheinen über der hellen Oberfläche. `sf-slider-arrows--dark` verwendet dunkle Kreise.

:::example {id="components/slider/arrows" label="Pfeile"}
:::

### Punkte und Zähler

`sf-slider-dots--plate`, `sf-slider-dots--bare` • [Bezugsklasse](#css-klassen)

Die Punkte sind unabhängig von der Größenstufe 8 px groß. Der aktive Punkt ist ein 24 × 8 px langer Streifen in der Primärfarbe. `sf-slider-dots--plate` setzt die Punkte auf eine Fläche über dem Bild, `sf-slider-dots--bare` platziert sie am Zeilenanfang unter den Karten. Die Gruppe ist mit einem einzigen Tab-Stopp erreichbar. Pfeiltasten, Home und End wechseln die Folien. Ab acht Folien erscheint anstelle der Punkte ein Zähler wie „2 / 12“ (`sf-slider-dots--count`).

:::example {id="components/slider/dots" label="Punkte auf einer Fläche und unter den Karten"}
:::

### Position innerhalb des Bildes

`data-indicator="inside"` • [Content Slider](/de/smart/content/slider/)

Bei Bild-Slidern und im Einstiegsbereich einer Seite setzt `data-indicator="inside"` die Punkte (`sf-slider-dots--bare`) und die Pause-Schaltfläche über den unteren Bildbereich. Der Abstand zum Rand beträgt `--sf-slider-dots-offset-block` (Standard `--sf-space-2`). Es gibt weder eine zusätzliche Fläche noch eine Abdunklung. Punkte und Schaltfläche stehen in einer Zeile, der Zähler „2 / 12“ in der Ecke am Zeilenende. Ohne Attribut steht die Positionsanzeige unter dem Bild. Bei Karten-Slidern (`sf-slider--content`) und Slidern mit Vorschaubildern steht sie immer darunter.

Bei einem Folienwechsel, nach dem Laden eines Bildes und bei Größenänderungen prüft der Slider den Bildstreifen hinter den Navigationspunkten. Er verwendet je nach Kontrast den hellen Wert `--sf-on-surface-media` oder den dunklen Wert `--sf-surface-media-active`. Ist keine Messung möglich (etwa bei einem externen Bild ohne CORS-Freigabe, einem Video oder einem Hintergrundbild) oder ist der Streifen zu unruhig, erscheinen helle Punkte mit einem 1 px breiten dunklen Ring. Mit `data-indicator-ink="light"`, `"dark"` oder `"outline"` legen Sie die Darstellung ohne Messung fest. Die Variable `--sf-slider-indicator-ink` hat Vorrang vor allen Varianten.

Unter [Inhalts-Slider](/de/smart/content/slider/) werden ebenfalls die Attribute `indicator="inside"` und `indicator-ink` festgelegt; ein Beispiel ist hier zusammengefasst.

:::example {id="components/slider/inside" label="Punkte über dem Bild"}
:::

### Wiederholung

Standardmäßig stoppt der Slider an dem ersten und letzten Slide. `data-loop="true"` schließt die Banderie – nur dort, wo Anfang und Ende nicht von Bedeutung sind.

:::example {id="components/slider/loop" label="Slider mit Anfang und Ende oder Endlosschleife"}
:::

### Automatischer Bildlauf, Seitenverhältnis und Zähler

Ein Slider mit `data-autoplay` blättert nur dann automatisch weiter, wenn `sf-slider-rotation-place` die Pause-Schaltfläche `sf-slider-rotation` enthält. Über einem Bild steht sie auf einer Fläche in der oberen Ecke am Zeilenende. `data-ratio="16/9"` hält die Folienleiste in diesem Seitenverhältnis. Die Folie füllt den Rahmen aus. Ab acht Folien ersetzt ein Zähler wie „2 / 12“ die Punkte.

:::example {id="components/slider/autoplay" label="Acht Folien mit Pause und Seitenverhältnis 16:9"}
:::

## Zustände

Das Script setzt Pfeil- und Punktzustände basierend auf der Gleisposition. Die Komponente wendet automatisch Hover-Stile an.

### Am Rand

Auf der ersten Folie erhält der vorige Pfeil `swiper-button-disabled` und erscheint stumm. Gleiches gilt für den nächsten Pfeil auf der letzten Folie. Mit `data-loop="true"` hat die Strecke keine Grenzen. Der aktuelle Dia-Punkt erhält die `active` Klasse.

:::example {id="components/slider/state-boundary" label="Inhalts-Slider auf der ersten Folie"}
:::

### Fokus

Beim Taste-Wechsel erhalten Pfeil und Punkt das Fokusring über `:focus-visible`. Im Beispiel wird der Fokus mit der Klasse `focus-visible` dargestellt.

:::example {id="components/slider/state-focus" label="Pfeil und Punkt mit Tastaturfokus"}
:::

## Barrierefreiheit

- Geben Sie den Pfeilen eindeutige Beschriftungen über `aria-label`, etwa „Vorherige Folie“ und „Nächste Folie“. Die Navigationspunkte erhalten Namen in der Seitensprache, etwa „Zu Folie 1 wechseln“. Den Punkt der aktuellen Folie kennzeichnet `aria-current="true"`.
- Slider – Bereich (`role="region"`) mit Beschreibung „Carousell“ und Namen: `aria-label` oder `aria-labelledby` der Seite, sonst `data-label`, sonst „Slideshow“.
- Jeder Slide ist eine Gruppe mit der Beschreibung „Slide“ und dem Platzhaltername: „2 von 5“. Andere Wörter definieren `data-slide-label` (`{n}`, `{count}`) und `data-slide-roledescription`.
- Schiebereihenfolge im Markup bestimmt die Lesereihenfolge. Halten Sie auch wichtige Informationen außerhalb des Schiebereglers zur Verfügung.
- Sichtbare Dias bleiben in der Tab-Ordnung. Versteckte Dias werden übersprungen.
- Mit `prefers-reduced-motion` ist ein Diaschalter ohne Animation und Autoplay deaktiviert.
- Aktivieren Sie Autoplay (`data-autoplay="true"`) nur mit einer sichtbaren Pausentaste. Das Skript hält Autoplay während Fokus im Schieberegler oder der Browser Tab versteckt ist. Die Schaltfläche schaltet sein Symbol und den zugänglichen Namen zwischen     .Stop autoplay . . . .

## JavaScript

Setzen Sie die folgenden `data-*` Attribute auf `sf-slider` oder `sf-slider-main`.

| Attribut | Bedeutung |
|:---|:---|
| `data-loop` | wiederholen, bis zur Eingabe |
| `data-slides-per-view` | Anzahl der gleichzeitig sichtbaren Dias (Standard 1) |
| `data-speed` | Übergangsdauer in Millisekunden. Voreinstellung zu `--sf-slider--duration`. |
| `data-autoplay`, `data-autoplay-delay` | Autoplay und Verzögerung zwischen den Dias (Standard 3000 Millisekunden) |
| `data-swiper-keyboard="true"` | Verwenden Sie die Pfeiltasten, um Dias zu wechseln, während Fokus ist in der Spur |
| `data-swiper-initial-slide` | Nullbasierter Index des Anfangsrutsches |
| `data-swiper-options` | Engine-Optionen als JSON Objekt, wie `breakpoints` |

Verwenden Sie `SF.Slider`, um den Schieberegler vom Code aus zu steuern. `root` ist hier das `sf-slider` Element.

| Funktion | Funktion |
|:---|:---|
| `SF.Slider.bind(root)` | Binden Sie den Schieberegler und geben Sie die Swiper-Instanz zurück |
| `SF.Slider.refresh(root)` | Den Schieberegler neu berechnen, nachdem sich die Dias geändert haben |
| `SF.Slider.unbind(root)` | deaktiviert den Slider |

`bind` gibt `null` zurück, während die Swiper-Engine geladen wird. Das Skript bindet den Schieberegler automatisch, sobald der Motor fertig ist. Die Instanz sendet `slideChange`, `transitionEnd`, `autoplayStart` und `autoplayStop` aus und liefert die Methoden `slideTo(index)`, `slideNext()` und `slidePrev()`. Im Beispiel wartet die Seite auf die Instanz und etikettiert die aktuelle Folie auf `slideChange`.

:::example {id="components/slider/slide-change" label="Foliennummer" preview=sandbox}
:::

## CSS-Klassen

| Element | CSS-Klassen |
|:---|:---|
| Block | `sf-slider` |
| Bestandteile | `sf-slider-arrows`, `sf-slider-arrows--dark`, `sf-slider-arrows--light`, `sf-slider-arrows--plate`, `sf-slider-button-next`, `sf-slider-button-prev`, `sf-slider-controls`, `sf-slider-dots`, `sf-slider-dots--bare`, `sf-slider-dots--clear`, `sf-slider-dots--count`, `sf-slider-dots--dark`, `sf-slider-dots--framed`, `sf-slider-dots--light`, `sf-slider-dots--plate`, `sf-slider-dots--primary`, `sf-slider-dots--size-1`, `sf-slider-dots--size-2`, `sf-slider-dots--timed`, `sf-slider-dots-current`, `sf-slider-dots-dot`, `sf-slider-dots-total`, `sf-slider-main`, `sf-slider-pagination`, `sf-slider-rotation-place`, `sf-slider-slide`, `sf-slider-thumbnail`, `sf-slider-thumbnails` |
| Modifikatoren | `sf-slider--content` |

Die Klassen und Variablen stammen aus dem CSS der jeweiligen Version und werden mit ihr aktualisiert.

## CSS-Variablen

### Anpassung

Diese CSS-Variablen bilden die öffentliche Schnittstelle zur Anpassung. Wie bei Attributen werden Umbenennungen und Entfernungen vorab im Änderungsprotokoll angekündigt. Das Framework setzt sie nicht selbst. Definieren Sie sie deshalb direkt an der Komponente (`.sf-slider`) oder an einem übergeordneten Element. Sie gestalten den Grundzustand. Hover, Fokus, gedrückte und deaktivierte Zustände sowie Fehler bleiben sichtbar.

| Variable | Bedeutung | Standardwert |
|:---|:---|:---|
| `--sf-slider-gap` | Gap zwischen Dias, Navigationstasten und Thumbnails. | `var(--sf-space-1)` |
| `--sf-slider-arrow-offset-inline` | Abstand der Pfeile zum Bildrand, wenn sie über dem Bild liegen (seit component.slider 2.0.0: `--sf-space-2`). | `var(--sf-space-2)` |
| `--sf-slider-dots-offset-block` | Abstand des Positionsanzeigers und der Pause-Schaltfläche vom unteren Bildrand bei Platzierung im Bild (`data-indicator="inside"`, component.slider 2.2.0). Unter dem Bild gilt der Blockabstand `--sf-slider-gap`. | `var(--sf-space-2)` |
| `--sf-slider-thumbnail-size` | Seite der Miniatur | `var(--sf-d2)` |
| `--sf-slider-thumbnail-radius` | Ecken der Miniatur. | `var(--sf-radius--ui)` |
| `--sf-slider-indicator-ink` | Eigene Farbe des Positionsanzeigers im Bild (`data-indicator="inside"`). Ohne Vorgabe misst der Slider das Bild und wählt `--sf-on-surface-media` oder `--sf-surface-media-active` (component.slider 2.1.0). | `var(--sf-on-surface-media)`, je nach Indikator-ink und dem abgetasteten Bild |

```css
.sf-slider {
  --sf-slider-thumbnail-radius: 0;
}
```

### Interner Aufbau

Die übrigen Variablen dienen dem internen Aufbau. Modifikatoren setzen sie und die Bestandteile der Komponente lesen sie aus. Namen und Aufbau können sich mit jeder Version ändern. Definieren Sie diese Variablen daher nicht im Projekt. Der Standardwert stammt aus der Grundregel für `.sf-slider`. Variablen ohne Standardwert werden nur von Modifikatoren gesetzt.

| Variable | Standardwert | CSS-Eigenschaft |
|:---|:---|:---|
| `--sf-slider--duration` | `var(--sf-duration-normal)` | — |
| `--sf-slider--ratio` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-slider[data-ratio="16/9"]`: `16 / 9` | `aspect-ratio` |
| `--sf-slider--space-between` | `var(--sf-space-1/2)` | — |
| `--sf-slider-arrows--backdrop-filter` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-slider-arrows--light`: `var(--sf-ui-blur-medium)` | `backdrop-filter` |
| `--sf-slider-arrows--box-shadow` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-slider-arrows--light`: `var(--sf-shadow-raised)` | `box-shadow` |
| `--sf-slider-dots--backdrop-filter` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--clear.sf-slider-dots--framed.sf-slider-dots--dark`: `var(--sf-ui-blur-medium)` | `backdrop-filter` |
| `--sf-slider-dots--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light`: `var(--sf-primary)` | `background-color` |
| `--sf-slider-dots--border-end-end-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-slider-dots--framed`: `var(--sf-radius-3)` | `border-end-end-radius` |
| `--sf-slider-dots--border-end-start-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-slider-dots--framed`: `var(--sf-radius-3)` | `border-end-start-radius` |
| `--sf-slider-dots--border-start-end-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-slider-dots--framed`: `var(--sf-radius-3)` | `border-start-end-radius` |
| `--sf-slider-dots--border-start-start-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-slider-dots--framed`: `var(--sf-radius-3)` | `border-start-start-radius` |
| `--sf-slider-dots--box-shadow` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--clear.sf-slider-dots--framed.sf-slider-dots--dark`: `var(--sf-shadow-raised)` | `box-shadow` |
| `--sf-slider-dots--fill-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails)) .sf-slider-dots--timed.sf-slider-dots--bare`: `var(--sf-slider-indicator-ink, var(--sf-slider-indicator--ink))` | `background-color` |
| `--sf-slider-dots--gap` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-slider-dots`: `var(--sf-space-1/3)` | `gap`, `width`, `outline` |
| `--sf-slider-dots--padding-bottom` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light`: `var(--sf-ui-1--space-y)` | `padding-bottom` |
| `--sf-slider-dots--padding-inline-end` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light`: `var(--sf-ui-1--space-y)` | `padding-inline-end` |
| `--sf-slider-dots--padding-inline-start` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light`: `var(--sf-ui-1--space-y)` | `padding-inline-start` |
| `--sf-slider-dots--padding-top` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light`: `var(--sf-ui-1--space-y)` | `padding-top` |
| `--sf-slider-dots-dot--active-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-slider-dots:is(.sf-slider-dots--plate, .sf-slider-dots--bare)`: `var(--sf-primary)` | `--sf-slider-dots-dot--background-color`, `--sf-slider-dots--fill-color`, `color` |
| `--sf-slider-dots-dot--active-width` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-slider-dots`: `var(--sf-c2)` | `width` |
| `--sf-slider-dots-dot--background-color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-slider-dots .sf-slider-dots-dot`: `transparent` | `background-color` |
| `--sf-slider-dots-dot--border-end-end-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-slider-dots .sf-slider-dots-dot`: `var(--sf-radius-circle)` | `border-end-end-radius` |
| `--sf-slider-dots-dot--border-end-start-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-slider-dots .sf-slider-dots-dot`: `var(--sf-radius-circle)` | `border-end-start-radius` |
| `--sf-slider-dots-dot--border-start-end-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-slider-dots .sf-slider-dots-dot`: `var(--sf-radius-circle)` | `border-start-end-radius` |
| `--sf-slider-dots-dot--border-start-start-radius` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-slider-dots .sf-slider-dots-dot`: `var(--sf-radius-circle)` | `border-start-start-radius` |
| `--sf-slider-dots-dot--color` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-slider-dots`: `var(--sf-on-surface)` | `--sf-slider-dots-dot--background-color`, `--sf-slider-dots--fill-color`, `--sf-slider-dots-dot--active-color`, `color` |
| `--sf-slider-dots-dot--height` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-slider-dots`: `var(--sf-a8)` | `padding-top`, `padding-bottom`, `height`, `inline-size` |
| `--sf-slider-dots-dot--target-size` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-slider-dots`: `var(--sf-ui-1/3--control-height)` | `padding-inline-start`, `padding-top`, `padding-inline-end`, `padding-bottom`, `height`, `margin-bottom`, `margin-block-end`, `min-height`, `min-block-size` |
| `--sf-slider-dots-dot--width` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-slider-dots`: `var(--sf-a8)` | `padding-inline-start`, `padding-inline-end`, `width` |
| `--sf-slider-indicator--dot-opacity` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))`: `var(--sf-opacity-80)` | `opacity` |
| `--sf-slider-indicator--ink` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))`: `var(--sf-slider-indicator--ink-light)` | `--sf-slider-dots-dot--color`, `--sf-slider-dots-dot--active-color`, `--sf-slider-dots--fill-color`, `--sf-slider-indicator--ring`, `--sf-slider-indicator--ink` |
| `--sf-slider-indicator--ink-dark` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))`: `var(--sf-surface-media-active)` | `--sf-slider-indicator--ring`, `--sf-slider-indicator--ink` |
| `--sf-slider-indicator--ink-light` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))`: `var(--sf-on-surface-media)` | `--sf-slider-indicator--ink` |
| `--sf-slider-indicator--ring` | Nicht gesetzt. Modifikatoren legen den Wert fest, z. B. `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))`: `var(--sf-slider-indicator--ink-dark)` | `box-shadow`, `text-shadow` |
| `--sf-slider-thumbnails--space-between` | `var(--sf-space-1/2)` | — |

## Siehe auch

- [Schweigenmotor](/de/components/tools/swiper/)
- [Smart Schieberegler](/de/smart/content/slider/)
